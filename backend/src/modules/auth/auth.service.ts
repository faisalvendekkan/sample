import bcrypt from "bcryptjs";
import { HttpError } from "../../middleware/errorHandler";
import { signAuthToken } from "../../utils/jwt";
import { findUserByEmail, touchLastLogin, toSafeUser } from "../users/users.repository";

export async function loginWithCredentials(email: string, password: string) {
  const user = await findUserByEmail(email.toLowerCase().trim());

  if (!user || !user.is_active) {
    throw new HttpError(401, "Invalid email or password.");
  }

  const passwordMatches = await bcrypt.compare(password, user.password_hash);
  if (!passwordMatches) {
    throw new HttpError(401, "Invalid email or password.");
  }

  await touchLastLogin(user.id);

  const token = signAuthToken({
    userId: user.id,
    email: user.email,
    roleId: user.role_id,
    roleName: user.role_name,
  });

  return { token, user: toSafeUser(user) };
}
