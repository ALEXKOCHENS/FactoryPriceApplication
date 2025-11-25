exports.up = function (knex) {
  return knex.schema.createTable("admin_invites", function (table) {
    table.uuid("invite_id").primary().defaultTo(knex.raw("gen_random_uuid()"));
    table.string("invite_token_hash").notNullable();

    // References
    table
      .uuid("admin_id")
      .notNullable()
      .references("admin_id")
      .inTable("admins")
      .onDelete("CASCADE");
    table
      .uuid("issued_by")
      .notNullable()
      .references("admin_id")
      .inTable("admins")
      .onDelete("CASCADE");

    // Invite details
    table.string("email").notNullable();
    table.timestamp("issued_at").defaultTo(knex.fn.now());
    table.timestamp("expires_at").notNullable();
    table.timestamp("used_at");
    table.string("used_by_ip");
    table.boolean("revoked").defaultTo(false);

    // Timestamps
    table.timestamp("created_at").defaultTo(knex.fn.now());
    table.timestamp("updated_at").defaultTo(knex.fn.now());

    // Indexes
    table.index(["invite_token_hash"]);
    table.index(["admin_id"]);
    table.index(["email"]);
    table.index(["expires_at"]);
    table.index(["revoked"]);
  });
};

exports.down = function (knex) {
  return knex.schema.dropTable("admin_invites");
};
