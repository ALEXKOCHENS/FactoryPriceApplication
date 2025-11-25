const knex = require("../../src/config/database");
const bcrypt = require("bcryptjs");
const { v4: uuidv4 } = require("uuid");

const getCurrentAdmin = async (req, res) => {
  try {
    const admin = await knex("admins")
      .select(
        "admin_id",
        "email",
        "first_name", 
        "last_name",
        "role",
        "status",
        "last_login",
        "created_at"
      )
      .where("admin_id", req.admin.admin_id)
      .first();

    if (!admin) {
      return res.status(404).json({
        status: "error",
        message: "Admin not found"
      });
    }

    res.json({
      status: "success",
      data: admin
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: "Failed to fetch current admin"
    });
  }
};

const getAllAdmins = async (req, res) => {
  try {
    const admins = await knex("admins")
      .select(
        "admin_id",
        "email", 
        "first_name",
        "last_name",
        "role",
        "status",
        "last_login",
        "created_at"
      )
      .orderBy("created_at", "desc");

    res.json({
      status: "success",
      data: admins
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: "Failed to fetch admins"
    });
  }
};

const getActiveAdmins = async (req, res) => {
  try {
    const admins = await knex("admins")
      .select(
        "admin_id",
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

    res.json({
      status: "success",
      data: admins
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: "Failed to fetch active admins"
    });
  }
};

const getSuspendedAdmins = async (req, res) => {
  try {
    const admins = await knex("admins")
      .select(
        "admin_id",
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

    res.json({
      status: "success",
      data: admins
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: "Failed to fetch suspended admins"
    });
  }
};

const updateAdminStatus = async (req, res) => {
  try {
    const { adminId } = req.params;
    const { status } = req.body;

    await knex("admins")
      .where("admin_id", adminId)
      .update({
        status,
        updated_at: knex.fn.now()
      });

    res.json({
      status: "success",
      message: "Admin status updated successfully"
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: "Failed to update admin status"
    });
  }
};

module.exports = {
  getCurrentAdmin,
  getAllAdmins,
  getActiveAdmins,
  getSuspendedAdmins,
  updateAdminStatus
};