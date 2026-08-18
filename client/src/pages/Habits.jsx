import { useEffect, useState } from "react";

import Sidebar from "../components/layout/Sidebar";
import Topbar from "../components/layout/Topbar";

import {
  FaFire,
  FaPlus,
  FaCheck,
  FaTrash,
  FaTrophy,
} from "react-icons/fa";

import "../styles/habits.css";


/* =========================================
   DATE HELPER
========================================= */

const getTodayKey = () => {
  const today = new Date();

  return `${today.getFullYear()}-${String(
    today.getMonth() + 1
  ).padStart(2, "0")}-${String(
    today.getDate()
  ).padStart(2, "0")}`;
};


/* =========================================
   HABITS
========================================= */

function Habits() {

  /* =========================================
     LOAD HABITS
  ========================================= */

  const [habits, setHabits] = useState(() => {

    const savedHabits =
      localStorage.getItem(
        "taskflow-habits"
      );

    if (savedHabits) {

      try {

        const parsedHabits =
          JSON.parse(savedHabits);

        if (Array.isArray(parsedHabits)) {
          return parsedHabits;
        }

      } catch (error) {

        console.error(
          "Failed to load habits:",
          error
        );

      }

    }

    return [
      {
        id: 1,
        name: "Morning Exercise",
        icon: "🏃",
        streak: 7,
        completedToday: true,
        progress: 80,
        lastCompletedDate:
          getTodayKey(),
      },

      {
        id: 2,
        name: "Read 20 Pages",
        icon: "📚",
        streak: 5,
        completedToday: false,
        progress: 65,
        lastCompletedDate: null,
      },

      {
        id: 3,
        name: "Drink 2L Water",
        icon: "💧",
        streak: 12,
        completedToday: true,
        progress: 90,
        lastCompletedDate:
          getTodayKey(),
      },
    ];

  });


  /* =========================================
     SAVE HABITS
  ========================================= */

  useEffect(() => {

    localStorage.setItem(
      "taskflow-habits",
      JSON.stringify(habits)
    );

    window.dispatchEvent(
      new Event(
        "taskflow-habits-updated"
      )
    );

    window.dispatchEvent(
      new Event(
        "taskflow-data-updated"
      )
    );

  }, [habits]);


  /* =========================================
     FORM
  ========================================= */

  const [showForm, setShowForm] =
    useState(false);

  const [newHabit, setNewHabit] =
    useState({
      name: "",
      icon: "⭐",
    });


  /* =========================================
     HANDLE INPUT
  ========================================= */

  const handleChange = (e) => {

    setNewHabit({
      ...newHabit,
      [e.target.name]:
        e.target.value,
    });

  };


  /* =========================================
     ADD HABIT
  ========================================= */

  const addHabit = (e) => {

    e.preventDefault();

    const name =
      newHabit.name.trim();

    if (!name) {
      return;
    }

    const habit = {

      id: Date.now(),

      name,

      icon:
        newHabit.icon.trim() ||
        "⭐",

      streak: 0,

      completedToday: false,

      progress: 0,

      lastCompletedDate: null,

    };

    setHabits(
      (currentHabits) => [
        ...currentHabits,
        habit,
      ]
    );

    setNewHabit({
      name: "",
      icon: "⭐",
    });

    setShowForm(false);

  };


  /* =========================================
     TOGGLE HABIT
  ========================================= */

  const toggleHabit = (id) => {

    const todayKey =
      getTodayKey();

    setHabits(
      (currentHabits) =>
        currentHabits.map(
          (habit) => {

            if (habit.id !== id) {
              return habit;
            }


            /* ===============================
               UNDO TODAY
            =============================== */

            if (habit.completedToday) {

              return {
                ...habit,

                completedToday:
                  false,

                streak:
                  Math.max(
                    (habit.streak || 0) - 1,
                    0
                  ),

                progress:
                  Math.max(
                    (habit.progress || 0) - 5,
                    0
                  ),

                lastCompletedDate:
                  null,
              };

            }


            /* ===============================
               COMPLETE TODAY
            =============================== */

            return {

              ...habit,

              completedToday:
                true,

              streak:
                (habit.streak || 0) + 1,

              progress:
                Math.min(
                  (habit.progress || 0) + 5,
                  100
                ),

              lastCompletedDate:
                todayKey,

            };

          }
        )
    );

  };


  /* =========================================
     DELETE HABIT
  ========================================= */

  const deleteHabit = (id) => {

    const confirmed =
      window.confirm(
        "Are you sure you want to delete this habit?"
      );

    if (!confirmed) {
      return;
    }

    setHabits(
      (currentHabits) =>
        currentHabits.filter(
          (habit) =>
            habit.id !== id
        )
    );

  };


  /* =========================================
     SUMMARY
  ========================================= */

  const completedCount =
    habits.filter(
      (habit) =>
        habit.completedToday
    ).length;


  const completionPercentage =
    habits.length === 0
      ? 0
      : Math.round(
          (completedCount /
            habits.length) *
            100
        );


  const bestStreak =
    habits.length > 0
      ? Math.max(
          ...habits.map(
            (habit) =>
              habit.streak || 0
          )
        )
      : 0;


  /* =========================================
     RETURN
  ========================================= */

  return (

    <div className="dashboard-layout">

      {/* =====================================
          SIDEBAR
      ===================================== */}

      <Sidebar />


      {/* =====================================
          MAIN CONTENT
      ===================================== */}

      <main className="dashboard-content">

        <Topbar />


        <div className="habits-page">


          {/* =================================
              HEADER
          ================================= */}

          <div className="habits-header">

            <div>

              <p className="welcome-label">
                DAILY ROUTINE
              </p>

              <h1>
                My Habits
              </h1>

              <p>
                Build consistency and become
                your best self.
              </p>

            </div>


            <button
              type="button"
              className="primary-btn habit-add-btn"
              onClick={() =>
                setShowForm(
                  !showForm
                )
              }
            >

              <FaPlus />

              <span>
                Add Habit
              </span>

            </button>

          </div>


          {/* =================================
              SUMMARY
          ================================= */}

          <div className="habit-summary">


            {/* TODAY'S PROGRESS */}

            <div className="habit-summary-card">

              <div className="habit-summary-icon green">
                <FaCheck />
              </div>

              <div>

                <span>
                  Today's Progress
                </span>

                <strong>
                  {completionPercentage}%
                </strong>

              </div>

            </div>


            {/* BEST STREAK */}

            <div className="habit-summary-card">

              <div className="habit-summary-icon orange">
                <FaFire />
              </div>

              <div>

                <span>
                  Best Streak
                </span>

                <strong>
                  {bestStreak} Days
                </strong>

              </div>

            </div>


            {/* ACTIVE HABITS */}

            <div className="habit-summary-card">

              <div className="habit-summary-icon purple">
                <FaTrophy />
              </div>

              <div>

                <span>
                  Active Habits
                </span>

                <strong>
                  {habits.length}
                </strong>

              </div>

            </div>

          </div>


          {/* =================================
              ADD HABIT FORM
          ================================= */}

          {showForm && (

            <div className="habit-form-card">

              <h2>
                Add New Habit
              </h2>

              <p>
                Create a habit you want to
                build consistently.
              </p>


              <form onSubmit={addHabit}>

                <div className="habit-form-grid">


                  {/* NAME */}

                  <div className="habit-field">

                    <label>
                      Habit Name
                    </label>

                    <input
                      type="text"
                      name="name"
                      placeholder="e.g. Meditate for 10 minutes"
                      value={newHabit.name}
                      onChange={handleChange}
                      required
                    />

                  </div>


                  {/* ICON */}

                  <div className="habit-field">

                    <label>
                      Icon
                    </label>

                    <input
                      type="text"
                      name="icon"
                      placeholder="⭐"
                      maxLength="2"
                      value={newHabit.icon}
                      onChange={handleChange}
                    />

                  </div>

                </div>


                {/* FORM ACTIONS */}

                <div className="habit-form-actions">

                  <button
                    type="button"
                    className="cancel-btn"
                    onClick={() =>
                      setShowForm(false)
                    }
                  >
                    Cancel
                  </button>


                  <button
                    type="submit"
                    className="primary-btn"
                  >

                    <FaPlus />

                    <span>
                      Create Habit
                    </span>

                  </button>

                </div>

              </form>

            </div>

          )}


          {/* =================================
              HABITS PANEL
          ================================= */}

          <div className="habits-panel">


            {/* PANEL HEADER */}

            <div className="habits-panel-header">

              <div>

                <h2>
                  Today's Habits
                </h2>

                <p>
                  {completedCount} of{" "}
                  {habits.length} completed
                  today.
                </p>

              </div>


              <div className="habit-progress-text">
                {completionPercentage}%
              </div>

            </div>


            {/* PROGRESS BAR */}

            <div className="habit-progress-bar">

              <div
                style={{
                  width:
                    `${completionPercentage}%`,
                }}
              />

            </div>


            {/* =================================
                EMPTY STATE
            ================================= */}

            {habits.length === 0 ? (

              <div className="empty-habits">

                <div className="empty-habit-icon">
                  🌱
                </div>

                <h3>
                  No habits yet
                </h3>

                <p>
                  Start building a better
                  routine today.
                </p>

                <button
                  type="button"
                  className="primary-btn"
                  onClick={() =>
                    setShowForm(true)
                  }
                >

                  <FaPlus />

                  <span>
                    Add Your First Habit
                  </span>

                </button>

              </div>

            ) : (

              /* =================================
                 HABIT LIST
              ================================= */

              <div className="habits-list">

                {habits.map(
                  (habit) => (

                    <div
                      key={habit.id}
                      className={`habit-card ${
                        habit.completedToday
                          ? "habit-completed"
                          : ""
                      }`}
                    >


                      {/* HABIT LEFT */}

                      <div className="habit-left">

                        <div className="habit-emoji">
                          {habit.icon}
                        </div>


                        <div className="habit-info">

                          <h3>
                            {habit.name}
                          </h3>


                          <div className="habit-meta">

                            <span>

                              <FaFire />

                              {habit.streak || 0}
                              {" "}
                              day streak

                            </span>


                            <span>

                              {habit.progress || 0}%
                              {" "}
                              consistency

                            </span>

                          </div>

                        </div>

                      </div>


                      {/* HABIT ACTIONS */}

                      <div className="habit-actions">

                        <button
                          type="button"
                          className={`habit-check ${
                            habit.completedToday
                              ? "checked"
                              : ""
                          }`}
                          onClick={() =>
                            toggleHabit(
                              habit.id
                            )
                          }
                          title={
                            habit.completedToday
                              ? "Undo"
                              : "Complete"
                          }
                          aria-label={
                            habit.completedToday
                              ? "Undo habit"
                              : "Complete habit"
                          }
                        >

                          <FaCheck />

                        </button>


                        <button
                          type="button"
                          className="habit-delete"
                          onClick={() =>
                            deleteHabit(
                              habit.id
                            )
                          }
                          title="Delete"
                          aria-label="Delete habit"
                        >

                          <FaTrash />

                        </button>

                      </div>

                    </div>

                  )
                )}

              </div>

            )}

          </div>

        </div>

      </main>

    </div>

  );
}


export default Habits;