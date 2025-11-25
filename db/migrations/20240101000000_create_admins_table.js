exports.up = function (knex) {
  return knex.schema.createTable("admins", function (table) {
    table.uuid("admin_id").primary().defaultTo(knex.raw("gen_random_uuid()"));
    table.string("email").notNullable().unique();
    table.string("password_hash");
    table.string("first_name").notNullable();
    table.string("last_name").notNullable();
    table
      .enu("role", [
        "SUPER_ADMIN",
        "PRODUCT_ADMIN",
        "FINANCE_ADMIN",
        "SUPPORT_ADMIN",
      ])
      .notNullable();
    table
      .enu("status", ["pending", "active", "suspended", "deleted"])
      .defaultTo("pending");

    // Invite fields
    table
      .uuid("invited_by")
      .references("admin_id")
      .inTable("admins")
      .onDelete("SET NULL");
    table.timestamp("invite_issued_at");
    table.timestamp("invite_expires_at");

    // Security fields
    table.timestamp("last_login");
    table.integer("login_attempts").defaultTo(0);
    table.timestamp("lock_until");
    table.string("mfa_secret");
    table.boolean("mfa_enabled").defaultTo(false);

    // Timestamps
    table.timestamp("created_at").defaultTo(knex.fn.now());
    table.timestamp("updated_at").defaultTo(knex.fn.now());

    // Indexes for performance
    table.index(["email"]);
    table.index(["status"]);
    table.index(["role"]);
    table.index(["created_at"]);
  });
};

exports.down = function (knex) {
  return knex.schema.dropTable("admins");
};
