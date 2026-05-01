const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors({ origin: "*" }));
app.use(express.json());

// 🔗 MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/cgpaDB")
  .then(() => console.log("✅ MongoDB Connected"))
  .catch(err => console.log("❌ Error:", err));

// 🧾 Schema
const studentSchema = new mongoose.Schema({
  semester: Number,
  subjects: [
    {
      name: String,
      credit: Number,
      grade: Number
    }
  ],
  cgpa: Number
});

const Student = mongoose.model("Student", studentSchema);

// 🧮 Calculate API
app.post("/calculate", async (req, res) => {
  try {
    const { semester, subjects } = req.body;

    let totalCredits = 0;
    let totalPoints = 0;

    subjects.forEach(sub => {
    const credit = Number(sub.credit) || 0;
    const grade = Number(sub.grade) || 0;

    totalCredits += credit;
    totalPoints += credit * grade;
    });

    const cgpa = totalCredits > 0 ? totalPoints / totalCredits : 0;
    const hasArrear = subjects.some(sub => sub.grade === 0);

    const newStudent = new Student({
      semester,
      subjects,
      cgpa
    });

    await newStudent.save();

    res.json({ cgpa, hasArrear });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

// 🚀 Server
app.listen(5000, () => {
  console.log("🚀 Server running on port 5000");
});
