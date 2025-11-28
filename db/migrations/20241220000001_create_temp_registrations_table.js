exports.up = function (knex) {
  return knex.schema.createTable("temp_registrations", function (table) {
    table.uuid("id").primary().defaultTo(knex.raw("gen_random_uuid()"));
    table.string("name").notNullable();
    table.string("email").notNullable();
    table.string("phone");
    table.string("password_hash").notNullable();
    table.string("temp_token_hash").notNullable();
    table.string("otp_hash").notNullable();
    table.timestamp("expires_at").notNullable();
    table.string("ip_address");
    table.text("user_agent");
    table.string("device_fingerprint");
    table.timestamp("created_at").defaultTo(knex.fn.now());

    table.index(["temp_token_hash"]);
    table.index(["email"]);
    table.index(["expires_at"]);
  });
};

exports.down = function (knex) {
  return knex.schema.dropTable("temp_registrations");
};
