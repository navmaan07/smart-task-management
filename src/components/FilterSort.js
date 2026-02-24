import React from "react";

function FilterSort({ setFilterStatus, setFilterPriority, setSortOrder }) {
  return (
    <div>
      <select onChange={(e) => setFilterStatus(e.target.value)}>
        <option value="All">All Status</option>
        <option>To Do</option>
        <option>In Progress</option>
        <option>Completed</option>
      </select>

      <select onChange={(e) => setFilterPriority(e.target.value)}>
        <option value="All">All Priority</option>
        <option>Low</option>
        <option>Medium</option>
        <option>High</option>
      </select>

      <select onChange={(e) => setSortOrder(e.target.value)}>
        <option value="asc">Due Date ↑</option>
        <option value="desc">Due Date ↓</option>
      </select>
    </div>
  );
}

export default FilterSort;