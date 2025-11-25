const knex = require("../config/database");
const {
  hashPassword,
  verifyPassword,
} = require("../utils/security/encryption");

class Admin {
  constructor() {
    this.table = "admins";
  }

  async create(adminData) {
    if (adminData.password_hash) {
      adminData.password_hash = await hashPassword(adminData.password_hash);
    }

    const [admin] = await knex(this.table)
      .insert({
        ...adminData,
        created_at: new Date(),
        updated_at: new Date(),
      })
      .returning("*");

    return admin;
  }

  async findByEmail(email) {
    return await knex(this.table).where({ email }).first();
  }

  async findById(adminId) {
    return await knex(this.table).where({ admin_id: adminId }).first();
  }

  async update(adminId, updates) {
    if (updates.password_hash) {
      updates.password_hash = await hashPassword(updates.password_hash);
    }

    updates.updated_at = new Date();

    const [admin] = await knex(this.table)
      .where({ admin_id: adminId })
      .update(updates)
      .returning("*");

    return admin;
  }

  async incrementLoginAttempts(adminId) {
    const admin = await this.findById(adminId);

    let updates = {
      login_attempts: admin.login_attempts + 1,
      updated_at: new Date(),
    };

    if (
      updates.login_attempts >= parseInt(process.env.MAX_LOGIN_ATTEMPTS || 5)
    ) {
      updates.lock_until = new Date(
        Date.now() +
          parseInt(process.env.LOCKOUT_TIME_MINUTES || 30) * 60 * 1000
      );
    }

    return await this.update(adminId, updates);
  }

  async resetLoginAttempts(adminId) {
    return await this.update(adminId, {
      login_attempts: 0,
      lock_until: null,
      updated_at: new Date(),
    });
  }

  async isLocked(adminId) {
    const admin = await this.findById(adminId);
    return admin.lock_until && admin.lock_until > new Date();
  }

  async findAllActive() {
    return await knex(this.table)
      .where({ status: "active" })
      .orderBy("created_at", "desc");
  }
}

module.exports = new Admin();
