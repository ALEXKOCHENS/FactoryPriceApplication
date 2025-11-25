exports.up = function (knex) {
  return knex.schema.createTable("users", function (table) {
    table.uuid("user_id").primary().defaultTo(knex.raw("gen_random_uuid()"));
    table.string("email").notNullable().unique();
    table.string("password_hash").notNullable();
    table.string("first_name").notNullable();
    table.string("last_name").notNullable();
    table.string("phone").nullable();

    // Email verification
    table.boolean("email_verified").defaultTo(false);
    table.string("email_verification_token");
    table.timestamp("email_verified_at");

    // Security fields
    table.timestamp("last_login");
    table.integer("login_attempts").defaultTo(0);
    table.timestamp("lock_until");

    // Profile fields
    table.text("avatar_url").nullable();
    table.date("date_of_birth").nullable();
    table.enu("gender", ["male", "female", "other"]).nullable();

    // Status
    table
      .enu("status", ["active", "inactive", "suspended", "deleted"])
      .defaultTo("active");

    // Timestamps
    table.timestamp("created_at").defaultTo(knex.fn.now());
    table.timestamp("updated_at").defaultTo(knex.fn.now());

    // Indexes
    table.index(["email"]);
    table.index(["status"]);
    table.index(["created_at"]);
  });
};

exports.down = function (knex) {
  return knex.schema.dropTable("users");
};
