const Joi = require("joi");

const emailVarsSchema = Joi.object({
  EMAIL_HOST: Joi.string().default("smtp.gmail.com"),
  EMAIL_PORT: Joi.number().default(587),
  EMAIL_SECURE: Joi.boolean().default(false),
  EMAIL_USERNAME: Joi.string().required(),
  EMAIL_PASSWORD: Joi.string().required(),
  EMAIL_FROM: Joi.string().email().required(),
  EMAIL_FROM_NAME: Joi.string().default("FactoryPrice"),
}).unknown();

const { value: emailVars, error } = emailVarsSchema.validate(process.env);

if (error) {
  console.warn("Email configuration validation error:", error.message);
}

module.exports = {
  host: emailVars.EMAIL_HOST,
  port: emailVars.EMAIL_PORT,
  secure: emailVars.EMAIL_SECURE,
  auth: {
    user: emailVars.EMAIL_USERNAME,
    pass: emailVars.EMAIL_PASSWORD,
  },
  from: emailVars.EMAIL_FROM,
  fromName: emailVars.EMAIL_FROM_NAME,
};
