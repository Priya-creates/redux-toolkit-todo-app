import React, { useState, useEffect } from "react";
import { useSelector } from "react-redux";

const FilterBox = ({ filteredTasks, setFilteredTasks }) => {
  const [selFilter, setSelFilter] = useState("all");
  const tasks = useSelector((state) => state.todo.tasks);

  useEffect(() => {
    console.log(selFilter);
    if (selFilter === "all") {
      setFilteredTasks(tasks);
    } else if (selFilter === "pending") {
      const filter_tasks = tasks.filter((ele) => ele.completed === false);
      setFilteredTasks(filter_tasks);
    } else {
      const filter_tasks = tasks.filter((ele) => ele.completed === true);
      setFilteredTasks(filter_tasks);
    }
  }, [selFilter]);

  return (
    <div className="filter-box">
      <label>
        <input
          type="radio"
          name="filter"
          checked={selFilter === "all"}
          value="all"
          onChange={(e) => setSelFilter(e.target.value)}
        />
        All
      </label>
      <label>
        <input
          type="radio"
          name="filter"
          checked={selFilter === "pending"}
          value="pending"
          onChange={(e) => setSelFilter(e.target.value)}
        />
        Pending
      </label>
      <label>
        <input
          type="radio"
          name="filter"
          checked={selFilter === "completed"}
          value="completed"
          onChange={(e) => setSelFilter(e.target.value)}
        />
        Completed
      </label>
    </div>
  );
};

export default FilterBox;
