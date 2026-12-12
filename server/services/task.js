const pool = require("../connection/conn");

const ALLOWED_PRIORITIES = ["low", "medium", "high"];
const ALLOWED_STATUSES = ["yetToStart", "inProgress", "completed"];

const validateTaskText = (title, description) => {
  if (!title || !description) {
    return "All fields are required!";
  }
  if (!title.trim() || !description.trim()) {
    return "Title and description cannot be empty!";
  }
  return null;
};

// adding a new task
const addTask = async (req, res) => {
  try {
    const { title, description, priority, status } = req.body;
    const validationError = validateTaskText(title, description);
    if (validationError) {
      return res.status(400).json({ error: validationError });
    }

    const taskPriority = priority ?? "low";
    const taskStatus = status ?? "yetToStart";

    if (
      !ALLOWED_PRIORITIES.includes(taskPriority) ||
      !ALLOWED_STATUSES.includes(taskStatus)
    ) {
      return res
        .status(400)
        .json({ error: "Invalid priority or status value!" });
    }

    await pool.execute(
      "INSERT INTO tasks (user_id, title, description, priority, status) VALUES (?, ?, ?, ?, ?)",
      [req.user.id, title, description, taskPriority, taskStatus],
    );

    return res.status(200).json({ success: "Task added" });
  } catch (error) {
    console.log(`Error in services/task: ${error}`);
    return res.status(500).json({ error: "Internal server error" });
  }
};

// edit task
const editTask = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, priority, status } = req.body;

    const validationError = validateTaskText(title, description);
    if (validationError) {
      return res.status(400).json({ error: validationError });
    }

    if (priority !== undefined && !ALLOWED_PRIORITIES.includes(priority)) {
      return res.status(400).json({ error: "Invalid priority value!" });
    }
    if (status !== undefined && !ALLOWED_STATUSES.includes(status)) {
      return res.status(400).json({ error: "Invalid status value!" });
    }

    const [result] = await pool.execute(
      "UPDATE tasks SET title = ?, description = ?, priority = COALESCE(?, priority), status = COALESCE(?, status) WHERE id = ? AND user_id = ?",
      [title, description, priority ?? null, status ?? null, id, req.user.id],
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: "Task not found" });
    }

    return res.status(200).json({ success: "Task updated" });
  } catch (error) {
    console.log(`Error in services/task: ${error}`);
    return res.status(500).json({ error: "Internal server error" });
  }
};

// get task (only one)
const getTask = async (req, res) => {
  try {
    const { id } = req.params;
    const [rows] = await pool.execute(
      "SELECT id, user_id, title, description, priority, status, created_at, updated_at FROM tasks WHERE id = ? AND user_id = ? LIMIT 1",
      [id, req.user.id],
    );

    if (rows.length === 0) {
      return res.status(404).json({ error: "Task not found" });
    }

    return res.status(200).json({ taskDetails: rows[0] });
  } catch (error) {
    console.log(`Error in services/task: ${error}`);
    return res.status(500).json({ error: "Internal server error" });
  }
};

// delete task
const deleteTask = async (req, res) => {
  try {
    const { id } = req.params;
    const [result] = await pool.execute(
      "DELETE FROM tasks WHERE id = ? AND user_id = ?",
      [id, req.user.id],
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: "Task not found" });
    }

    return res.status(200).json({ success: "Task deleted" });
  } catch (error) {
    console.log(`Error in services/task: ${error}`);
    return res.status(500).json({ error: "Internal server error" });
  }
};

module.exports = { addTask, editTask, getTask, deleteTask };
