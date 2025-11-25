const Joi = require("joi");

const envVarsSchema = Joi.object({
  NODE_ENV: Joi.string()
    .valid("development", "production", "test")
    .default("development"),
  PORT: Joi.number().default(3000),

  // Database
  DATABASE_URL: Joi.string().required(),

  // JWT
  JWT_SECRET: Joi.string().required().min(32),
  JWT_REFRESH_SECRET: Joi.string().required().min(32),
  JWT_ADMIN_SECRET: Joi.string().required().min(32),
  JWT_EXPIRES_IN: Joi.string().default("15m"),
  JWT_REFRESH_EXPIRES_IN: Joi.string().default("7d"),

  // Security
  INVITE_EXPIRE_HOURS: Joi.number().default(24),
  MAX_LOGIN_ATTEMPTS: Joi.number().default(5),
  LOCKOUT_TIME_MINUTES: Joi.number().default(30),

  // Email
  SMTP_HOST: Joi.string().required(),
  SMTP_PORT: Joi.number().required(),
  SMTP_USER: Joi.string().required(),
  SMTP_PASS: Joi.string().required(),
  FROM_EMAIL: Joi.string().email().required(),

  // Admin Setup
  SUPERADMIN_EMAIL: Joi.string().email().required(),
  SUPERADMIN_PASSWORD: Joi.string().min(12).required(),
  SUPERADMIN_FIRST_NAME: Joi.string().required(),
  SUPERADMIN_LAST_NAME: Joi.string().required(),
}).unknown();

const { value: envVars, error } = envVarsSchema.validate(process.env);

if (error) {
  throw new Error(`Config validation error: ${error.message}`);
}

module.exports = {
  env: envVars.NODE_ENV,
  port: envVars.PORT,

  database: {
    url: envVars.DATABASE_URL,
  },

  jwt: {
    secret: envVars.JWT_SECRET,
    refreshSecret: envVars.JWT_REFRESH_SECRET,
    adminSecret: envVars.JWT_ADMIN_SECRET,
    expiresIn: envVars.JWT_EXPIRES_IN,
    refreshExpiresIn: envVars.JWT_REFRESH_EXPIRES_IN,
  },

  security: {
    inviteExpireHours: envVars.INVITE_EXPIRE_HOURS,
    maxLoginAttempts: envVars.MAX_LOGIN_ATTEMPTS,
    lockoutTime: envVars.LOCKOUT_TIME_MINUTES,
  },

  email: {
    smtp: {
      host: envVars.SMTP_HOST,
      port: envVars.SMTP_PORT,
      auth: {
        user: envVars.SMTP_USER,
        pass: envVars.SMTP_PASS,
      },
    },
    from: envVars.FROM_EMAIL,
  },

  superadmin: {
    email: envVars.SUPERADMIN_EMAIL,
    password: envVars.SUPERADMIN_PASSWORD,
    firstName: envVars.SUPERADMIN_FIRST_NAME,
    lastName: envVars.SUPERADMIN_LAST_NAME,
  },
};
