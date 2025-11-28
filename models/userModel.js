const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const User = sequelize.define("User", {

  name: { type: DataTypes.STRING, allowNull: false },
  education: { type: DataTypes.STRING, allowNull: false },
  country: { type: DataTypes.STRING, allowNull: false },
  state: { type: DataTypes.STRING, allowNull: false },
  city: { type: DataTypes.STRING, allowNull: false },
    // lastname: { type: DataTypes.STRING, allowNull: false },
  userName: {
    type: DataTypes.STRING,
    unique: true,
    allowNull: false
  },

  email: {
    type: DataTypes.STRING,
    unique: true,
    allowNull: false
  },

  password: { type: DataTypes.STRING, allowNull: false },

  role: {
    type: DataTypes.ENUM("ADMIN", "HOD", "TEACHER", "STUDENT"),
    defaultValue: "STUDENT"
  }

}, {
  tableName: "User",
  timestamps: false
});

module.exports = User;
