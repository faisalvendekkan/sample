import { Request, Response } from "express";
import { z } from "zod";
import { env } from "../../config/env";
import { loginWithCredentials } from "./auth.service";
import { findUserById, toSafeUser } from "../users/users.repository";
import { recordAuditLog } from "../../utils/auditLog";
import { HttpError } from "../../middleware/errorHandler";

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

const COOKIE_NAME = "token";
const COOKIE_MAX_AGE_MS = 8 * 60 * 60 * 1000;

export async function login(req: Request, res: Response): Promise<void> {
  const { email, password } = loginSchema.parse(req.body);

  try {
    const { token, user } = await loginWithCredentials(email, password);

    res.cookie(COOKIE_NAME, token, {
      httpOnly: true,
      secure: env.isProduction,
      sameSite: "lax",
      maxAge: COOKIE_MAX_AGE_MS,
    });

    await recordAuditLog({
      userId: user.id,
      action: "auth.login.success",
      entityType: "user",
      entityId: user.id,
      ipAddress: req.ip,
      userAgent: req.headers["user-agent"],
    });

    res.json({ token, user });
  } catch (error) {
    await recordAuditLog({
      userId: null,
      action: "auth.login.failed",
      entityType: "user",
      newValues: { email },
      ipAddress: req.ip,
      userAgent: req.headers["user-agent"],
    });
    throw error;
  }
}

export function logout(_req: Request, res: Response): void {
  res.clearCookie(COOKIE_NAME);
  res.json({ message: "Logged out." });
}

export async function me(req: Request, res: Response): Promise<void> {
  if (!req.user) {
    throw new HttpError(401, "Authentication required.");
  }
  const user = await findUserById(req.user.userId);
  if (!user) {
    throw new HttpError(404, "User not found.");
  }
  res.json({ user: toSafeUser(user) });
}
