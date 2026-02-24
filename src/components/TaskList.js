import React from "react";
import TaskItem from "./TaskItem";

function TaskList({ tasks, deleteTask, updateStatus, setEditTask }) {
  return (
    <div>
      {tasks.map(task => (
        <TaskItem
          key={task.id}
          task={task}
          deleteTask={deleteTask}
          updateStatus={updateStatus}
          setEditTask={setEditTask}
        />
      ))}
    </div>
  );
}

export default TaskList;