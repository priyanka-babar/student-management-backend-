const sequelize = require("../config/db");
const Student = require("../models/studentModel");

const syncTables = async () => {
    try {
        await sequelize.sync({ force: true }); // recreate tables
        console.log("📌 Tables Synced Successfully!");
    } catch (error) {m
        console.error("❌ Table Sync Failed:", error.message);
    }
};
module.exports = syncTables;
