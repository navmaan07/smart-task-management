import React from "react";

function TaskItem({ task, deleteTask, updateStatus, setEditTask }) {
  return (
    <div className={`task ${task.status.replace(" ", "-")}`}>
      <h3>{task.title}</h3>
      <p>{task.description}</p>
      <p>Priority: {task.priority}</p>
      <p>Due: {task.dueDate}</p>
      <select value={task.status}
        onChange={(e) => updateStatus(task.id, e.target.value)}>
        <option>To Do</option>
        <option>In Progress</option>
        <option>Completed</option>
      </select>
      <button onClick={() => setEditTask(task)}>Edit</button>
      <button onClick={() => deleteTask(task.id)}>Delete</button>
    </div>
  );
}

export default TaskItem;