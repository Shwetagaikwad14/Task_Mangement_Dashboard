import { useState, useEffect } from "react";
import TaskForm from "../components/TaskForm";
import TaskCard from "../components/TaskCard";
import FilterBar from "../components/FilterBar";
import "./Dashboard.css";

function Dashboard() {

  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("tasks");
    return saved ? JSON.parse(saved) : [];
  });

  const [filter, setFilter] = useState("All");
  const [editTask, setEditTask] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");

  // PAGINATION STATE
  const [currentPage, setCurrentPage] = useState(1);
  const tasksPerPage = 4;

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (task) => {
    setTasks([...tasks, task]);
  };

  const updateTask = (updatedTask) => {
    setTasks(tasks.map(task =>
      task.id === updatedTask.id ? updatedTask : task
    ));
    setEditTask(null);
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  // FILTER + SEARCH
  const filteredTasks = tasks.filter(task => {

    const statusMatch =
      filter === "All" || task.status === filter;

    const searchMatch =
      task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      task.description.toLowerCase().includes(searchQuery.toLowerCase());

    return statusMatch && searchMatch;
  });

  // PAGINATION LOGIC
  const indexOfLastTask = currentPage * tasksPerPage;
  const indexOfFirstTask = indexOfLastTask - tasksPerPage;
  const currentTasks = filteredTasks.slice(indexOfFirstTask, indexOfLastTask);

  const totalPages = Math.ceil(filteredTasks.length / tasksPerPage);

  return (
    <div className="dashboard">

      <h1>Task Management Dashboard</h1>

      <div className="dashboard-container">

        {/* LEFT SIDE FORM */}
        <div className="form-section">
          <h2 className="form-title">Add New Task</h2>

          <TaskForm
            addTask={addTask}
            updateTask={updateTask}
            editTask={editTask}
          />
        </div>

        {/* RIGHT SIDE */}
        <div className="right-section">

          {/* SEARCH BAR */}
          <div className="search-bar">
            <input
              type="text"
              placeholder="Search tasks..."
              className="search-input"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <FilterBar filter={filter} setFilter={setFilter} />

          <div className="task-section">
            {currentTasks.length === 0 ? (
              <p className="empty-text">No tasks found</p>
            ) : (
              currentTasks.map(task => (
                <TaskCard
                  key={task.id}
                  task={task}
                  deleteTask={deleteTask}
                  setEditTask={setEditTask}
                />
              ))
            )}
          </div>

          {/* PAGINATION BUTTONS */}
          <div className="pagination">
            {Array.from({ length: totalPages }, (_, index) => (
              <button
                key={index}
                className={currentPage === index + 1 ? "active-page" : ""}
                onClick={() => setCurrentPage(index + 1)}
              >
                {index + 1}
              </button>
            ))}
          </div>

        </div>

      </div>

    </div>
  );
}

export default Dashboard;