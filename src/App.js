import React, { useState, useEffect } from "react";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import FilterSort from "./components/FilterSort";
import DashboardSummary from "./components/DashboardSummary";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [filterStatus, setFilterStatus] = useState("All");
  const [filterPriority, setFilterPriority] = useState("All");
  const [sortOrder, setSortOrder] = useState("asc");
  const [editTask, setEditTask] = useState(null);

  useEffect(() => {
    const savedTasks = JSON.parse(localStorage.getItem("tasks"));
    if (savedTasks) setTasks(savedTasks);
  }, []);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (task) => {
    if (editTask) {
      setTasks(tasks.map(t => t.id === editTask.id ? task : t));
      setEditTask(null);
    } else {
      setTasks([...tasks, { ...task, id: Date.now() }]);
    }
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const updateStatus = (id, status) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, status } : task
    ));
  };

  const filteredTasks = tasks
    .filter(task =>
      (filterStatus === "All" || task.status === filterStatus) &&
      (filterPriority === "All" || task.priority === filterPriority)
    )
    .sort((a, b) =>
      sortOrder === "asc"
        ? new Date(a.dueDate) - new Date(b.dueDate)
        : new Date(b.dueDate) - new Date(a.dueDate)
    );

  return (
    <div className="container">
      <h1>Smart Task Management Dashboard</h1>
      <DashboardSummary tasks={tasks} />
      <TaskForm addTask={addTask} editTask={editTask} />
      <FilterSort
        setFilterStatus={setFilterStatus}
        setFilterPriority={setFilterPriority}
        setSortOrder={setSortOrder}
      />
      <TaskList
        tasks={filteredTasks}
        deleteTask={deleteTask}
        updateStatus={updateStatus}
        setEditTask={setEditTask}
      />
    </div>
  );
}

export default App;