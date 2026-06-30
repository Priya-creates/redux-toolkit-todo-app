import React from "react";

const TodoStats = ({ tasks }) => {
  return (
    <div className="stats-container">

      <div className="stat-card">
        Total: {tasks.length}
      </div>

      <div className="stat-card">
        Completed:
        {tasks.filter((ele)=>ele.completed).length}
      </div>

      <div className="stat-card">
        Pending:
        {tasks.filter((ele)=>!ele.completed).length}
      </div>

    </div>
  );
};

export default TodoStats;