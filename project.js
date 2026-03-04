const express = require('express');
const app = express();
const PORT = 3000;

// Middleware to parse JSON bodies
app.use(express.json());

// In-memory data store
let tasks = [
    { id: 1, title: "Initial Task", description: "Learn Express.js", status: "completed" }
];

// --- ROUTES ---

// 1. READ (Get all tasks)
app.get('/tasks', (req, res) => {
    res.status(200).json(tasks);
});

// 2. CREATE (Add a new task)
app.post('/tasks', (req, res) => {
    const { title, description } = req.body;
    
    if (!title || !description) {
        return res.status(400).json({ message: "Title and description are required" });
    }

    const newTask = {
        id: tasks.length + 1,
        title,
        description,
        status: "pending"
    };

    tasks.push(newTask);
    res.status(201).json(newTask);
});

// 3. UPDATE (Edit an existing task)
app.put('/tasks/:id', (req, res) => {
    const { id } = req.params;
    const { title, description, status } = req.body;

    const task = tasks.find(t => t.id === parseInt(id));

    if (!task) {
        return res.status(404).json({ message: "Task not found" });
    }

    if (title) task.title = title;
    if (description) task.description = description;
    if (status) task.status = status;

    res.json({ message: "Task updated successfully", task });
});

// 4. DELETE (Remove a task)
app.delete('/tasks/:id', (req, res) => {
    const { id } = req.params;
    const initialLength = tasks.length;
    tasks = tasks.filter(t => t.id !== parseInt(id));

    if (tasks.length === initialLength) {
        return res.status(404).json({ message: "Task not found" });
    }

    res.json({ message: "Task deleted successfully" });
});

app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});
