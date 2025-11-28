
const User = require("../models/userModel");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const response = require("../utils/response");

module.exports = {

  register: async (req, res) => {
    try {
      let {
        name,
        education,
        country,
        state,
        city,
        userName,
        email,
        password,
        role
      } = req.body;

      // Normalize role
      const allowedRoles = ["ADMIN", "HOD", "TEACHER", "STUDENT"];
      role = role?.toUpperCase();
      if (!allowedRoles.includes(role)) {
        role = "STUDENT";
      }

      // Check existing user
      const existingUser = await User.findOne({ where: { email } });
      if (existingUser) {
        return response.error(res, "User already exists", 400);
      }

      const hashedPass = await bcrypt.hash(password, 10);

      const user = await User.create({
        name,
        education,
        country,
        state,
        city,
        userName,
        email,
        password: hashedPass,
        role
      });

      return response.success(res, "User Registered Successfully", user);

    } catch (err) {
      return response.error(res, err.message);
    }
  },




  login: async (req, res) => {
    try {
      const { email, password } = req.body;

      const user = await User.findOne({ where: { email } });
      if (!user) return response.error(res, "User Not Found", 404);

      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) return response.error(res, "Invalid Credentials", 400);

      const token = jwt.sign(
        { id: user.id, role: user.role },
        process.env.MY_SECRET_KEY,
        { expiresIn: "2h" }
      );

      return response.success(res, "Login Successful", { token });

    } catch (err) {
      return response.error(res, err.message);
    }
  },

  getAllUsers: async (req, res) => {
    try {
      const users = await User.findAll({
        attributes: { exclude: ["password"] } // password hide
      });

      return response.success(res, "Users fetched successfully", users);

    } catch (err) {
      return response.error(res, err.message, 500);
    }
  },
  // DELETE USER
  // ============================
  deleteUser: async (req, res) => {
    try {
      const { id } = req.params;

      const user = await User.findByPk(id);
      if (!user) return response.error(res, "User not found", 404);

      await user.destroy();

      return response.success(res, "User deleted successfully");

    } catch (err) {
      return response.error(res, err.message, 500);
    }
  },
  updateUser: async (req, res) => {
    try {
      const { id } = req.params;

      const {
        name,
        education,
        country,
        state,
        city,
        userName,
        email,
        // role
      } = req.body;

      const user = await User.findByPk(id);
      if (!user) return response.error(res, "User not found", 404);

      await user.update({
        name,
        education,
        country,
        state,
        city,
        userName,
        email,
        // role
      });

      return response.success(res, "User updated successfully", user);

    } catch (err) {
      return response.error(res, err.message, 500);
    }
  },
  getLoginUsers: async (req, res) => {
    try {
      const users = await User.findAll({
        attributes: ["id", "email", ]   // ❌ remove createdAt
      });

      return response.success(res, "Login User List Fetched", users);
    } catch (err) {
      return response.error(res, err.message, 500);
    }
  }
};

