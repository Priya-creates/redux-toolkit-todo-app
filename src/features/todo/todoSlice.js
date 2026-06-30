import { createSlice } from "@reduxjs/toolkit";

export const todoSlice = createSlice({
  name: "todo",
  initialState: {
    tasks: [],
  },
  reducers: {
    addTask(state, action) {
      state.tasks.push(action.payload);
    },
    removeTask(state, action) {
      state.tasks = state.tasks.filter((ele) => ele.id !== action.payload.id);
    },
    markComplete(state, action) {
      // find the task //mark it complted true
      let task = state.tasks.find((ele) => ele.id === action.payload.id);
      task.completed = !task.completed;
    },
    editTask(state, action) {
      let t = state.tasks.find((ele) => ele.id === action.payload.id);
      t.task = action.payload.updatedTask;
    },
  },
});

export const { addTask, removeTask, markComplete, editTask } =
  todoSlice.actions;
