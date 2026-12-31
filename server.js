const express = require("express");

const app = express();
const PORT = 3000;

app.use(express.json());

let students = require("./Data/students.json");

app.get("/", (req, res) => {
  res.json({
    message: "Welcome to Student Management API",
  });
});

app.get("/students", (req, res) => {
  res.status(200).json(students);
});

app.get("/students/:id", (req, res) => {
  const id = Number(req.params.id);

  const student = students.find((s) => s.id === id);

  if (!student) {
    return res.status(404).json({
      message: "Student not found",
    });
  }

  res.status(200).json(student);
});

app.post("/students", (req, res) => {
  const { name, course, year } = req.body;

  if (!name || !course || !year) {
    return res.status(400).json({
      message: "Please provide name, course and year",
    });
  }

  const newStudent = {
    id: students.length + 1,
    name,
    course,
    year,
  };

  students.push(newStudent);

  res.status(201).json({
    message: "Student added successfully",
    student: newStudent,
  });
});

app.use((req, res) => {
  res.status(404).json({
    message: "Route not found",
  });
});

app.listen(PORT, () => {
  console.log(`Express server running at http://localhost:${PORT}`);
});
