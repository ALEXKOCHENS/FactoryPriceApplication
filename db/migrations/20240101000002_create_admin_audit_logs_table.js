exports.up = function (knex) {
  return knex.schema.createTable("admin_audit_logs", function (table) {
    table.uuid("log_id").primary().defaultTo(knex.raw("gen_random_uuid()"));

    // References
    table
      .uuid("admin_id")
      .notNullable()
      .references("admin_id")
      .inTable("admins")
      .onDelete("CASCADE");
    table
      .uuid("target_admin_id")
      .references("admin_id")
      .inTable("admins")
      .onDelete("SET NULL");

    // Action details
    table
      .enu("action", [
        "invite_created",
        "invite_sent",
        "invite_used",
        "invite_revoked",
        "login",
        "logout",
        "password_change",
        "role_change",
        "status_change",
        "profile_update",
        "security_setting_change",
      ])
      .notNullable();

    // Request details
    table.string("ip_address");
    table.text("user_agent");
    table.jsonb("metadata");

    // Timestamps
    table.timestamp("created_at").defaultTo(knex.fn.now());

    // Indexes
    table.index(["admin_id"]);
    table.index(["target_admin_id"]);
    table.index(["action"]);
    table.index(["created_at"]);
    table.index(["ip_address"]);
  });
};

exports.down = function (knex) {
  return knex.schema.dropTable("admin_audit_logs");
};
