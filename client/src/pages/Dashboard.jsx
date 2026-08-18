import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  FaTasks,
  FaFire,
  FaChartPie,
  FaFolder,
  FaArrowUp,
  FaCalendarAlt,
  FaPlus,
} from "react-icons/fa";

import Sidebar from "../components/layout/Sidebar";
import Topbar from "../components/layout/Topbar";

import "../styles/dashboard.css";


function Dashboard() {
  const navigate = useNavigate();

  /* =========================================
     USER
  ========================================= */

  const [user, setUser] = useState({
    name: "User",
    email: "",
  });

  /* =========================================
     DATA
  ========================================= */

  const [tasks, setTasks] = useState([]);
  const [habits, setHabits] = useState([]);
  const [events, setEvents] = useState([]);

  /* =========================================
     LOAD DATA
  ========================================= */

  const loadData = () => {
    /* USER */

    const savedUser = localStorage.getItem(
      "taskflow-current-user"
    );

    if (savedUser) {
      try {
        const parsedUser = JSON.parse(savedUser);

        setUser({
          name: parsedUser.name || "User",
          email: parsedUser.email || "",
        });
      } catch (error) {
        console.error("Failed to load user:", error);
      }
    }

    /* TASKS */

    const savedTasks = localStorage.getItem(
      "taskflow-tasks"
    );

    if (savedTasks) {
      try {
        const parsedTasks = JSON.parse(savedTasks);

        setTasks(
          Array.isArray(parsedTasks)
            ? parsedTasks
            : []
        );
      } catch (error) {
        console.error("Failed to load tasks:", error);
        setTasks([]);
      }
    } else {
      setTasks([]);
    }

    /* HABITS */

    const savedHabits = localStorage.getItem(
      "taskflow-habits"
    );

    if (savedHabits) {
      try {
        const parsedHabits = JSON.parse(savedHabits);

        setHabits(
          Array.isArray(parsedHabits)
            ? parsedHabits
            : []
        );
      } catch (error) {
        console.error("Failed to load habits:", error);
        setHabits([]);
      }
    } else {
      setHabits([]);
    }

    /* EVENTS */

    const savedEvents = localStorage.getItem(
      "taskflow-events"
    );

    if (savedEvents) {
      try {
        const parsedEvents = JSON.parse(savedEvents);

        setEvents(
          Array.isArray(parsedEvents)
            ? parsedEvents
            : []
        );
      } catch (error) {
        console.error("Failed to load events:", error);
        setEvents([]);
      }
    } else {
      setEvents([]);
    }
  };


  /* =========================================
     INITIAL LOAD
  ========================================= */

  useEffect(() => {
    loadData();

    window.addEventListener(
      "storage",
      loadData
    );

    window.addEventListener(
      "taskflow-data-updated",
      loadData
    );

    return () => {
      window.removeEventListener(
        "storage",
        loadData
      );

      window.removeEventListener(
        "taskflow-data-updated",
        loadData
      );
    };
  }, []);


  /* =========================================
     TASK CALCULATIONS
  ========================================= */

  const completedTasks = tasks.filter(
    (task) => task.completed === true
  );

  const completionRate =
    tasks.length > 0
      ? Math.round(
          (completedTasks.length /
            tasks.length) *
            100
        )
      : 0;


  /* =========================================
     HABIT CALCULATIONS
  ========================================= */

  const completedHabits = habits.filter(
    (habit) =>
      habit.completedToday === true ||
      habit.completed === true
  );

  const habitProgress =
    habits.length > 0
      ? Math.round(
          (completedHabits.length /
            habits.length) *
            100
        )
      : 0;

  const currentStreak =
    habits.length > 0
      ? Math.max(
          ...habits.map(
            (habit) =>
              Number(habit.streak || 0)
          )
        )
      : 0;


  /* =========================================
     DATE
  ========================================= */

  const today = new Date();

  const formattedDate =
    today.toLocaleDateString(
      "en-US",
      {
        weekday: "long",
        month: "long",
        day: "numeric",
      }
    );


  /* =========================================
     GREETING
  ========================================= */

  const hour = today.getHours();

  let greeting = "Good Evening";

  if (hour < 12) {
    greeting = "Good Morning";
  } else if (hour < 17) {
    greeting = "Good Afternoon";
  }


  /* =========================================
     USER NAME
  ========================================= */

  const userName = user.name || "User";


  /* =========================================
     TOGGLE TASK
  ========================================= */

  const toggleTask = (taskId) => {
    const updatedTasks = tasks.map((task) => {
      if (
        String(task.id) ===
        String(taskId)
      ) {
        return {
          ...task,
          completed: !task.completed,
        };
      }

      return task;
    });

    setTasks(updatedTasks);

    localStorage.setItem(
      "taskflow-tasks",
      JSON.stringify(updatedTasks)
    );

    window.dispatchEvent(
      new Event("taskflow-data-updated")
    );
  };


  /* =========================================
     TODAY'S TASKS
  ========================================= */

  const todayTasks = tasks.slice(0, 5);


  /* =========================================
     TODAY'S EVENTS
  ========================================= */

  const todayEvents = events.slice(0, 5);


  /* =========================================
     PRODUCTIVITY
  ========================================= */

  const productivity =
    tasks.length === 0 &&
    habits.length === 0
      ? 0
      : Math.round(
          (completionRate +
            habitProgress) /
            2
        );


  /* =========================================
     RETURN
  ========================================= */

  return (
    <div className="dashboard-layout">

      {/* SIDEBAR */}

      <Sidebar />


      {/* MAIN CONTENT */}

      <main className="dashboard-content">

        {/* TOPBAR */}

        <Topbar />


        {/* =====================================
            WELCOME
        ===================================== */}

        <section className="dashboard-welcome">

          <p className="welcome-label">
            OVERVIEW
          </p>

          <h1>
            {greeting},{" "}
            {userName}{" "}
            <span>👋</span>
          </h1>

          <p className="welcome-text">
            Here's what's happening with your
            productivity today.
          </p>

          <p className="welcome-date">
            {formattedDate}
          </p>

        </section>


        {/* =====================================
            STATISTICS
        ===================================== */}

        <section className="stats-grid">

          {/* TASKS COMPLETED */}

          <div className="stat-card">

            <div className="stat-card-top">

              <div className="stat-icon green">
                <FaTasks />
              </div>

              <div className="stat-increase">
                <FaArrowUp />
                {completionRate}%
              </div>

            </div>

            <div className="stat-value">
              {completedTasks.length}
            </div>

            <div className="stat-title">
              Tasks Completed
            </div>

          </div>


          {/* CURRENT STREAK */}

          <div className="stat-card">

            <div className="stat-card-top">

              <div className="stat-icon orange">
                <FaFire />
              </div>

              <div className="stat-increase">
                <FaArrowUp />
                {currentStreak}
              </div>

            </div>

            <div className="stat-value">
              {currentStreak} Days
            </div>

            <div className="stat-title">
              Current Streak
            </div>

          </div>


          {/* FOCUS SCORE */}

          <div className="stat-card">

            <div className="stat-card-top">

              <div className="stat-icon blue">
                <FaChartPie />
              </div>

              <div className="stat-increase">
                <FaArrowUp />
                {completedTasks.length}/
                {tasks.length}
              </div>

            </div>

            <div className="stat-value">
              {completionRate}%
            </div>

            <div className="stat-title">
              Focus Score
            </div>

          </div>


          {/* PRODUCTIVITY */}

          <div className="stat-card">

            <div className="stat-card-top">

              <div className="stat-icon purple">
                <FaFolder />
              </div>

              <div className="stat-increase">
                <FaArrowUp />
                {completedTasks.length}
              </div>

            </div>

            <div className="stat-value">
              {productivity}%
            </div>

            <div className="stat-title">
              Productivity
            </div>

          </div>

        </section>


        {/* =====================================
            DASHBOARD GRID
        ===================================== */}

        <section className="dashboard-grid">


          {/* ===================================
              TODAY'S TASKS
          =================================== */}

          <div className="dashboard-panel">

            <div className="panel-header">

              <div>

                <h2>
                  Today's Tasks
                </h2>

                <p>
                  Stay on top of your priorities.
                </p>

              </div>

              <button
                type="button"
                className="view-all-btn"
                onClick={() =>
                  navigate("/tasks")
                }
              >
                View All
              </button>

            </div>


            {/* NO TASKS */}

            {todayTasks.length === 0 ? (

              <div className="empty-task-state">

                <div className="empty-task-icon">
                  <FaTasks />
                </div>

                <h3>
                  No tasks yet
                </h3>

                <p>
                  Add your first task and
                  start being productive.
                </p>

                <button
                  type="button"
                  className="primary-btn"
                  onClick={() =>
                    navigate("/tasks")
                  }
                >
                  <FaPlus />
                  Add Task
                </button>

              </div>

            ) : (

              /* TASK LIST */

              <div className="dashboard-task-list">

                {todayTasks.map(
                  (task, index) => {

                    const taskId =
                      task.id ??
                      index;

                    const priority =
                      (
                        task.priority ||
                        "Medium"
                      ).toLowerCase();

                    return (
                      <div
                        key={taskId}
                        className={`dashboard-task-item ${
                          task.completed
                            ? "dashboard-task-completed"
                            : ""
                        }`}
                      >

                        {/* CHECKBOX */}

                        <button
                          type="button"
                          className={`dashboard-task-checkbox ${
                            task.completed
                              ? "completed"
                              : ""
                          }`}
                          onClick={() =>
                            toggleTask(
                              taskId
                            )
                          }
                          aria-label={
                            task.completed
                              ? "Mark task incomplete"
                              : "Mark task complete"
                          }
                        >
                          {task.completed &&
                            "✓"}
                        </button>


                        {/* TASK INFO */}

                        <div className="dashboard-task-info">

                          <h3 className="dashboard-task-title">
                            {task.title ||
                              "Untitled Task"}
                          </h3>


                          <div className="dashboard-task-meta">

                            {task.completed ? (

                              <span className="dashboard-task-status">
                                Completed
                              </span>

                            ) : (

                              <span className="dashboard-task-status pending">
                                Pending
                              </span>

                            )}


                            <span
                              className={`dashboard-task-priority ${priority}`}
                            >
                              {task.priority ||
                                "Medium"}
                            </span>


                            {task.dueDate && (

                              <span className="dashboard-task-date">

                                <FaCalendarAlt />

                                {task.dueDate}

                              </span>

                            )}

                          </div>

                        </div>

                      </div>
                    );
                  }
                )}

              </div>

            )}

          </div>


          {/* ===================================
              TODAY'S SCHEDULE
          =================================== */}

          <div className="dashboard-panel">

            <div className="panel-header">

              <div>

                <h2>
                  Today's Schedule
                </h2>

                <p>
                  Your calendar events for today.
                </p>

              </div>

              <button
                type="button"
                className="view-all-btn"
                onClick={() =>
                  navigate("/calendar")
                }
              >
                Calendar
              </button>

            </div>


            {todayEvents.length === 0 ? (

              <div className="empty-schedule-state">

                <div className="empty-schedule-icon">
                  <FaCalendarAlt />
                </div>

                <h3>
                  No events today
                </h3>

                <p>
                  Your schedule is clear.
                </p>

                <button
                  type="button"
                  className="primary-btn"
                  onClick={() =>
                    navigate("/calendar")
                  }
                >
                  <FaPlus />
                  Add Event
                </button>

              </div>

            ) : (

              <div className="dashboard-event-list">

                {todayEvents.map(
                  (event, index) => (

                    <div
                      className="dashboard-event-item"
                      key={
                        event.id ??
                        index
                      }
                    >

                      <div className="dashboard-event-icon">
                        <FaCalendarAlt />
                      </div>

                      <div>

                        <h3>
                          {event.title ||
                            "Untitled Event"}
                        </h3>

                        <p>
                          {event.time ||
                            "All Day"}
                        </p>

                      </div>

                    </div>

                  )
                )}

              </div>

            )}

          </div>

        </section>


        {/* =====================================
            PRODUCTIVITY OVERVIEW
        ===================================== */}

        <section className="productivity-panel">

          <div className="panel-header">

            <div>

              <h2>
                Productivity Overview
              </h2>

              <p>
                Your current tasks and habit progress.
              </p>

            </div>

          </div>


          <div className="productivity-items">


            {/* TASK PROGRESS */}

            <div className="productivity-item">

              <span className="productivity-dot green-dot" />

              <div>

                <strong>
                  {completedTasks.length} tasks completed
                </strong>

                <p>
                  {completionRate}%
                  completion rate
                </p>

              </div>

            </div>


            {/* HABIT PROGRESS */}

            <div className="productivity-item">

              <span className="productivity-dot orange-dot" />

              <div>

                <strong>
                  {completedHabits.length} habits completed today
                </strong>

                <p>
                  {habitProgress}%
                  habit progress
                </p>

              </div>

            </div>


            {/* STREAK */}

            <div className="productivity-item">

              <span className="productivity-dot blue-dot" />

              <div>

                <strong>
                  {currentStreak} day streak
                </strong>

                <p>
                  Best current habit streak
                </p>

              </div>

            </div>

          </div>

        </section>

      </main>

    </div>
  );
}


export default Dashboard;