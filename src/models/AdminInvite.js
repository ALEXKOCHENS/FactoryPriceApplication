const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");
const { generateHash } = require("../utils/security/encryption");

const AdminInvite = sequelize.define(
  "AdminInvite",
  {
    invite_id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    invite_token_hash: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    admin_id: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: "Admins",
        key: "admin_id",
      },
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        isEmail: true,
      },
    },
    issued_by: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: "Admins",
        key: "admin_id",
      },
    },
    issued_at: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
    },
    expires_at: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    used_at: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    used_by_ip: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    revoked: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
  },
  {
    tableName: "admin_invites",
    timestamps: true,
    underscored: true,
  }
);

// Static methods
AdminInvite.hashToken = (token) => generateHash(token);

module.exports = AdminInvite;
