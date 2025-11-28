const nodemailer = require("nodemailer");
const emailConfig = require("../src/config/email");
// const auditService = require("./auditService"); // Optional audit service

const APP_NAME = process.env.APP_NAME || "Factory Price";
const BRAND_PRIMARY = process.env.BRAND_PRIMARY_COLOR || "#4361ee";
const BRAND_ACCENT = process.env.BRAND_ACCENT_COLOR || "#7209b7";
const SUPPORT_EMAIL = process.env.SUPPORT_EMAIL || "support@factoryprice.com";

// Build safe base for links/images: prefer ADMIN_URL, then FRONTEND_URL; fall back to localhost for development
function getSafeBase() {
  const candidates = [process.env.ADMIN_URL, process.env.FRONTEND_URL];
  for (const c of candidates) {
    if (!c) continue;
    const lc = c.toLowerCase();
    if (lc.includes("your-frontend-domain.com")) continue;
    return c.replace(/\/$/, "");
  }
  return "http://localhost:3000";
}

const SAFE_BASE = getSafeBase();
const LOGIN_URL =
  process.env.ADMIN_LOGIN_URL || `${SAFE_BASE}/admin/adminlogin.html`;
const LOGO_URL =
  process.env.APP_LOGO_URL || `${SAFE_BASE}/assets/images/finallogo.png`;

class EmailService {
  constructor() {
    // Validate email configuration
    if (
      !emailConfig.host ||
      !emailConfig.auth?.user ||
      !emailConfig.auth?.pass ||
      !emailConfig.from
    ) {
      console.warn(
        "Email configuration is incomplete. Email sending may fail."
      );
      console.warn(
        "Required environment variables: EMAIL_HOST, EMAIL_USERNAME, EMAIL_PASSWORD, EMAIL_FROM"
      );
    }

    this.transporter = nodemailer.createTransport(emailConfig);

    // Show a sanitized copy of the email config to help debug common env issues
    try {
      const sanitized = {
        host: emailConfig.host,
        port: emailConfig.port,
        secure: emailConfig.secure,
        from: emailConfig.from,
        fromAddress: emailConfig.fromAddress,
        authUser: emailConfig.auth?.user ? "***" : undefined,
      };
      console.log("Email config (sanitized):", sanitized);
    } catch (e) {
      // noop
    }

    // Verify connection configuration (optional, but good for debugging)
    // Only verify if credentials are configured
    if (emailConfig.auth?.user && emailConfig.auth?.pass && emailConfig.from) {
      this.transporter.verify().catch((error) => {
        console.error(
          "Email transporter verification failed:",
          error && error.message ? error.message : error
        );
        if (error && error.code) console.error("Error code:", error.code);
        if (error && error.response)
          console.error("SMTP response:", error.response);
        console.error(
          "Please check EMAIL_HOST, EMAIL_PORT, EMAIL_USERNAME and EMAIL_PASSWORD in your environment variables."
        );
      });
    } else {
      console.warn(
        "Email credentials not fully configured. Email sending will be disabled until credentials are set."
      );
    }
  }

