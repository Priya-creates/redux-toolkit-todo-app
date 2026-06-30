import React from "react";

const TodoItem = ({
  ele,
  editId,
  updatedTask,
  setUpdatedTask,
  handleEdit,
  handleDelete,
  handleMarkComplete
}) => {
  return (
    <div className="task-card">

      <div className="task-left">

        <input
          type="checkbox"
          checked={ele.completed}
          onChange={() => handleMarkComplete(ele)}
        />

        <div className={ele.completed ? "completed" : ""}>
          {
            editId === ele.id ? (
              <input
                className="edit-input"
                type="text"
                value={updatedTask}
                onChange={(e)=>
                  setUpdatedTask(e.target.value)
                }
              />
            ) : (
              <div>{ele.task}</div>
            )
          }
        </div>

      </div>

      <div className="task-date">
        {ele.createdAt}
      </div>

      <div className="btn-group">

        <button
          className="edit-btn"
          onClick={() => handleEdit(ele)}
        >
          {editId===ele.id ? "Save":"Edit"}
        </button>

        <button
          className="delete-btn"
          onClick={() => handleDelete(ele)}
        >
          Delete
        </button>

      </div>

    </div>
  );
};

export default TodoItem;