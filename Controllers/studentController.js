const Student = require("../models/studentModel");
const response = require("../utils/response");

module.exports = {

    //create new student
    addStudent: async (req, res) => {
        try {
            const { name, age, city } = req.body;
            await Student.create({ name, age, city });
            res.send("Student Added Successfully");
        } catch (err) {
            res.status(500).send(err.message);
        }
    },


    //get all students
    getStudents: async (req, res) => {
        try {
            const students = await Student.findAll();
            res.send(students);
        } catch (err) {
            res.status(500).send(err.message);
        }
    },


    //get single Student
     getStudentById: async (req, res) => {
        try {
            const { id } = req.params;
            const student = await Student.findByPk(id);
            if(!student){
              return response.error(res, "Student Not Found", 404);
            }
            res.send(response.success(res, "Students Fetch Successfully By Id: "+id, student));
        } catch (err) {
            return response.error(res, "Student Not Found", 500);
             
        }
    },



    //update student 
    updateStudent: async (req, res) => {
        try {
            const { id } = req.params;
            const { name, age, city } = req.body;

            await Student.update({ name, age, city }, { where: { id } });

            res.send("Student Updated Successfully");
        } catch (err) {
            res.status(500).send(err.message);
        }
    },



    // delete student
    deleteStudent: async (req, res) => {
        try {
            const { id } = req.params;

            await Student.destroy({ where: { id } });

            res.send("Student Deleted Successfully");
        } catch (err) {
            res.status(500).send(err.message);
        }
    }
};


