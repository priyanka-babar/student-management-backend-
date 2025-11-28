const express = require("express");
const router = express.Router();
const controller = require("../Controllers/userController");

// Country list
// const countryList = [
//   { id: 1, name: "India" },
//   { id: 2, name: "United States" },
//   { id: 3, name: "United Kingdom" },
//   { id: 4, name: "Canada" },
//   { id: 5, name: "Australia" },
//   { id: 6, name: "Germany" },
//   { id: 7, name: "France" },
//   { id: 8, name: "Japan" },
//   { id: 9, name: "China" },
//   { id: 10, name: "Brazil" }
// ];

// // GET countries
// router.get("/countries", (req, res) => {
//   res.json(countryList);
// });

// Existing user routes
router.post("/register", controller.register);
router.post("/login", controller.login);
router.get("/login-list", controller.getLoginUsers);
router.get("/getlist", controller.getAllUsers);
router.put("/edit-user/:id", controller.updateUser);
router.delete("/delete-user/:id", controller.deleteUser);

module.exports = router;