  async sendAdminWelcomeEmail(
    adminData,
    tempPassword = null,
    registrationUrl = null
  ) {
    // Check if email is configured
    if (
      !emailConfig.auth?.user ||
      !emailConfig.auth?.pass ||
      !emailConfig.from
    ) {
      console.warn(
        "Email credentials not configured. Skipping admin welcome email send."
      );
      return {
        mock: true,
        message: "Email not configured - Admin welcome email would be sent",
      };
    }

    // HTML email with inline CTA styles for better client compatibility
    const ctaStyle = `display:inline-block;padding:14px 32px;background:${BRAND_PRIMARY};color:#fff;text-decoration:none;border-radius:999px;font-weight:600;margin-top:32px;font-size:16px;box-shadow:0 12px 32px rgba(67,97,238,0.35);`;
    const containerStyle = `max-width:640px;margin:0 auto;background:#ffffff;border-radius:18px;overflow:hidden;`;
    const headerStyle = `padding:32px;text-align:center;color:#fff;background:linear-gradient(135deg, ${BRAND_PRIMARY}, ${BRAND_ACCENT});`;

    const emailContent = `
      <!doctype html>
      <html lang="en">
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width,initial-scale=1" />
        <title>${APP_NAME} Admin Access</title>
      </head>
      <body style="font-family:Arial,Helvetica,sans-serif;background:#f5f6fa;margin:0;padding:0;color:#111;">
        <!-- Preheader (hidden, shown in some inbox previews) -->
        <div style="display:none;max-height:0px;overflow:hidden;">You have been granted admin access to ${APP_NAME}. Use the link inside to login and set your password.</div>
        <div style="${containerStyle}">
          <div style="${headerStyle}">
            ${
              LOGO_URL
                ? `<img src="${LOGO_URL}" alt="" style="width:140px;height:auto;margin-bottom:18px;" />`
                : ""
            }
            <p style="display:inline-block;padding:6px 14px;border-radius:999px;background:rgba(67,97,238,0.12);color:${BRAND_PRIMARY};font-size:13px;margin:0 0 12px;">Admin Access Granted</p>
            <h1 style="margin:8px 0 0;font-size:24px;">Welcome to ${APP_NAME} Admin</h1>
            <p style="margin:8px 0 0;opacity:0.9;">Your dashboard is ready with the modules assigned to you.</p>
          </div>
          <div style="padding:32px;">
            <p>Hi <strong>${(adminData.first_name || "").trim()} ${(
      adminData.last_name || ""
    ).trim()}</strong>,</p>
            <p>A Super Admin has created your admin account. You can now securely access the ${APP_NAME} admin portal to manage the modules assigned to you.</p>
            <div style="background:#f8f9ff;border-radius:14px;padding:20px;margin-top:24px;border:1px solid rgba(67,97,238,0.12);">
              <h4 style="margin:0 0 12px;color:${BRAND_PRIMARY};">Your access details</h4>
              <ul style="padding-left:18px;margin:0;">
                <li><strong>Email:</strong> ${adminData.email}</li>
                <li><strong>Role:</strong> ${(
                  (adminData.role || "admin") + ""
                ).replace("_", " ")}</li>
                ${
                  tempPassword
                    ? `<li><strong>Temporary password:</strong> ${tempPassword} (please change it after your first login)</li>`
                    : "<li>Use your existing credentials to sign in.</li>"
                }
              </ul>
            </div>
            <div style="background:#f8f9ff;border-radius:14px;padding:20px;margin-top:24px;border:1px solid rgba(67,97,238,0.12);">
              <h4 style="margin:0 0 12px;color:${BRAND_PRIMARY};">Next steps</h4>
              <ul style="padding-left:18px;margin:0;">
                <li>Click the button below to open the secure login page.</li>
                <li>Sign in using the email above${
                  tempPassword ? " and the temporary password provided" : ""
                }.</li>
                <li>Complete the first-login checks and review your assigned dashboard modules.</li>
              </ul>
            </div>
            <a href="${
              registrationUrl || LOGIN_URL
            }" style="${ctaStyle}" target="_blank" rel="noopener">Login to Admin Panel</a>
            <p style="margin-top:16px;font-size:13px;color:#475467;">This link automatically routes you to the correct dashboard based on your role.</p>
          </div>
          <div style="text-align:center;padding:24px;font-size:12px;color:#6b7280;">
            <p>If you did not expect this email, please contact our security team immediately.</p>
            <a href="mailto:${SUPPORT_EMAIL}" style="color:${BRAND_PRIMARY};font-weight:600;text-decoration:none;">${SUPPORT_EMAIL}</a>
            <p style="margin-top:8px;">&copy; ${new Date().getFullYear()} ${APP_NAME}. This is an automated email.</p>
          </div>
        </div>
      </body>
      </html>
    `;

    // Plain-text fallback for email clients that prefer text-only
    const textContent = `
      ${APP_NAME} Admin Access\n\n
      Hi ${(adminData.first_name || "").trim()} ${(
      adminData.last_name || ""
    ).trim()},\n\n
      A Super Admin has created your admin account.\n
      Email: ${adminData.email}\n
      Role: ${((adminData.role || "admin") + "").replace("_", " ")}\n
      ${tempPassword ? `Temporary password: ${tempPassword}\n` : ""}

  To complete your registration and set a password, open the following link in your browser:\n\n
  ${registrationUrl || LOGIN_URL}\n\n
      If you did not expect this email, contact ${SUPPORT_EMAIL}\n
      ${APP_NAME} • ${new Date().getFullYear()}
    `;

    try {
      // Validate email config before attempting to send
      if (!emailConfig.host || emailConfig.host.includes("example.com")) {
        const errorMsg =
          "Email host is not configured properly. Please set a valid EMAIL_HOST in your .env file (e.g., smtp.gmail.com, smtp.sendgrid.net)";
        console.error(errorMsg);
        throw new Error(errorMsg);
      }

      if (!emailConfig.auth?.user || !emailConfig.auth?.pass) {
        const errorMsg =
          "Email credentials are not configured. Please set EMAIL_USERNAME and EMAIL_PASSWORD in your .env file";
        console.error(errorMsg);
        throw new Error(errorMsg);
      }

      if (!emailConfig.from) {
        const errorMsg =
          "Email 'from' address is not configured. Please set EMAIL_FROM in your .env file";
        console.error(errorMsg);
        throw new Error(errorMsg);
      }

      console.log(`Attempting to send welcome email to: ${adminData.email}`);
      console.log(
        `Using SMTP host: ${emailConfig.host}:${emailConfig.port || 587}`
      );

      // Ensure envelope uses the normalized from address (some SMTP relays require this)
      // Prefer using the authenticated SMTP user as the envelope MAIL FROM when available
      // This helps with deliverability when using Gmail SMTP or other providers that enforce SPF/DMARC
      const envelopeFrom =
        (emailConfig.auth && emailConfig.auth.user) ||
        emailConfig.fromAddress ||
        (/\u0000/.test(emailConfig.from)
          ? undefined
          : emailConfig.from || undefined);

      const mailOptions = {
        from: emailConfig.from,
        to: adminData.email,
        subject: "Your Admin Account Has Been Created - Factory Price",
        text: textContent,
        html: emailContent,
        replyTo: SUPPORT_EMAIL,
        // include an explicit SMTP envelope; many relays use the envelope MAIL FROM for SPF/DMARC checks
        envelope: {
          from: envelopeFrom,
          to: adminData.email,
        },
        headers: {
          "X-Auto-Response-Suppress": "All",
          "List-Unsubscribe": `<${
            process.env.FRONTEND_URL || "http://localhost:3000"
          }/unsubscribe>`,
        },
      };

      const info = await this.transporter.sendMail(mailOptions);
      console.log("Welcome email sent successfully to:", adminData.email);
      console.log("Email message ID:", info.messageId);
      // Extra diagnostic details useful for debugging delivery
      if (info.accepted)
        console.log("Accepted by SMTP server for delivery:", info.accepted);
      if (info.rejected && info.rejected.length)
        console.warn(" Rejected recipients by SMTP server:", info.rejected);
      if (info.envelope) console.log("Envelope used:", info.envelope);

      // Log to audit service if available
      /*
      try {
        auditService.logEmailEvent({
          action: "admin_welcome_email_sent",
          recipient: adminData.email,
          metadata: {
            adminId: adminData.id,
            role: adminData.role,
            messageId: info.messageId,
          },
        });
      } catch (auditError) {
        console.warn(
          "  Failed to log email event to audit service:",
          auditError.message
        );
      }
      */

      return info;
    } catch (error) {
      console.error("Failed to send welcome email to:", adminData.email);
      console.error("Error message:", error.message);

      // Provide helpful error messages
      if (error.code === "EAUTH") {
        console.error(
          "Authentication failed. Check EMAIL_USERNAME and EMAIL_PASSWORD"
        );
      } else if (error.code === "ECONNECTION") {
        console.error(
          "Connection failed. Check EMAIL_HOST and EMAIL_PORT, and ensure the SMTP server is accessible"
        );
      } else if (error.code === "ETIMEDOUT") {
        console.error(
          "Connection timeout. Check your network and SMTP server settings"
        );
      } else if (error.response) {
        console.error("SMTP error response:", error.response);
      } else {
        console.error("Full error:", error);
      }

      throw error; // Re-throw so controller can handle it
    }
  }

