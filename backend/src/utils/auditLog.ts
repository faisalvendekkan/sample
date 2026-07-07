import { pool } from "../config/db";

interface AuditLogInput {
  userId: number | null;
  action: string;
  entityType?: string;
  entityId?: number;
  oldValues?: unknown;
  newValues?: unknown;
  ipAddress?: string;
  userAgent?: string;
}

export async function recordAuditLog(input: AuditLogInput): Promise<void> {
  await pool.query(
    `INSERT INTO audit_logs (user_id, action, entity_type, entity_id, old_values, new_values, ip_address, user_agent)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      input.userId,
      input.action,
      input.entityType ?? null,
      input.entityId ?? null,
      input.oldValues !== undefined ? JSON.stringify(input.oldValues) : null,
      input.newValues !== undefined ? JSON.stringify(input.newValues) : null,
      input.ipAddress ?? null,
      input.userAgent ?? null,
    ]
  );
}
