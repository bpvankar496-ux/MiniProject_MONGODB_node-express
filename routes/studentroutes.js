const express = require("express");
const router = express.Router();
const Student = require("../models/student");

// CREATE student
router.post("/", async (req, res) => {
    let student = new Student(req.body);
    await student.save();
    res.send(student);
});

// READ all students
router.get("/", async (req, res) => {
    let students = await Student.find();
    res.send(students);
});

// UPDATE student
router.put("/:id", async (req, res) => {
    let student = await Student.findByIdAndUpdate(req.params.id, req.body, {new: true});
    res.send(student);
});

// DELETE student
router.delete("/:id", async (req, res) => {
    let student = await Student.findByIdAndDelete(req.params.id);
    res.send(student);
});

module.exports = router;