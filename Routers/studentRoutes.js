const express = require("express");
const router = express.Router();
const controller = require("../Controllers/studentController");

const auth = require("../middleware/authMiddleware");
const role = require("../middleware/roleMiddleware");

router.post("/students", auth, role(["ADMIN", "HOD"]), controller.addStudent);
router.get("/students", auth, role(["ADMIN", "HOD", "TEACHER"]), controller.getStudents);
router.get("/students/:id", auth, role(["ADMIN","HOD", "TEACHER"]), controller.getStudentById);
router.put("/students/:id", auth, role(["ADMIN", "HOD"]), controller.updateStudent);
router.delete("/students/:id", auth, role(["ADMIN"]), controller.deleteStudent);

module.exports = router;