  async sendUserOTPEmail({ email, first_name, last_name, verificationCode }) {
    // Check if email is configured
    if (
      !emailConfig.auth?.user ||
      !emailConfig.auth?.pass ||
      !emailConfig.from
    ) {
      console.warn(
        "Email credentials not configured. Skipping OTP email send."
      );
      return {
        mock: true,
        message: "Email not configured - OTP would be sent",
      };
    }

    const ctaStyle = `display:inline-block;padding:14px 32px;background:${BRAND_PRIMARY};color:#fff;text-decoration:none;border-radius:999px;font-weight:600;margin-top:32px;font-size:16px;box-shadow:0 12px 32px rgba(67,97,238,0.35);`;

    const html = `
      <!doctype html>
      <html lang="en">
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width,initial-scale=1" />
        <title>${APP_NAME} - Email Verification</title>
      </head>
      <body style="font-family:Arial,Helvetica,sans-serif;background:#f5f6fa;margin:0;padding:0;color:#111;">
        <div style="max-width:640px;margin:0 auto;background:#ffffff;border-radius:18px;overflow:hidden;margin-top:24px;margin-bottom:24px;">
          <div style="padding:32px;text-align:center;color:#fff;background:linear-gradient(135deg, ${BRAND_PRIMARY}, ${BRAND_ACCENT});">
            <h1 style="margin:8px 0 0;font-size:24px;">Verify Your Email</h1>
            <p style="margin:8px 0 0;opacity:0.9;">Welcome to ${APP_NAME}!</p>
          </div>
          <div style="padding:32px;">
            <p>Hi <strong>${(first_name || "").trim()} ${(
      last_name || ""
    ).trim()}</strong>,</p>
            <p>Thank you for registering with ${APP_NAME}! To complete your account setup, please verify your email address using the code below:</p>

            <div style="background:#f8f9ff;border-radius:14px;padding:24px;margin:24px 0;text-align:center;border:2px solid ${BRAND_PRIMARY};">
              <h2 style="margin:0 0 8px;color:${BRAND_PRIMARY};font-size:28px;letter-spacing:4px;">${verificationCode}</h2>
              <p style="margin:0;color:#6b7280;font-size:14px;">Enter this code to verify your email</p>
            </div>

            <p style="font-size:14px;color:#6b7280;margin-top:24px;">
              This code will expire in 20 minutes for security reasons.<br>
              If you didn't request this verification, please ignore this email.
            </p>
          </div>
          <div style="text-align:center;padding:24px;font-size:12px;color:#6b7280;">
            <p>&copy; ${new Date().getFullYear()} ${APP_NAME}. This is an automated email.</p>
          </div>
        </div>
      </body>
      </html>
    `;

    const text = `
      ${APP_NAME} - Email Verification

      Hi ${(first_name || "").trim()} ${(last_name || "").trim()},

      Thank you for registering with ${APP_NAME}!

      Your verification code is: ${verificationCode}

      This code will expire in 20 minutes.

      If you didn't request this verification, please ignore this email.

      ${APP_NAME} • ${new Date().getFullYear()}
    `;

    const mailOptions = {
      from: emailConfig.from,
      to: email,
      subject: `${APP_NAME} - Verify Your Email`,
      html,
      text,
      replyTo: SUPPORT_EMAIL,
      envelope: {
        from:
          (emailConfig.auth && emailConfig.auth.user) ||
          emailConfig.fromAddress ||
          emailConfig.from,
        to: email,
      },
    };

    try {
      const info = await this.transporter.sendMail(mailOptions);
      console.log("OTP email sent successfully to:", email);
      console.log("Email message ID:", info.messageId);

      /*
      try {
        auditService.logEmailEvent({
          action: "user_otp_email_sent",
          recipient: email,
          metadata: { messageId: info.messageId },
        });
      } catch (e) {
        // non-fatal
      }
      */
      return info;
    } catch (err) {
      console.error(
        "Failed sending OTP email:",
        err && err.message ? err.message : err
      );
      throw err;
    }
  }

