import dotenv from "dotenv";
import path from "path";

dotenv.config({ path: path.resolve(__dirname, "../../../.env") });

function required(name: string, fallback?: string): string {
  const value = process.env[name] ?? fallback;
  if (value === undefined || value === "") {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

function optional(name: string, fallback = ""): string {
  return process.env[name] ?? fallback;
}

export const env = {
  nodeEnv: optional("NODE_ENV", "development"),
  isProduction: optional("NODE_ENV", "development") === "production",
  port: Number(optional("PORT", "4000")),
  appUrl: optional("APP_URL", "http://localhost:4000"),
  corsOrigin: optional("CORS_ORIGIN", "http://localhost:5173"),

  db: {
    host: optional("DB_HOST", "127.0.0.1"),
    port: Number(optional("DB_PORT", "3306")),
    user: optional("DB_USER", "root"),
    password: optional("DB_PASSWORD", ""),
    database: optional("DB_NAME", "abilix_crm"),
    connectionLimit: Number(optional("DB_CONNECTION_LIMIT", "10")),
  },

  jwt: {
    secret: optional("JWT_SECRET", "dev_secret_change_me"),
    expiresIn: optional("JWT_EXPIRES_IN", "8h"),
  },

  bcryptSaltRounds: Number(optional("BCRYPT_SALT_ROUNDS", "12")),

  seedAdmin: {
    name: optional("SEED_ADMIN_NAME", "Admin"),
    email: optional("SEED_ADMIN_EMAIL", "admin@abilix.local"),
    password: optional("SEED_ADMIN_PASSWORD", "admin123456"),
  },

  ai: {
    provider: optional("AI_PROVIDER", "anthropic"),
    apiKey: optional("AI_API_KEY", ""),
    model: optional("AI_MODEL", "claude-sonnet-5"),
  },

  smtp: {
    host: optional("SMTP_HOST"),
    port: Number(optional("SMTP_PORT", "587")),
    secure: optional("SMTP_SECURE", "false") === "true",
    user: optional("SMTP_USER"),
    password: optional("SMTP_PASSWORD"),
    fromName: optional("SMTP_FROM_NAME", "Abilix CRM"),
    fromEmail: optional("SMTP_FROM_EMAIL"),
  },

  whatsapp: {
    phoneNumberId: optional("WHATSAPP_PHONE_NUMBER_ID"),
    businessAccountId: optional("WHATSAPP_BUSINESS_ACCOUNT_ID"),
    accessToken: optional("WHATSAPP_ACCESS_TOKEN"),
    verifyToken: optional("WHATSAPP_VERIFY_TOKEN"),
    apiVersion: optional("WHATSAPP_API_VERSION", "v20.0"),
  },

  uploadDir: optional("UPLOAD_DIR", "uploads"),
  maxUploadMb: Number(optional("MAX_UPLOAD_MB", "10")),
};

export { required };
