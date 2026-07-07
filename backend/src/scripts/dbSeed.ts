/* eslint-disable no-console */
import fs from "fs";
import path from "path";
import mysql from "mysql2/promise";
import bcrypt from "bcryptjs";
import { env } from "../config/env";

async function main(): Promise<void> {
  const seedPath = path.resolve(__dirname, "../../../database/seed.sql");
  const seedSql = fs.readFileSync(seedPath, "utf8");

  const connection = await mysql.createConnection({
    host: env.db.host,
    port: env.db.port,
    user: env.db.user,
    password: env.db.password,
    database: env.db.database,
    multipleStatements: true,
  });

  try {
    console.log("Applying seed.sql (roles, services, default settings)...");
    await connection.query(seedSql);

    const [roleRows] = await connection.query<mysql.RowDataPacket[]>(
      "SELECT id FROM roles WHERE name = 'admin' LIMIT 1"
    );
    if (roleRows.length === 0) {
      throw new Error('Admin role not found after seeding — check seed.sql');
    }
    const adminRoleId = roleRows[0].id;

    const [existingAdmins] = await connection.query<mysql.RowDataPacket[]>(
      "SELECT id FROM users WHERE email = ? LIMIT 1",
      [env.seedAdmin.email]
    );

    if (existingAdmins.length > 0) {
      console.log(`Admin user ${env.seedAdmin.email} already exists, skipping creation.`);
    } else {
      const passwordHash = await bcrypt.hash(env.seedAdmin.password, env.bcryptSaltRounds);
      await connection.query(
        "INSERT INTO users (name, email, password_hash, role_id, is_active) VALUES (?, ?, ?, ?, 1)",
        [env.seedAdmin.name, env.seedAdmin.email, passwordHash, adminRoleId]
      );
      console.log(`Created admin user: ${env.seedAdmin.email}`);
    }

    console.log("Database seed completed successfully.");
  } finally {
    await connection.end();
  }
}

main().catch((error) => {
  console.error("db:seed failed:", error.message);
  process.exit(1);
});
