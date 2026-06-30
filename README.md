# Redux Toolkit Todo App

A responsive Todo application built with React and Redux Toolkit that allows users to create, manage, and organize tasks efficiently. The application supports full task management operations along with filtering, task statistics, and persistent storage using the browser's Local Storage API.

This project was built primarily to strengthen Redux Toolkit concepts and gain hands-on practice with state management, Redux flow, component structuring, and real-world application logic.

---

## Features

✅ Add new tasks
✅ Edit existing tasks
✅ Delete tasks
✅ Mark tasks as completed/pending
✅ Filter tasks by:

* All
* Pending
* Completed

✅ Real-time task statistics:

* Total tasks
* Completed tasks
* Pending tasks

✅ Local storage persistence (tasks remain after refresh)

✅ Responsive UI

---

## Tech Stack

* React
* Redux Toolkit
* React Redux
* React Hooks
* React Icons
* CSS
* Local Storage API

---

## Project Structure

```txt
src/
├── app/
│   └── store.js
│
├── features/
│   └── todo/
│       └── todoSlice.js
│
├── components/
│   ├── FilterBox.jsx
│   ├── TodoInput.jsx
│   ├── TodoItem.jsx
│   └── TodoStats.jsx
│
├── App.jsx
├── main.jsx
└── index.css
```

---

## Redux State Flow

```txt
User Interaction
       ↓
Button Click / Input Event
       ↓
Dispatch Action
       ↓
Redux Action Creator
       ↓
Slice Reducer Updates State
       ↓
Redux Store Updates
       ↓
useSelector Receives Updated State
       ↓
Components Re-render
       ↓
Updated UI Displayed
```

---

## Concepts Practiced

* Redux Store setup
* createSlice()
* Actions and Reducers
* dispatch()
* useSelector()
* useDispatch()
* Global state vs Local state
* Component decomposition
* Local Storage synchronization
* Controlled inputs
* State-driven rendering

---

## Installation & Setup

Clone the repository:

```bash
git clone <repository-url>
```

Move into project folder:

```bash
cd redux-toolkit-todo-app
```

Install dependencies:

```bash
npm install
```

Run the project:

```bash
npm run dev
```

---

## Screenshots

![screenshot_1](./src/assets/ss1.png)
![screenshot_2](./src/assets/ss2.png)
![screenshot_3](./src/assets/ss3.png)
![screenshot_4](./src/assets/ss4.png)

---

## Future Improvements

* Search functionality
* Task priorities
* Due dates
* Drag and drop support
* Dark mode
* Better animations

---

## Author

Built as a learning project to strengthen Redux Toolkit concepts and practice real-world state management patterns.
