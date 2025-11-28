const express = require("express");
const cors = require("cors"); // <-- Import cors
const app = express();
const studentRoutes = require("./Routers/studentRoutes");
const userRoutes = require("./Routers/userRoutes");
const syncTables = require("./sync/syncTables");
const countryRoutes = require("./Routers/countryRouter");


require("dotenv").config();

// ✅ Enable CORS for your frontend
app.use(cors({
  origin: "http://localhost:5173", // allow requests from your Vite frontend
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true, // optional if you plan to use cookies
}));

// Parse JSON bodies
app.use(express.json());

// Sync database tables
syncTables();

// Routes
app.use("/api/users", userRoutes);
app.use("/api/location", countryRoutes);
app.use("/api", studentRoutes);

// Start server
app.listen(process.env.PORT, () => console.log("🚀 Server running on port", process.env.PORT));
