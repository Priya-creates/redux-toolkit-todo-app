import React from "react";

const TodoInput = ({
  taskInput,
  setTaskInput,
  handleAddTask,
}) => {
  return (
    <div className="todo-input-container">
      <input
        className="todo-input"
        type="text"
        placeholder="Enter task"
        value={taskInput}
        onChange={(e) => setTaskInput(e.target.value)}
      />

      <button
        className="add-btn"
        onClick={() => handleAddTask(taskInput)}
      >
        Add
      </button>
    </div>
  );
};

export default TodoInput;