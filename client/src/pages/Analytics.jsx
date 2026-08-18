import { useEffect, useState } from "react";

import Sidebar from "../components/layout/Sidebar";
import Topbar from "../components/layout/Topbar";

import {
  FaTasks,
  FaFire,
  FaBullseye,
  FaChartLine,
  FaCheckCircle,
} from "react-icons/fa";

import "../styles/analytics.css";


function Analytics() {

  /* =========================================
     TASKS
  ========================================= */

  const [tasks, setTasks] = useState([]);

  const loadTasks = () => {

    const savedTasks =
      localStorage.getItem(
        "taskflow-tasks"
      );

    if (!savedTasks) {
      setTasks([]);
      return;
    }

    try {

      const parsedTasks =
        JSON.parse(savedTasks);

      setTasks(
        Array.isArray(parsedTasks)
          ? parsedTasks
          : []
      );

    } catch (error) {

      console.error(
        "Failed to load tasks:",
        error
      );

      setTasks([]);

    }

  };


  useEffect(() => {

    loadTasks();

    window.addEventListener(
      "taskflow-tasks-updated",
      loadTasks
    );

    return () => {

      window.removeEventListener(
        "taskflow-tasks-updated",
        loadTasks
      );

    };

  }, []);


  /* =========================================
     HABITS
  ========================================= */

  const [habits, setHabits] = useState([]);

  const loadHabits = () => {

    const savedHabits =
      localStorage.getItem(
        "taskflow-habits"
      );

    if (!savedHabits) {
      setHabits([]);
      return;
    }

    try {

      const parsedHabits =
        JSON.parse(savedHabits);

      setHabits(
        Array.isArray(parsedHabits)
          ? parsedHabits
          : []
      );

    } catch (error) {

      console.error(
        "Failed to load habits:",
        error
      );

      setHabits([]);

    }

  };


  useEffect(() => {

    loadHabits();

    window.addEventListener(
      "taskflow-habits-updated",
      loadHabits
    );

    return () => {

      window.removeEventListener(
        "taskflow-habits-updated",
        loadHabits
      );

    };

  }, []);


  /* =========================================
     TASK STATISTICS
  ========================================= */

  const totalTasks =
    tasks.length;

  const completedTasks =
    tasks.filter(
      (task) => task.completed
    ).length;

  const pendingTasks =
    tasks.filter(
      (task) => !task.completed
    ).length;


  const completionPercentage =
    totalTasks === 0
      ? 0
      : Math.round(
          (completedTasks /
            totalTasks) *
            100
        );


  /* =========================================
     HABIT STATISTICS
  ========================================= */

  const completedHabits =
    habits.filter(
      (habit) =>
        habit.completedToday
    ).length;


  const habitPercentage =
    habits.length === 0
      ? 0
      : Math.round(
          (completedHabits /
            habits.length) *
            100
        );


  const currentStreak =
    habits.length > 0
      ? Math.max(
          ...habits.map(
            (habit) =>
              habit.streak || 0
          )
        )
      : 0;


  /* =========================================
     PRODUCTIVITY
  ========================================= */

  const focusScore =
    totalTasks === 0
      ? 0
      : completionPercentage;


  const productivity =
    totalTasks === 0
      ? habitPercentage
      : habits.length === 0
      ? completionPercentage
      : Math.round(
          (completionPercentage +
            habitPercentage) /
            2
        );


  /* =========================================
     WEEKLY PRODUCTIVITY
  ========================================= */

  const weeklyData = [
    {
      day: "Mon",
      value: productivity,
    },
    {
      day: "Tue",
      value: productivity,
    },
    {
      day: "Wed",
      value: productivity,
    },
    {
      day: "Thu",
      value: productivity,
    },
    {
      day: "Fri",
      value: productivity,
    },
    {
      day: "Sat",
      value: productivity,
    },
    {
      day: "Sun",
      value: productivity,
    },
  ];


  /* =========================================
     AVERAGE DAILY TASKS
  ========================================= */

  const averageDailyTasks =
    totalTasks === 0
      ? "0.0"
      : (
          totalTasks / 7
        ).toFixed(1);


  /* =========================================
     PENDING PERCENTAGE
  ========================================= */

  const pendingPercentage =
    totalTasks === 0
      ? 0
      : Math.round(
          (pendingTasks /
            totalTasks) *
            100
        );


  /* =========================================
     IN PROGRESS
  ========================================= */

  const inProgressPercentage = 0;


  /* =========================================
     RETURN
  ========================================= */

  return (

    <div className="dashboard-layout">

      {/* SIDEBAR */}

      <Sidebar />


      {/* MAIN CONTENT */}

      <main className="dashboard-content">

        <Topbar />


        <div className="analytics-page">


          {/* =================================
              HEADER
          ================================= */}

          <div className="analytics-header">

            <div>

              <p className="welcome-label">
                INSIGHTS
              </p>

              <h1>
                Analytics
              </h1>

              <p>
                Track your productivity and
                understand your progress.
              </p>

            </div>

          </div>


          {/* =================================
              STATISTICS
          ================================= */}

          <div className="analytics-stats">


            {/* TASKS */}

            <div className="analytics-stat-card">

              <div className="analytics-stat-icon green">
                <FaTasks />
              </div>

              <div>

                <span>
                  Tasks Completed
                </span>

                <h2>
                  {completedTasks}
                </h2>

                <small className="positive">
                  {completionPercentage}%
                  {" "}completion
                </small>

              </div>

            </div>


            {/* STREAK */}

            <div className="analytics-stat-card">

              <div className="analytics-stat-icon orange">
                <FaFire />
              </div>

              <div>

                <span>
                  Current Streak
                </span>

                <h2>
                  {currentStreak} Days
                </h2>

                <small className="positive">
                  Best current habit streak
                </small>

              </div>

            </div>


            {/* FOCUS */}

            <div className="analytics-stat-card">

              <div className="analytics-stat-icon blue">
                <FaBullseye />
              </div>

              <div>

                <span>
                  Focus Score
                </span>

                <h2>
                  {focusScore}%
                </h2>

                <small className="positive">
                  Based on completed tasks
                </small>

              </div>

            </div>


            {/* PRODUCTIVITY */}

            <div className="analytics-stat-card">

              <div className="analytics-stat-icon purple">
                <FaChartLine />
              </div>

              <div>

                <span>
                  Productivity
                </span>

                <h2>
                  {productivity}%
                </h2>

                <small className="positive">
                  Tasks + habits
                </small>

              </div>

            </div>

          </div>


          {/* =================================
              MAIN ANALYTICS
          ================================= */}

          <div className="analytics-grid">


            {/* =================================
                WEEKLY PRODUCTIVITY
            ================================= */}

            <div className="analytics-card weekly-card">

              <div className="analytics-card-header">

                <div>

                  <h2>
                    Weekly Productivity
                  </h2>

                  <p>
                    Your current productivity
                    level.
                  </p>

                </div>

                <span className="chart-label">
                  This Week
                </span>

              </div>


              <div className="chart">

                {weeklyData.map(
                  (item) => (

                    <div
                      className="chart-column"
                      key={item.day}
                    >

                      <div className="chart-value">
                        {item.value}%
                      </div>


                      <div className="chart-bar-container">

                        <div
                          className="chart-bar"
                          style={{
                            height:
                              `${Math.max(
                                item.value,
                                3
                              )}%`,
                          }}
                        />

                      </div>


                      <span className="chart-day">
                        {item.day}
                      </span>

                    </div>

                  )
                )}

              </div>

            </div>


            {/* =================================
                TASK BREAKDOWN
            ================================= */}

            <div className="analytics-card breakdown-card">

              <div className="analytics-card-header">

                <div>

                  <h2>
                    Task Breakdown
                  </h2>

                  <p>
                    Current task completion
                    status.
                  </p>

                </div>

              </div>


              {/* COMPLETED */}

              <div className="progress-section">

                <div className="progress-info">

                  <span>
                    Completed
                  </span>

                  <strong>
                    {completionPercentage}%
                  </strong>

                </div>


                <div className="progress-bar">

                  <div
                    className="progress-fill completed-fill"
                    style={{
                      width:
                        `${completionPercentage}%`,
                    }}
                  />

                </div>

              </div>


              {/* IN PROGRESS */}

              <div className="progress-section">

                <div className="progress-info">

                  <span>
                    In Progress
                  </span>

                  <strong>
                    {inProgressPercentage}%
                  </strong>

                </div>


                <div className="progress-bar">

                  <div
                    className="progress-fill progress-fill-blue"
                    style={{
                      width:
                        `${inProgressPercentage}%`,
                    }}
                  />

                </div>

              </div>


              {/* PENDING */}

              <div className="progress-section">

                <div className="progress-info">

                  <span>
                    Pending
                  </span>

                  <strong>
                    {pendingPercentage}%
                  </strong>

                </div>


                <div className="progress-bar">

                  <div
                    className="progress-fill progress-fill-orange"
                    style={{
                      width:
                        `${pendingPercentage}%`,
                    }}
                  />

                </div>

              </div>


              {/* SUMMARY */}

              <div className="completion-summary">

                <div className="summary-icon">
                  <FaCheckCircle />
                </div>

                <div>

                  <strong>
                    {completionPercentage >=
                    70
                      ? "Great progress!"
                      : "Keep going!"}
                  </strong>

                  <p>

                    {totalTasks === 0
                      ? "Add some tasks to start tracking your productivity."
                      : `You have completed ${completedTasks} of ${totalTasks} tasks.`}

                  </p>

                </div>

              </div>

            </div>

          </div>


          {/* =================================
              PRODUCTIVITY SUMMARY
          ================================= */}

          <div className="analytics-card summary-card">

            <div className="analytics-card-header">

              <div>

                <h2>
                  Productivity Summary
                </h2>

                <p>
                  A quick overview of your
                  current performance.
                </p>

              </div>

            </div>


            <div className="summary-grid">


              {/* TOTAL TASKS */}

              <div className="summary-item">

                <span>
                  Tasks this week
                </span>

                <strong>
                  {totalTasks}
                </strong>

              </div>


              {/* COMPLETED */}

              <div className="summary-item">

                <span>
                  Tasks completed
                </span>

                <strong>
                  {completedTasks}
                </strong>

              </div>


              {/* AVERAGE */}

              <div className="summary-item">

                <span>
                  Average daily tasks
                </span>

                <strong>
                  {averageDailyTasks}
                </strong>

              </div>


              {/* HABITS */}

              <div className="summary-item">

                <span>
                  Active habits
                </span>

                <strong>
                  {habits.length}
                </strong>

              </div>

            </div>

          </div>

        </div>

      </main>

    </div>

  );
}


export default Analytics;