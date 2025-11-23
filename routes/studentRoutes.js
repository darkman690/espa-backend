const express = require("express");
const Student = require("../models/Student");
const router = express.Router();

// POST /api/student
router.post("/", async (req, res) => {
  try {
    const student = new Student(req.body);
    await student.save();
    res.status(201).json({
      success: true,
      message: "Student created successfully",
      data: student
    });
  } catch (err) {
    res.status(400).json({
      success: false,
      message: "Error creating student",
      error: err.message
    });
  }
});

module.exports = router;
