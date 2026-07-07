/* eslint-disable no-console */
import fs from "fs";
import path from "path";
import mysql from "mysql2/promise";
import { env } from "../config/env";

async function main(): Promise<void> {
  const schemaPath = path.resolve(__dirname, "../../../database/schema.sql");
  const schemaSql = fs.readFileSync(schemaPath, "utf8");

  const connection = await mysql.createConnection({
    host: env.db.host,
    port: env.db.port,
    user: env.db.user,
    password: env.db.password,
    multipleStatements: true,
  });

  try {
    console.log(`Creating database "${env.db.database}" if it does not exist...`);
    await connection.query(
      `CREATE DATABASE IF NOT EXISTS \`${env.db.database}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;`
    );
    await connection.changeUser({ database: env.db.database });

    console.log("Applying schema.sql...");
    await connection.query(schemaSql);

    console.log("Database schema initialized successfully.");
  } finally {
    await connection.end();
  }
}

main().catch((error) => {
  console.error("db:init failed:", error.message);
  process.exit(1);
});