  async sendUserWelcomeEmail({ email, first_name, last_name }) {
    // Check if email is configured
    if (
      !emailConfig.auth?.user ||
      !emailConfig.auth?.pass ||
      !emailConfig.from
    ) {
      console.warn(
        "Email credentials not configured. Skipping welcome email send."
      );
      return {
        mock: true,
        message: "Email not configured - Welcome email would be sent",
      };
    }

    const ctaStyle = `display:inline-block;padding:14px 32px;background:${BRAND_PRIMARY};color:#fff;text-decoration:none;border-radius:999px;font-weight:600;margin-top:32px;font-size:16px;box-shadow:0 12px 32px rgba(67,97,238,0.35);`;

    const html = `
      <!doctype html>
      <html lang="en">
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width,initial-scale=1" />
        <title>${APP_NAME} - Welcome!</title>
      </head>
      <body style="font-family:Arial,Helvetica,sans-serif;background:#f5f6fa;margin:0;padding:0;color:#111;">
        <div style="max-width:640px;margin:0 auto;background:#ffffff;border-radius:18px;overflow:hidden;margin-top:24px;margin-bottom:24px;">
          <div style="padding:32px;text-align:center;color:#fff;background:linear-gradient(135deg, ${BRAND_PRIMARY}, ${BRAND_ACCENT});">
            <h1 style="margin:8px 0 0;font-size:24px;">Welcome to ${APP_NAME}!</h1>
            <p style="margin:8px 0 0;opacity:0.9;">Your account has been successfully created</p>
          </div>
          <div style="padding:32px;">
            <p>Hi <strong>${(first_name || "").trim()} ${(
      last_name || ""
    ).trim()}</strong>,</p>
            <p>Welcome to ${APP_NAME}! Your account has been successfully created and verified. You can now enjoy all the features of our platform.</p>

            <div style="background:#f8f9ff;border-radius:14px;padding:20px;margin:24px 0;text-align:center;border:1px solid rgba(67,97,238,0.12);">
              <h3 style="margin:0 0 8px;color:${BRAND_PRIMARY};">🎉 Account Created Successfully!</h3>
              <p style="margin:0;color:#6b7280;">Your email: <strong>${email}</strong></p>
            </div>

            <div style="background:#f8f9ff;border-radius:14px;padding:20px;margin:24px 0;border:1px solid rgba(67,97,238,0.12);">
              <h4 style="margin:0 0 12px;color:${BRAND_PRIMARY};">What you can do now:</h4>
              <ul style="padding-left:18px;margin:0;">
                <li>Browse and purchase products</li>
                <li>Track your orders</li>
                <li>Manage your account settings</li>
                <li>Access exclusive deals and offers</li>
              </ul>
            </div>

            <a href="${SAFE_BASE}" style="${ctaStyle}" target="_blank" rel="noopener">Start Shopping</a>
          </div>
          <div style="text-align:center;padding:24px;font-size:12px;color:#6b7280;">
            <p>&copy; ${new Date().getFullYear()} ${APP_NAME}. This is an automated email.</p>
            <p>If you have any questions, feel free to contact our support team.</p>
          </div>
        </div>
      </body>
      </html>
    `;

    const text = `
      ${APP_NAME} - Welcome!

      Hi ${(first_name || "").trim()} ${(last_name || "").trim()},

      Welcome to ${APP_NAME}! Your account has been successfully created and verified.

      Email: ${email}

      You can now:
      - Browse and purchase products
      - Track your orders
      - Manage your account settings
      - Access exclusive deals and offers

      Start shopping: ${SAFE_BASE}

      ${APP_NAME} • ${new Date().getFullYear()}
    `;

    const mailOptions = {
      from: emailConfig.from,
      to: email,
      subject: `${APP_NAME} - Welcome! Your Account is Ready`,
      html,
      text,
      replyTo: SUPPORT_EMAIL,
      envelope: {
        from:
          (emailConfig.auth && emailConfig.auth.user) ||
          emailConfig.fromAddress ||
          emailConfig.from,
        to: email,
      },
    };

    try {
      const info = await this.transporter.sendMail(mailOptions);
      console.log("Welcome email sent successfully to:", email);
      console.log("Email message ID:", info.messageId);

      /*
      try {
        auditService.logEmailEvent({
          action: "user_welcome_email_sent",
          recipient: email,
          metadata: { messageId: info.messageId },
        });
      } catch (e) {
        // non-fatal
      }
      */
      return info;
    } catch (err) {
      console.error(
        "Failed sending welcome email:",
        err && err.message ? err.message : err
      );
      throw err;
    }
  }

