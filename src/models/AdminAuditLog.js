const knex = require("../config/database");

class AdminAuditLog {
  constructor() {
    this.table = "admin_audit_logs";
  }

  async create(logData) {
    const [log] = await knex(this.table)
      .insert({
        ...logData,
        created_at: new Date(),
      })
      .returning("*");

    return log;
  }

  async findByAdminId(adminId, limit = 50) {
    return await knex(this.table)
      .where({ admin_id: adminId })
      .orderBy("created_at", "desc")
      .limit(limit);
  }

  async findByAction(action, limit = 50) {
    return await knex(this.table)
      .where({ action })
      .orderBy("created_at", "desc")
      .limit(limit);
  }

  async findRecent(limit = 100) {
    return await knex(this.table).orderBy("created_at", "desc").limit(limit);
  }
}

module.exports = new AdminAuditLog();
