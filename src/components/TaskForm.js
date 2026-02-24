import React, { useState, useEffect } from "react";

function TaskForm({ addTask, editTask }) {
  const [task, setTask] = useState({
    title: "",
    description: "",
    priority: "Low",
    dueDate: "",
    status: "To Do"
  });

  useEffect(() => {
    if (editTask) setTask(editTask);
  }, [editTask]);

  const handleSubmit = (e) => {
    e.preventDefault();
    addTask(task);
    setTask({
      title: "",
      description: "",
      priority: "Low",
      dueDate: "",
      status: "To Do"
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input type="text" placeholder="Title" required
        value={task.title}
        onChange={(e) => setTask({ ...task, title: e.target.value })} />
      <textarea placeholder="Description" required
        value={task.description}
        onChange={(e) => setTask({ ...task, description: e.target.value })} />
      <select value={task.priority}
        onChange={(e) => setTask({ ...task, priority: e.target.value })}>
        <option>Low</option>
        <option>Medium</option>
        <option>High</option>
      </select>
      <input type="date" required
        value={task.dueDate}
        onChange={(e) => setTask({ ...task, dueDate: e.target.value })} />
      <button type="submit">{editTask ? "Update Task" : "Add Task"}</button>
    </form>
  );
}

export default TaskForm;