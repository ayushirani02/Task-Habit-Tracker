import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  FaSearch,
  FaBell,
  FaCheckCircle,
  FaClock,
  FaFire,
  FaTimes,
  FaCog,
  FaSignOutAlt,
  FaCalendarAlt,
  FaBars,
} from "react-icons/fa";

import "../../styles/topbar.css";


function Topbar() {

  const navigate = useNavigate();


  /* =========================
     USER
  ========================= */

  const [user, setUser] = useState({
    name: "User",
    email: "",
  });


  /* =========================
     SEARCH
  ========================= */

  const [search, setSearch] =
    useState("");

  const [tasks, setTasks] =
    useState([]);

  const [habits, setHabits] =
    useState([]);

  const [events, setEvents] =
    useState([]);


  /* =========================
     DROPDOWNS
  ========================= */

  const [showNotifications, setShowNotifications] =
    useState(false);

  const [showProfile, setShowProfile] =
    useState(false);


  /* =========================
     LOAD USER
  ========================= */

  useEffect(() => {

    const loadUser = () => {

      const savedUser =
        localStorage.getItem(
          "taskflow-current-user"
        );

      if (!savedUser) {
        return;
      }

      try {

        const parsedUser =
          JSON.parse(savedUser);

        setUser({
          name:
            parsedUser.name ||
            "User",

          email:
            parsedUser.email ||
            "",
        });

      } catch (error) {

        console.error(
          "Failed to load user:",
          error
        );

      }

    };


    loadUser();

    window.addEventListener(
      "storage",
      loadUser
    );

    window.addEventListener(
      "focus",
      loadUser
    );


    return () => {

      window.removeEventListener(
        "storage",
        loadUser
      );

      window.removeEventListener(
        "focus",
        loadUser
      );

    };

  }, []);


  /* =========================
     LOAD SEARCH DATA
  ========================= */

  useEffect(() => {

    const loadData = () => {

      const savedTasks =
        localStorage.getItem(
          "taskflow-tasks"
        );

      const savedHabits =
        localStorage.getItem(
          "taskflow-habits"
        );

      const savedEvents =
        localStorage.getItem(
          "taskflow-events"
        );


      try {

        setTasks(
          savedTasks
            ? JSON.parse(savedTasks)
            : []
        );

      } catch {

        setTasks([]);

      }


      try {

        setHabits(
          savedHabits
            ? JSON.parse(savedHabits)
            : []
        );

      } catch {

        setHabits([]);

      }


      try {

        setEvents(
          savedEvents
            ? JSON.parse(savedEvents)
            : []
        );

      } catch {

        setEvents([]);

      }

    };


    loadData();


    window.addEventListener(
      "storage",
      loadData
    );

    window.addEventListener(
      "focus",
      loadData
    );


    return () => {

      window.removeEventListener(
        "storage",
        loadData
      );

      window.removeEventListener(
        "focus",
        loadData
      );

    };

  }, []);


  /* =========================
     SEARCH RESULTS
  ========================= */

  const searchResults = (() => {

    const query =
      search.trim().toLowerCase();


    if (!query) {
      return [];
    }


    /* TASKS */

    const taskResults =
      tasks
        .filter((task) => {

          return (
            task.title
              ?.toLowerCase()
              .includes(query) ||

            task.description
              ?.toLowerCase()
              .includes(query) ||

            task.priority
              ?.toLowerCase()
              .includes(query)
          );

        })
        .map((task) => ({

          id:
            `task-${task.id}`,

          type:
            "task",

          title:
            task.title ||
            "Untitled Task",

          subtitle:
            task.completed
              ? "Completed"
              : task.priority ||
                "Pending",

          icon:
            task.completed
              ? <FaCheckCircle />
              : <FaClock />,

        }));


    /* HABITS */

    const habitResults =
      habits
        .filter((habit) => {

          return (
            habit.name
              ?.toLowerCase()
              .includes(query) ||

            habit.icon
              ?.toLowerCase()
              .includes(query)
          );

        })
        .map((habit) => ({

          id:
            `habit-${habit.id}`,

          type:
            "habit",

          title:
            habit.name ||
            "Untitled Habit",

          subtitle:
            habit.completedToday
              ? "Completed today"
              : `${habit.streak || 0} day streak`,

          icon:
            <FaFire />,

        }));


    /* CALENDAR EVENTS */

    const eventResults =
      events
        .filter((event) => {

          return (
            event.title
              ?.toLowerCase()
              .includes(query) ||

            event.time
              ?.toLowerCase()
              .includes(query) ||

            event.type
              ?.toLowerCase()
              .includes(query)
          );

        })
        .map((event) => ({

          id:
            `event-${event.id}`,

          type:
            "event",

          title:
            event.title ||
            "Untitled Event",

          subtitle:
            event.time ||
            "All Day",

          icon:
            <FaCalendarAlt />,

        }));


    return [
      ...taskResults,
      ...habitResults,
      ...eventResults,
    ].slice(0, 8);

  })();


  /* =========================
     NOTIFICATIONS
  ========================= */

  const pendingTasks =
    tasks.filter(
      (task) =>
        !task.completed
    );


  const completedTasks =
    tasks.filter(
      (task) =>
        task.completed
    );


  const incompleteHabits =
    habits.filter(
      (habit) =>
        !habit.completedToday
    );


  const notifications = [];


  if (pendingTasks.length > 0) {

    notifications.push({

      id:
        "pending-tasks",

      icon:
        <FaClock />,

      title:
        `${pendingTasks.length} pending task${
          pendingTasks.length !== 1
            ? "s"
            : ""
        }`,

      text:
        "You still have tasks to complete.",

      type:
        "task",

    });

  }


  if (completedTasks.length > 0) {

    notifications.push({

      id:
        "completed-tasks",

      icon:
        <FaCheckCircle />,

      title:
        `${completedTasks.length} task${
          completedTasks.length !== 1
            ? "s"
            : ""
        } completed`,

      text:
        "Nice work! Keep up the progress.",

      type:
        "success",

    });

  }


  if (incompleteHabits.length > 0) {

    notifications.push({

      id:
        "habits",

      icon:
        <FaFire />,

      title:
        `${incompleteHabits.length} habit${
          incompleteHabits.length !== 1
            ? "s"
            : ""
        } remaining`,

      text:
        "Complete your habits for today.",

      type:
        "habit",

    });

  }


  if (notifications.length === 0) {

    notifications.push({

      id:
        "all-clear",

      icon:
        <FaCheckCircle />,

      title:
        "You're all caught up!",

      text:
        "No pending notifications.",

      type:
        "success",

    });

  }


  const notificationCount =
    pendingTasks.length +
    incompleteHabits.length;


  /* =========================
     USER INITIAL
  ========================= */

  const userInitial =
    user.name &&
    user.name.length > 0
      ? user.name
          .charAt(0)
          .toUpperCase()
      : "U";


  /* =========================
     OPEN SEARCH RESULT
  ========================= */

  const openSearchResult =
    (result) => {

      if (
        result.type ===
        "task"
      ) {

        navigate("/tasks");

      } else if (
        result.type ===
        "habit"
      ) {

        navigate("/habits");

      } else if (
        result.type ===
        "event"
      ) {

        navigate("/calendar");

      }


      setSearch("");

      setShowNotifications(
        false
      );

      setShowProfile(
        false
      );

    };


  /* =========================
     OPEN TASKS
  ========================= */

  const openTasks = () => {

    navigate("/tasks");

    setSearch("");

    setShowNotifications(
      false
    );

  };


  /* =========================
     OPEN HABITS
  ========================= */

  const openHabits = () => {

    navigate("/habits");

    setSearch("");

    setShowNotifications(
      false
    );

  };


  /* =========================
     OPEN SETTINGS
  ========================= */

  const openSettings = () => {

    navigate("/settings");

    setShowProfile(
      false
    );

  };


  /* =========================
     LOGOUT
  ========================= */

  const handleLogout = () => {

    localStorage.removeItem(
      "taskflow-authenticated"
    );

    localStorage.removeItem(
      "taskflow-current-user"
    );

    setShowProfile(
      false
    );

    navigate(
      "/login",
      {
        replace: true,
      }
    );

  };


  /* =========================
     MOBILE MENU
  ========================= */

  const openMobileMenu = () => {

    window.dispatchEvent(
      new Event(
        "taskflow-open-sidebar"
      )
    );

  };


  return (

    <header className="topbar">


      {/* =========================
          MOBILE LEFT
      ========================= */}

      <div className="topbar-mobile-left">

        {/* HAMBURGER */}

        <button
          type="button"
          className="mobile-menu-btn"
          onClick={
            openMobileMenu
          }
          aria-label="Open menu"
        >

          <FaBars />

        </button>


        {/* MOBILE LOGO */}

        <div className="topbar-mobile-logo">

          <div className="mobile-logo-icon">
            ✓
          </div>

          <span>
            TaskFlow
          </span>

        </div>

      </div>


      {/* =========================
          RIGHT SIDE
      ========================= */}

      <div className="topbar-right">


        {/* =========================
            SEARCH
        ========================= */}

        <div className="search-container">

          <div className="search-box">

            <FaSearch />

            <input
              type="text"
              placeholder="Search tasks, habits..."
              value={search}
              onChange={(e) =>
                setSearch(
                  e.target.value
                )
              }
            />

            {search && (

              <button
                type="button"
                className="search-clear-btn"
                onClick={() =>
                  setSearch("")
                }
                aria-label="Clear search"
              >

                <FaTimes />

              </button>

            )}

          </div>


          {/* SEARCH DROPDOWN */}

          {search.trim() !== "" && (

            <div className="search-dropdown">

              {searchResults.length > 0 ? (

                <>

                  <div className="search-dropdown-header">

                    <span>
                      Search Results
                    </span>

                    <small>
                      {searchResults.length}
                    </small>

                  </div>


                  <div className="search-results">

                    {searchResults.map(
                      (result) => (

                        <button
                          key={
                            result.id
                          }
                          type="button"
                          className="search-result"
                          onClick={() =>
                            openSearchResult(
                              result
                            )
                          }
                        >

                          <span
                            className={`search-result-icon ${result.type}`}
                          >
                            {result.icon}
                          </span>


                          <span className="search-result-content">

                            <strong>
                              {result.title}
                            </strong>

                            <small>

                              {result.type ===
                              "task"
                                ? "Task"
                                : result.type ===
                                  "habit"
                                ? "Habit"
                                : "Calendar Event"}

                              {" • "}

                              {result.subtitle}

                            </small>

                          </span>


                          <span className="search-result-arrow">
                            →
                          </span>

                        </button>

                      )
                    )}

                  </div>

                </>

              ) : (

                <div className="search-no-results">

                  <div className="search-no-results-icon">

                    <FaSearch />

                  </div>

                  <strong>
                    No results found
                  </strong>

                  <p>
                    Try another task, habit, or event.
                  </p>

                </div>

              )}

            </div>

          )}

        </div>


        {/* =========================
            NOTIFICATIONS
        ========================= */}

        <div className="topbar-dropdown-wrapper">

          <button
            className="notification-btn"
            type="button"
            onClick={() => {

              setShowNotifications(
                !showNotifications
              );

              setShowProfile(
                false
              );

            }}
          >

            <FaBell />

            {notificationCount > 0 && (

              <span className="notification-dot" />

            )}

          </button>


          {showNotifications && (

            <div className="notification-dropdown">

              <div className="dropdown-header">

                <strong>
                  Notifications
                </strong>

                <button
                  type="button"
                  onClick={() =>
                    setShowNotifications(
                      false
                    )
                  }
                  aria-label="Close notifications"
                >

                  <FaTimes />

                </button>

              </div>


              <div className="notification-list">

                {notifications.map(
                  (notification) => (

                    <button
                      key={
                        notification.id
                      }
                      type="button"
                      className="notification-item"
                      onClick={
                        notification.type ===
                        "habit"
                          ? openHabits
                          : openTasks
                      }
                    >

                      <span
                        className={`notification-icon ${notification.type}`}
                      >

                        {notification.icon}

                      </span>


                      <span className="notification-content">

                        <strong>
                          {notification.title}
                        </strong>

                        <small>
                          {notification.text}
                        </small>

                      </span>

                    </button>

                  )
                )}

              </div>

            </div>

          )}

        </div>


        {/* =========================
            PROFILE
        ========================= */}

        <div className="topbar-dropdown-wrapper">

          <button
            className="profile-btn"
            type="button"
            onClick={() => {

              setShowProfile(
                !showProfile
              );

              setShowNotifications(
                false
              );

            }}
            aria-label="Open profile menu"
          >

            <div className="profile-avatar">

              {userInitial}

            </div>

          </button>


          {showProfile && (

            <div className="profile-dropdown">


              {/* USER INFO */}

              <div className="profile-user-info">

                <div className="profile-large-avatar">

                  {userInitial}

                </div>


                <div className="profile-user-details">

                  <strong>
                    {user.name}
                  </strong>

                  <small>
                    {user.email}
                  </small>

                </div>

              </div>


              <div className="dropdown-divider" />


              {/* SETTINGS */}

              <button
                type="button"
                className="profile-menu-item"
                onClick={
                  openSettings
                }
              >

                <FaCog />

                <span>
                  Settings
                </span>

              </button>


              {/* SIGN OUT */}

              <button
                type="button"
                className="profile-menu-item logout"
                onClick={
                  handleLogout
                }
              >

                <FaSignOutAlt />

                <span>
                  Sign Out
                </span>

              </button>

            </div>

          )}

        </div>

      </div>

    </header>

  );
}


export default Topbar;