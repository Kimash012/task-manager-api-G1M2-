const express = require("express");
const app = express();
const PORT = 3000;

// Middleware to parse JSON bodies (essential for POST and PUT requests)
app.use(express.json());

// In-memory "database" of students
let students = [
  { id: 1, name: "Alice Johnson", major: "Computer Science", grade: "A" },
  { id: 2, name: "Bob Smith", major: "Information Technology", grade: "B" },
];

// --- CRUD ENDPOINTS ---

// 1. CREATE: Add a new student
app.post("/students", (req, res) => {
  const { name, major, grade } = req.body;

  if (!name || !major) {
    return res.status(400).json({ message: "Name and Major are required" });
  }

  const newStudent = {
    id: students.length + 1, // Simple ID generation
    name,
    major,
    grade: grade || "N/A",
  };

  students.push(newStudent);
  res.status(201).json(newStudent);
});

// 2. READ: View all students
app.get("/students", (req, res) => {
  res.status(200).json(students);
});

// 3. READ: View a single student by ID
app.get("/students/:id", (req, res) => {
  const student = students.find((s) => s.id === parseInt(req.params.id));
  if (!student) return res.status(404).json({ message: "Student not found" });
  res.json(student);
});

// 4. UPDATE: Edit a student's record
app.put("/students/:id", (req, res) => {
  const student = students.find((s) => s.id === parseInt(req.params.id));
  if (!student) return res.status(404).json({ message: "Student not found" });

  // Update only the fields provided in the request body
  student.name = req.body.name || student.name;
  student.major = req.body.major || student.major;
  student.grade = req.body.grade || student.grade;

  res.json({ message: "Student updated successfully", student });
});

// 5. DELETE: Remove a student record
app.delete("/students/:id", (req, res) => {
  const studentIndex = students.findIndex(
    (s) => s.id === parseInt(req.params.id),
  );

  if (studentIndex === -1) {
    return res.status(404).json({ message: "Student not found" });
  }

  const deletedStudent = students.splice(studentIndex, 1);
  res.json({ message: "Student deleted", record: deletedStudent[0] });
});

// Start the server
app.listen(PORT, () => {
  console.log(`Student Record API is running at http://localhost:${PORT}`);
  console.log(`Press Ctrl+C to stop the server.`);
});