  async sendUserVerificationEmail({ email, first_name, last_name, token }) {
    const VERIFY_URL =
      process.env.APP_URL ||
      process.env.FRONTEND_URL ||
      "http://localhost:3000";
    const confirmLink = `${
      process.env.API_BASE_URL || process.env.APP_URL || "http://localhost:3000"
    }/api/auth/verify-email?token=${encodeURIComponent(token)}&action=confirm`;
    const denyLink = `${
      process.env.API_BASE_URL || process.env.APP_URL || "http://localhost:3000"
    }/api/auth/verify-email?token=${encodeURIComponent(token)}&action=deny`;

    const ctaStyle = `display:inline-block;padding:12px 22px;border-radius:10px;font-weight:600;margin:8px 8px 0;text-decoration:none;color:#fff;`;
    const confirmStyle = `${ctaStyle}background:${BRAND_PRIMARY};`;
    const denyStyle = `${ctaStyle}background:#94a3b8;color:#0f172a;`;

    const html = `
      <div style="font-family:Arial,Helvetica,sans-serif;max-width:640px;margin:0 auto;background:#fff;padding:24px;border-radius:12px;">
        <h2 style="margin-top:0;color:${BRAND_PRIMARY}">Verify your email</h2>
        <p>Hi <strong>${(first_name || "").trim()} ${(
      last_name || ""
    ).trim()}</strong>,</p>
        <p>We received a request to create an account for <strong>${email}</strong>. If this was you, please confirm by clicking <strong>Yes</strong>. If you did not request this, click <strong>No</strong> and we will discard the request.</p>
        <div style="margin-top:18px;">
          <a href="${confirmLink}" style="${confirmStyle}" target="_blank" rel="noopener">Yes — I requested this</a>
          <a href="${denyLink}" style="${denyStyle}" target="_blank" rel="noopener">No — Cancel</a>
        </div>
        <p style="margin-top:18px;font-size:13px;color:#475467;">If the buttons do not work, copy and paste this link into your browser: ${confirmLink}</p>
        <p style="margin-top:18px;font-size:12px;color:#94a3b8;">${APP_NAME} • ${new Date().getFullYear()}</p>
      </div>
    `;

    const text = `Verify your email for ${APP_NAME}

    Hi ${(first_name || "").trim()} ${(last_name || "").trim()},

    Please confirm creation of an account for ${email} by visiting:
    ${confirmLink}

    If you did not request this, you may cancel the request here:
    ${denyLink}

    ${APP_NAME}`;

    const mailOptions = {
      from: emailConfig.from,
      to: email,
      subject: `${APP_NAME} - Confirm your email`,
      html,
      text,
      replyTo: SUPPORT_EMAIL,
      envelope: {
        from:
          (emailConfig.auth && emailConfig.auth.user) ||
          emailConfig.fromAddress ||
          emailConfig.from,
        to: email,
      },
    };

    try {
      const info = await this.transporter.sendMail(mailOptions);
      /*
      try {
        auditService.logEmailEvent({
          action: "user_verification_email_sent",
          recipient: email,
          metadata: { messageId: info.messageId },
        });
      } catch (e) {
        // non-fatal
      }
      */
      return info;
    } catch (err) {
      console.error(
        "Failed sending verification email:",
        err && err.message ? err.message : err
      );
      throw err;
    }
  }
}

module.exports = new EmailService();
