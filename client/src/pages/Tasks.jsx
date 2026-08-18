import { useEffect, useState } from "react";

import Sidebar from "../components/layout/Sidebar";
import Topbar from "../components/layout/Topbar";

import {
  FaPlus,
  FaCheckCircle,
  FaClock,
  FaEdit,
  FaTrash,
  FaCheck,
} from "react-icons/fa";

import "../styles/task.css";


function Tasks() {

  /* =========================================
     LOAD TASKS
  ========================================= */

  const [tasks, setTasks] = useState(() => {

    const savedTasks =
      localStorage.getItem(
        "taskflow-tasks"
      );

    if (savedTasks) {

      try {

        const parsedTasks =
          JSON.parse(savedTasks);

        if (Array.isArray(parsedTasks)) {
          return parsedTasks;
        }

      } catch (error) {

        console.error(
          "Failed to load tasks:",
          error
        );

      }

    }

    return [
      {
        id: 1,
        title: "Complete React Dashboard",
        description:
          "Finish the remaining dashboard components.",
        dueDate: "",
        priority: "High",
        completed: false,
      },
      {
        id: 2,
        title: "DSA Practice",
        description:
          "Solve two array problems.",
        dueDate: "",
        priority: "Medium",
        completed: true,
      },
    ];

  });


  /* =========================================
     FORM STATE
  ========================================= */

  const [showForm, setShowForm] =
    useState(false);

  const [editingTask, setEditingTask] =
    useState(null);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    dueDate: "",
    priority: "Medium",
  });


  /* =========================================
     SAVE TASKS
  ========================================= */

  useEffect(() => {

    localStorage.setItem(
      "taskflow-tasks",
      JSON.stringify(tasks)
    );

    window.dispatchEvent(
      new Event("taskflow-data-updated")
    );

  }, [tasks]);


  /* =========================================
     HANDLE INPUT
  ========================================= */

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value,
    });

  };


  /* =========================================
     RESET FORM
  ========================================= */

  const resetForm = () => {

    setFormData({
      title: "",
      description: "",
      dueDate: "",
      priority: "Medium",
    });

    setEditingTask(null);

    setShowForm(false);

  };


  /* =========================================
     OPEN ADD FORM
  ========================================= */

  const openAddForm = () => {

    setEditingTask(null);

    setFormData({
      title: "",
      description: "",
      dueDate: "",
      priority: "Medium",
    });

    setShowForm(true);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });

  };


  /* =========================================
     ADD / UPDATE TASK
  ========================================= */

  const handleSubmit = (e) => {

    e.preventDefault();

    const title =
      formData.title.trim();

    if (!title) {
      return;
    }


    if (editingTask) {

      setTasks((currentTasks) =>

        currentTasks.map((task) =>

          task.id === editingTask.id

            ? {
                ...task,

                title,

                description:
                  formData.description.trim(),

                dueDate:
                  formData.dueDate,

                priority:
                  formData.priority,
              }

            : task

        )

      );

    } else {

      const newTask = {

        id: Date.now(),

        title,

        description:
          formData.description.trim(),

        dueDate:
          formData.dueDate,

        priority:
          formData.priority,

        completed: false,

      };


      setTasks((currentTasks) => [

        ...currentTasks,

        newTask,

      ]);

    }


    resetForm();

  };


  /* =========================================
     EDIT TASK
  ========================================= */

  const handleEdit = (task) => {

    setEditingTask(task);

    setFormData({

      title:
        task.title || "",

      description:
        task.description || "",

      dueDate:
        task.dueDate || "",

      priority:
        task.priority || "Medium",

    });

    setShowForm(true);


    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });

  };


  /* =========================================
     DELETE TASK
  ========================================= */

  const handleDelete = (id) => {

    const confirmed =
      window.confirm(
        "Are you sure you want to delete this task?"
      );

    if (!confirmed) {
      return;
    }


    setTasks((currentTasks) =>

      currentTasks.filter(
        (task) => task.id !== id
      )

    );

  };


  /* =========================================
     COMPLETE / UNDO
  ========================================= */

  const handleComplete = (id) => {

    setTasks((currentTasks) =>

      currentTasks.map((task) =>

        task.id === id

          ? {
              ...task,

              completed:
                !task.completed,
            }

          : task

      )

    );

  };


  /* =========================================
     STATISTICS
  ========================================= */

  const completedTasks =
    tasks.filter(
      (task) =>
        task.completed
    ).length;


  const pendingTasks =
    tasks.filter(
      (task) =>
        !task.completed
    ).length;


  const totalTasks =
    tasks.length;


  /* =========================================
     RENDER
  ========================================= */

  return (

    <div className="dashboard-layout">

      {/* SIDEBAR */}

      <Sidebar />


      {/* MAIN CONTENT */}

      <main className="dashboard-content">

        <Topbar />


        <div className="tasks-page">


          {/* =================================
              HEADER
          ================================= */}

          <div className="tasks-header">

            <div>

              <p className="welcome-label">
                PRODUCTIVITY
              </p>

              <h1>
                Tasks
              </h1>

              <p>
                Organize your work and stay productive.
              </p>

            </div>


            <button
              type="button"
              className="primary-btn"
              onClick={openAddForm}
            >

              <FaPlus />

              Add Task

            </button>

          </div>


          {/* =================================
              STATISTICS
          ================================= */}

          <div className="task-stats">


            {/* COMPLETED */}

            <div className="task-stat-card">

              <div className="task-stat-icon green">
                <FaCheckCircle />
              </div>

              <div>

                <span>
                  Completed
                </span>

                <strong>
                  {completedTasks}
                </strong>

              </div>

            </div>


            {/* PENDING */}

            <div className="task-stat-card">

              <div className="task-stat-icon orange">
                <FaClock />
              </div>

              <div>

                <span>
                  Pending
                </span>

                <strong>
                  {pendingTasks}
                </strong>

              </div>

            </div>


            {/* TOTAL */}

            <div className="task-stat-card">

              <div className="task-stat-icon blue">
                <FaCheck />
              </div>

              <div>

                <span>
                  Total Tasks
                </span>

                <strong>
                  {totalTasks}
                </strong>

              </div>

            </div>

          </div>


          {/* =================================
              ADD / EDIT FORM
          ================================= */}

          {showForm && (

            <div className="task-form-card">

              <div className="task-form-header">

                <div>

                  <h2>
                    {editingTask
                      ? "Edit Task"
                      : "Add New Task"}
                  </h2>

                  <p>
                    {editingTask
                      ? "Update your task details."
                      : "Create a new task to stay organized."}
                  </p>

                </div>

              </div>


              <form
                onSubmit={handleSubmit}
              >

                <div className="task-form-grid">


                  {/* TITLE */}

                  <div className="task-field">

                    <label>
                      Task Title
                    </label>

                    <input
                      type="text"
                      name="title"
                      placeholder="Enter task title"
                      value={formData.title}
                      onChange={handleChange}
                      required
                    />

                  </div>


                  {/* PRIORITY */}

                  <div className="task-field">

                    <label>
                      Priority
                    </label>

                    <select
                      name="priority"
                      value={formData.priority}
                      onChange={handleChange}
                    >

                      <option value="High">
                        High
                      </option>

                      <option value="Medium">
                        Medium
                      </option>

                      <option value="Low">
                        Low
                      </option>

                    </select>

                  </div>


                  {/* DESCRIPTION */}

                  <div className="task-field full-width">

                    <label>
                      Description
                    </label>

                    <textarea
                      name="description"
                      placeholder="Enter task description"
                      value={formData.description}
                      onChange={handleChange}
                      rows="4"
                    />

                  </div>


                  {/* DUE DATE */}

                  <div className="task-field">

                    <label>
                      Due Date
                    </label>

                    <input
                      type="date"
                      name="dueDate"
                      value={formData.dueDate}
                      onChange={handleChange}
                    />

                  </div>

                </div>


                {/* FORM ACTIONS */}

                <div className="task-form-actions">

                  <button
                    type="button"
                    className="cancel-btn"
                    onClick={resetForm}
                  >
                    Cancel
                  </button>


                  <button
                    type="submit"
                    className="primary-btn"
                  >

                    {editingTask ? (
                      <FaEdit />
                    ) : (
                      <FaPlus />
                    )}

                    {editingTask
                      ? "Update Task"
                      : "Create Task"}

                  </button>

                </div>

              </form>

            </div>

          )}


          {/* =================================
              TASK LIST
          ================================= */}

          <div className="tasks-panel">


            <div className="tasks-panel-header">

              <div>

                <h2>
                  All Tasks
                </h2>

                <p>
                  Manage your current tasks.
                </p>

              </div>


              <span>
                {tasks.length}{" "}
                {tasks.length === 1
                  ? "Task"
                  : "Tasks"}
              </span>

            </div>


            {/* EMPTY */}

            {tasks.length === 0 ? (

              <div className="empty-tasks">

                <div className="empty-task-icon">
                  <FaCheckCircle />
                </div>

                <h3>
                  No tasks yet
                </h3>

                <p>
                  Create your first task to get started.
                </p>

                <button
                  type="button"
                  className="primary-btn"
                  onClick={openAddForm}
                >

                  <FaPlus />

                  Create Task

                </button>

              </div>

            ) : (

              <div className="tasks-list">

                {tasks.map((task) => (

                  <div
                    className={`task-item ${
                      task.completed
                        ? "task-completed"
                        : ""
                    }`}
                    key={task.id}
                  >


                    {/* TASK LEFT */}

                    <div className="task-left">


                      {/* STATUS BUTTON */}

                      <button
                        type="button"
                        className={`task-status-btn ${
                          task.completed
                            ? "completed"
                            : ""
                        }`}
                        onClick={() =>
                          handleComplete(
                            task.id
                          )
                        }
                        title={
                          task.completed
                            ? "Mark as pending"
                            : "Mark as completed"
                        }
                      >

                        {task.completed ? (
                          <FaCheckCircle />
                        ) : (
                          <FaClock />
                        )}

                      </button>


                      {/* TASK INFORMATION */}

                      <div className="task-info">

                        <h3>
                          {task.title}
                        </h3>

                        <p>
                          {task.description ||
                            "No description"}
                        </p>


                        <div className="task-meta">


                          {/* PRIORITY */}

                          <span
                            className={`priority ${
                              (
                                task.priority ||
                                "Medium"
                              ).toLowerCase()
                            }`}
                          >

                            {task.priority ||
                              "Medium"}

                          </span>


                          {/* DATE */}

                          {task.dueDate && (

                            <span className="task-due-date">
                              Due:{" "}
                              {task.dueDate}
                            </span>

                          )}

                        </div>

                      </div>

                    </div>


                    {/* ACTIONS */}

                    <div className="task-actions">


                      {/* COMPLETE */}

                      <button
                        type="button"
                        className="complete-task-btn"
                        onClick={() =>
                          handleComplete(
                            task.id
                          )
                        }
                        title={
                          task.completed
                            ? "Undo"
                            : "Complete"
                        }
                      >
                        <FaCheck />
                      </button>


                      {/* EDIT */}

                      <button
                        type="button"
                        className="edit-task-btn"
                        onClick={() =>
                          handleEdit(task)
                        }
                        title="Edit"
                      >
                        <FaEdit />
                      </button>


                      {/* DELETE */}

                      <button
                        type="button"
                        className="delete-task-btn"
                        onClick={() =>
                          handleDelete(
                            task.id
                          )
                        }
                        title="Delete"
                      >
                        <FaTrash />
                      </button>

                    </div>

                  </div>

                ))}

              </div>

            )}

          </div>

        </div>

      </main>

    </div>

  );
}


export default Tasks;