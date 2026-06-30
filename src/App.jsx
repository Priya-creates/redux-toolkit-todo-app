import React, { useEffect, useState } from "react";
import { FaFilter } from "react-icons/fa6";
import { useDispatch, useSelector } from "react-redux";

import {
  addTask,
  removeTask,
  markComplete,
  editTask,
} from "./features/todo/todoSlice";

import FilterBox from "./components/FilterBox";
import TodoInput from "./components/TodoInput";
import TodoItem from "./components/TodoItem";
import TodoStats from "./components/TodoStats";

const App = () => {
  const [taskInput, setTaskInput] = useState("");
  const [editId, setEditId] = useState("");
  const [updatedTask, setUpdatedTask] = useState("");
  const [openFilter, setOpenFilter] = useState(false);
  const [filteredTasks, setFilteredTasks] = useState([]);

  const dispatch = useDispatch();

  const tasks = useSelector((state) => state.todo.tasks);

  const localStorage_tasks = JSON.parse(localStorage.getItem("tasks")) || [];

  useEffect(() => {
    if (localStorage_tasks.length > 0) {
      localStorage_tasks.forEach((ele) => {
        dispatch(addTask(ele));
      });
    }

    setFilteredTasks(localStorage_tasks);
  }, []);

  useEffect(() => {
    setFilteredTasks(tasks);
  }, [tasks]);

  function handleAddTask(task) {
    const date = new Date();
    const new_task = {
      id: crypto.randomUUID(),
      createdAt: date.toLocaleString("IN"),
      task: task,
      completed: false,
    };

    dispatch(addTask(new_task));
    setTaskInput("");
    const existing_tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    existing_tasks.push(new_task);
    localStorage.setItem("tasks", JSON.stringify(existing_tasks));
  }
    function handleEdit(ele) {
    if (editId === ele.id) {
      const data = {
        id: ele.id,
        updatedTask: updatedTask,
      };
      dispatch(editTask(data));
      const existing_tasks = JSON.parse(localStorage.getItem("tasks")) || [];
      const t = existing_tasks.find((el) => data.id === el.id);
      if (!t) return;
      t.task = updatedTask;
      localStorage.setItem("tasks", JSON.stringify(existing_tasks));
      setUpdatedTask("");
      setEditId("");
    } else {
      setEditId(ele.id);
      setUpdatedTask(ele.task);
    }
  }

  function handleDelete(ele) {
    dispatch(removeTask(ele));
    let existing_tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    let remaining_tasks = existing_tasks.filter((el) => el.id !== ele.id);
    localStorage.setItem("tasks", JSON.stringify(remaining_tasks));
  }

  function handleMarkComplete(ele) {
    dispatch(markComplete(ele));
    const existing_tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    const task = existing_tasks.find((el) => ele.id === el.id);
    if (!task) return;
    task.completed = !task.completed;
    localStorage.setItem("tasks", JSON.stringify(existing_tasks));
  }


  /* keep all your existing functions exactly same */

  return (
    <div className="app-container">
      <h1>Todo App</h1>

      <TodoInput
        taskInput={taskInput}
        setTaskInput={setTaskInput}
        handleAddTask={handleAddTask}
      />

      <button
        className="filter-btn"
        onClick={() => setOpenFilter((prev) => !prev)}
      >
        Filters
        <FaFilter />
      </button>

      {openFilter && (
        <FilterBox
          filteredTasks={filteredTasks}
          setFilteredTasks={setFilteredTasks}
        />
      )}

      <TodoStats tasks={tasks} />

      <div>
        {filteredTasks.map((ele) => (
          <TodoItem
            key={ele.id}
            ele={ele}
            editId={editId}
            updatedTask={updatedTask}
            setUpdatedTask={setUpdatedTask}
            handleEdit={handleEdit}
            handleDelete={handleDelete}
            handleMarkComplete={handleMarkComplete}
          />
        ))}
      </div>
    </div>
  );
};

export default App;
