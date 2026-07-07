import { RowDataPacket } from "mysql2";
import { pool } from "../../config/db";

export interface UserRecord extends RowDataPacket {
  id: number;
  name: string;
  email: string;
  password_hash: string;
  role_id: number;
  role_name: string;
  phone: string | null;
  avatar_url: string | null;
  is_active: number;
  last_login_at: string | null;
  created_at: string;
  updated_at: string;
}

const BASE_SELECT = `
  SELECT u.id, u.name, u.email, u.password_hash, u.role_id, r.name AS role_name,
         u.phone, u.avatar_url, u.is_active, u.last_login_at, u.created_at, u.updated_at
  FROM users u
  JOIN roles r ON r.id = u.role_id
`;

export async function findUserByEmail(email: string): Promise<UserRecord | null> {
  const [rows] = await pool.query<UserRecord[]>(`${BASE_SELECT} WHERE u.email = ? LIMIT 1`, [email]);
  return rows[0] ?? null;
}

export async function findUserById(id: number): Promise<UserRecord | null> {
  const [rows] = await pool.query<UserRecord[]>(`${BASE_SELECT} WHERE u.id = ? LIMIT 1`, [id]);
  return rows[0] ?? null;
}

export async function touchLastLogin(id: number): Promise<void> {
  await pool.query("UPDATE users SET last_login_at = NOW() WHERE id = ?", [id]);
}

export function toSafeUser(user: UserRecord) {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    roleId: user.role_id,
    roleName: user.role_name,
    phone: user.phone,
    avatarUrl: user.avatar_url,
    isActive: Boolean(user.is_active),
    lastLoginAt: user.last_login_at,
  };
}
