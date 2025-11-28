const { Sequelize } = require('sequelize');
require("dotenv").config();


const sequelize = new Sequelize( process.env.DB_NAME, process.env.DB_USER, process.env.DB_PASSWORD, {
    host: process.env.DB_HOST,
    dialect: process.env.DB_DIALECT,
    dialectOptions: {
        options: {
            encrypt: false,
            trustServerCertificate: true,
        }
    },
    logging: false,
});

// PRINT LOG WHEN CONNECTED
sequelize.authenticate()
    .then(() => console.log("📌 SQL Server Connected Successfully!"))
    .catch(err => console.log("❌ DB Connection Failed:", err.message));

module.exports = sequelize;
