import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import Sidebar from "../components/layout/Sidebar";
import Topbar from "../components/layout/Topbar";

import {
  FaUser,
  FaBell,
  FaLock,
  FaPalette,
  FaSave,
  FaSignOutAlt,
} from "react-icons/fa";

import "../styles/settings.css";


function Settings() {
  const navigate = useNavigate();

  /* =========================================
     PROFILE
  ========================================= */

  const [profile, setProfile] = useState(() => {
    const savedUser = localStorage.getItem(
      "taskflow-current-user"
    );

    if (savedUser) {
      try {
        const user = JSON.parse(savedUser);

        return {
          name: user.name || "User",
          email:
            user.email ||
            "user@example.com",
        };
      } catch (error) {
        console.error(
          "Failed to load profile:",
          error
        );
      }
    }

    return {
      name: "User",
      email: "user@example.com",
    };
  });


  /* =========================================
     NOTIFICATIONS
  ========================================= */

  const [notifications, setNotifications] =
    useState(() => {
      const saved = localStorage.getItem(
        "taskflow-notifications"
      );

      if (saved) {
        try {
          return JSON.parse(saved);
        } catch (error) {
          console.error(
            "Failed to load notification settings:",
            error
          );
        }
      }

      return {
        taskReminders: true,
        habitReminders: true,
        weeklySummary: false,
      };
    });


  /* =========================================
     APPEARANCE
  ========================================= */

  const [appearance, setAppearance] =
    useState(() => {
      return (
        localStorage.getItem(
          "taskflow-theme"
        ) || "dark"
      );
    });


  const [saved, setSaved] =
    useState(false);


  /* =========================================
     APPLY THEME
  ========================================= */

  useEffect(() => {
    const body = document.body;

    body.classList.remove(
      "light-theme",
      "dark-theme"
    );

    body.classList.add(
      appearance === "light"
        ? "light-theme"
        : "dark-theme"
    );

    localStorage.setItem(
      "taskflow-theme",
      appearance
    );

    window.dispatchEvent(
      new Event(
        "taskflow-theme-updated"
      )
    );
  }, [appearance]);


  /* =========================================
     PROFILE CHANGE
  ========================================= */

  const handleProfileChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]:
        e.target.value,
    });

    setSaved(false);
  };


  /* =========================================
     NOTIFICATION CHANGE
  ========================================= */

  const handleNotificationChange = (
    name
  ) => {
    setNotifications({
      ...notifications,
      [name]:
        !notifications[name],
    });

    setSaved(false);
  };


  /* =========================================
     APPEARANCE CHANGE
  ========================================= */

  const handleAppearanceChange = (
    theme
  ) => {
    setAppearance(theme);
    setSaved(false);
  };


  /* =========================================
     SAVE SETTINGS
  ========================================= */

  const handleSave = () => {
    const updatedUser = {
      name:
        profile.name.trim() ||
        "User",

      email:
        profile.email.trim() ||
        "user@example.com",
    };


    /* SAVE CURRENT USER */

    localStorage.setItem(
      "taskflow-current-user",
      JSON.stringify(updatedUser)
    );


    /* KEEP ACCOUNT DATA SYNCHRONIZED */

    const savedAccount =
      localStorage.getItem(
        "taskflow-user"
      );

    if (savedAccount) {
      try {
        const account =
          JSON.parse(savedAccount);

        localStorage.setItem(
          "taskflow-user",
          JSON.stringify({
            ...account,
            name: updatedUser.name,
            email: updatedUser.email,
          })
        );
      } catch (error) {
        console.error(
          "Failed to synchronize account:",
          error
        );
      }
    }


    /* SAVE NOTIFICATIONS */

    localStorage.setItem(
      "taskflow-notifications",
      JSON.stringify(
        notifications
      )
    );


    /* SAVE THEME */

    localStorage.setItem(
      "taskflow-theme",
      appearance
    );


    /* NOTIFY OTHER COMPONENTS */

    window.dispatchEvent(
      new Event(
        "taskflow-user-updated"
      )
    );

    window.dispatchEvent(
      new Event(
        "taskflow-notifications-updated"
      )
    );

    window.dispatchEvent(
      new Event(
        "taskflow-theme-updated"
      )
    );


    /* SHOW SUCCESS */

    setSaved(true);

    setTimeout(() => {
      setSaved(false);
    }, 3000);
  };


  /* =========================================
     LOGOUT
  ========================================= */

  const handleLogout = () => {
    localStorage.removeItem(
      "taskflow-authenticated"
    );

    localStorage.removeItem(
      "taskflow-current-user"
    );

    navigate("/login", {
      replace: true,
    });
  };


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


        <div className="settings-page">


          {/* =================================
              HEADER
          ================================= */}

          <div className="settings-header">

            <div>

              <p className="welcome-label">
                PREFERENCES
              </p>

              <h1>
                Settings
              </h1>

              <p>
                Manage your account and
                application preferences.
              </p>

            </div>

          </div>


          {/* =================================
              PROFILE
          ================================= */}

          <section className="settings-card">

            <div className="settings-card-header">

              <div className="settings-section-icon green">
                <FaUser />
              </div>

              <div>

                <h2>
                  Profile
                </h2>

                <p>
                  Manage your personal
                  information.
                </p>

              </div>

            </div>


            <div className="settings-form-grid">

              <div className="settings-field">

                <label>
                  Full Name
                </label>

                <input
                  type="text"
                  name="name"
                  value={profile.name}
                  onChange={
                    handleProfileChange
                  }
                  placeholder="Enter your name"
                />

              </div>


              <div className="settings-field">

                <label>
                  Email Address
                </label>

                <input
                  type="email"
                  name="email"
                  value={profile.email}
                  onChange={
                    handleProfileChange
                  }
                  placeholder="Enter your email"
                />

              </div>

            </div>

          </section>


          {/* =================================
              NOTIFICATIONS
          ================================= */}

          <section className="settings-card">

            <div className="settings-card-header">

              <div className="settings-section-icon orange">
                <FaBell />
              </div>

              <div>

                <h2>
                  Notifications
                </h2>

                <p>
                  Choose which notifications
                  you want to receive.
                </p>

              </div>

            </div>


            <div className="settings-options">


              {/* TASK REMINDERS */}

              <div className="settings-option">

                <div className="settings-option-info">

                  <h3>
                    Task Reminders
                  </h3>

                  <p>
                    Get reminders about
                    upcoming tasks.
                  </p>

                </div>


                <button
                  type="button"
                  className={`toggle ${
                    notifications.taskReminders
                      ? "active"
                      : ""
                  }`}
                  onClick={() =>
                    handleNotificationChange(
                      "taskReminders"
                    )
                  }
                  aria-label="Toggle task reminders"
                  aria-pressed={
                    notifications.taskReminders
                  }
                >

                  <span />

                </button>

              </div>


              {/* HABIT REMINDERS */}

              <div className="settings-option">

                <div className="settings-option-info">

                  <h3>
                    Habit Reminders
                  </h3>

                  <p>
                    Get reminders to complete
                    your daily habits.
                  </p>

                </div>


                <button
                  type="button"
                  className={`toggle ${
                    notifications.habitReminders
                      ? "active"
                      : ""
                  }`}
                  onClick={() =>
                    handleNotificationChange(
                      "habitReminders"
                    )
                  }
                  aria-label="Toggle habit reminders"
                  aria-pressed={
                    notifications.habitReminders
                  }
                >

                  <span />

                </button>

              </div>


              {/* WEEKLY SUMMARY */}

              <div className="settings-option">

                <div className="settings-option-info">

                  <h3>
                    Weekly Summary
                  </h3>

                  <p>
                    Receive a weekly
                    productivity summary.
                  </p>

                </div>


                <button
                  type="button"
                  className={`toggle ${
                    notifications.weeklySummary
                      ? "active"
                      : ""
                  }`}
                  onClick={() =>
                    handleNotificationChange(
                      "weeklySummary"
                    )
                  }
                  aria-label="Toggle weekly summary"
                  aria-pressed={
                    notifications.weeklySummary
                  }
                >

                  <span />

                </button>

              </div>

            </div>

          </section>


          {/* =================================
              APPEARANCE
          ================================= */}

          <section className="settings-card">

            <div className="settings-card-header">

              <div className="settings-section-icon purple">
                <FaPalette />
              </div>

              <div>

                <h2>
                  Appearance
                </h2>

                <p>
                  Customize how TaskFlow
                  looks.
                </p>

              </div>

            </div>


            <div className="appearance-options">


              {/* DARK */}

              <button
                type="button"
                className={`appearance-option ${
                  appearance === "dark"
                    ? "selected"
                    : ""
                }`}
                onClick={() =>
                  handleAppearanceChange(
                    "dark"
                  )
                }
                aria-pressed={
                  appearance === "dark"
                }
              >

                <div className="appearance-preview dark-preview">

                  <div />
                  <div />
                  <div />

                </div>

                <span>
                  Dark
                </span>

              </button>


              {/* LIGHT */}

              <button
                type="button"
                className={`appearance-option ${
                  appearance === "light"
                    ? "selected"
                    : ""
                }`}
                onClick={() =>
                  handleAppearanceChange(
                    "light"
                  )
                }
                aria-pressed={
                  appearance === "light"
                }
              >

                <div className="appearance-preview light-preview">

                  <div />
                  <div />
                  <div />

                </div>

                <span>
                  Light
                </span>

              </button>

            </div>

          </section>


          {/* =================================
              SECURITY
          ================================= */}

          <section className="settings-card">

            <div className="settings-card-header">

              <div className="settings-section-icon blue">
                <FaLock />
              </div>

              <div>

                <h2>
                  Security
                </h2>

                <p>
                  Manage your account
                  security.
                </p>

              </div>

            </div>


            <button
              type="button"
              className="secondary-settings-btn"
              onClick={() =>
                alert(
                  "Password change will be connected to the backend later."
                )
              }
            >

              Change Password

            </button>

          </section>


          {/* =================================
              SAVE
          ================================= */}

          <div className="settings-actions">

            {saved && (
              <span className="saved-message">
                Settings saved successfully!
              </span>
            )}


            <button
              type="button"
              className="primary-btn save-settings-btn"
              onClick={handleSave}
            >

              <FaSave />

              Save Changes

            </button>

          </div>


          {/* =================================
              LOGOUT
          ================================= */}

          <section className="logout-card">

            <div>

              <h3>
                Sign Out
              </h3>

              <p>
                Sign out of your TaskFlow
                account on this device.
              </p>

            </div>


            <button
              type="button"
              className="logout-btn"
              onClick={handleLogout}
            >

              <FaSignOutAlt />

              Sign Out

            </button>

          </section>

        </div>

      </main>

    </div>
  );
}


export default Settings;