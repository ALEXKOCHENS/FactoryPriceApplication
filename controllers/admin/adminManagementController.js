const knex = require("../../src/config/database");
const bcrypt = require("bcryptjs");

const getCurrentAdmin = async (req, res) => {
  try {
    const adminId = req.admin.admin_id || req.admin.userId;
    const admin = await knex("admins")
      .select(
        "admin_id",
        "id",
        "email",
        "first_name",
        "last_name",
        "role",
        "status",
        "last_login",
        "created_at"
      )
      .where(function() {
        this.where("admin_id", adminId).orWhere("id", adminId);
      })
      .first();

    if (!admin) {
      return res.status(404).json({
        status: "error",
        message: "Admin not found",
      });
    }

    res.json({
      status: "success",
      data: {
        ...admin,
        admin_id: admin.admin_id || admin.id
      },
    });
  } catch (error) {
    console.error("Get current admin error:", error);
    res.status(500).json({
      status: "error",
      message: "Failed to fetch current admin",
    });
  }
};

const getAllAdmins = async (req, res) => {
  try {
    const admins = await knex("admins")
      .select(
        "admin_id",
        "id",
        "email",
        "first_name",
        "last_name",
        "role",
        "status",
        "last_login",
        "created_at"
      )
      .orderBy("created_at", "desc");

    const formattedAdmins = admins.map(admin => ({
      ...admin,
      admin_id: admin.admin_id || admin.id
    }));

    res.json({
      status: "success",
      data: formattedAdmins,
    });
  } catch (error) {
    console.error("Get all admins error:", error);
    res.status(500).json({
      status: "error",
      message: "Failed to fetch admins",
    });
  }
};

const getActiveAdmins = async (req, res) => {
  try {
    const admins = await knex("admins")
      .select(
        "admin_id",
        "id",
        "email",
        "first_name",
        "last_name",
        "role",
        "status",
        "last_login",
        "created_at"
      )
      .where("status", "active")
      .orderBy("created_at", "desc");

    const formattedAdmins = admins.map(admin => ({
      ...admin,
      admin_id: admin.admin_id || admin.id
    }));

    res.json({
      status: "success",
      data: formattedAdmins,
    });
  } catch (error) {
    console.error("Get active admins error:", error);
    res.status(500).json({
      status: "error",
      message: "Failed to fetch active admins",
    });
  }
};

const getSuspendedAdmins = async (req, res) => {
  try {
    const admins = await knex("admins")
      .select(
        "admin_id",
        "id",
        "email",
        "first_name",
        "last_name",
        "role",
        "status",
        "last_login",
        "created_at"
      )
      .where("status", "suspended")
      .orderBy("created_at", "desc");

    const formattedAdmins = admins.map(admin => ({
      ...admin,
      admin_id: admin.admin_id || admin.id
    }));

    res.json({
      status: "success",
      data: formattedAdmins,
    });
  } catch (error) {
    console.error("Get suspended admins error:", error);
    res.status(500).json({
      status: "error",
      message: "Failed to fetch suspended admins",
    });
  }
};

const updateAdminStatus = async (req, res) => {
  try {
    const { adminId } = req.params;
    const { status } = req.body;

    await knex("admins")
      .where(function() {
        this.where("admin_id", adminId).orWhere("id", adminId);
      })
      .update({
        status,
        updated_at: knex.fn.now(),
      });

    res.json({
      status: "success",
      message: "Admin status updated successfully",
    });
  } catch (error) {
    console.error("Update admin status error:", error);
    res.status(500).json({
      status: "error",
      message: "Failed to update admin status",
    });
  }
};

module.exports = {
  getCurrentAdmin,
  getAllAdmins,
  getActiveAdmins,
  getSuspendedAdmins,
  updateAdminStatus,
};
