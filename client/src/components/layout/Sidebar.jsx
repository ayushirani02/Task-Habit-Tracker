import { useEffect, useState } from "react";

import {
  FaTasks,
  FaHome,
  FaCalendarAlt,
  FaChartPie,
  FaFire,
  FaCog,
  FaTimes,
} from "react-icons/fa";

import { NavLink } from "react-router-dom";

import "../../styles/sidebar.css";

function Sidebar() {

  const [user, setUser] = useState({
    name: "User",
    email: "",
  });

  const [mobileOpen, setMobileOpen] =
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

      if (!savedUser) return;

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
     MOBILE MENU EVENTS
  ========================= */

  useEffect(() => {

    const openMenu = () => {
      setMobileOpen(true);
    };

    const closeMenu = () => {
      setMobileOpen(false);
    };

    window.addEventListener(
      "taskflow-open-sidebar",
      openMenu
    );

    window.addEventListener(
      "taskflow-close-sidebar",
      closeMenu
    );

    return () => {

      window.removeEventListener(
        "taskflow-open-sidebar",
        openMenu
      );

      window.removeEventListener(
        "taskflow-close-sidebar",
        closeMenu
      );

    };

  }, []);


  /* =========================
     DESKTOP CLOSE
  ========================= */

  useEffect(() => {

    const handleResize = () => {

      if (window.innerWidth > 768) {
        setMobileOpen(false);
      }

    };

    window.addEventListener(
      "resize",
      handleResize
    );

    return () => {

      window.removeEventListener(
        "resize",
        handleResize
      );

    };

  }, []);


  /* =========================
     ESCAPE CLOSE
  ========================= */

  useEffect(() => {

    const handleEscape = (e) => {

      if (e.key === "Escape") {
        setMobileOpen(false);
      }

    };

    document.addEventListener(
      "keydown",
      handleEscape
    );

    return () => {

      document.removeEventListener(
        "keydown",
        handleEscape
      );

    };

  }, []);


  /* =========================
     MENU ITEMS
  ========================= */

  const menuItems = [

    {
      name: "Dashboard",
      path: "/dashboard",
      icon: <FaHome />,
    },

    {
      name: "Tasks",
      path: "/tasks",
      icon: <FaTasks />,
    },

    {
      name: "Calendar",
      path: "/calendar",
      icon: <FaCalendarAlt />,
    },

    {
      name: "Analytics",
      path: "/analytics",
      icon: <FaChartPie />,
    },

    {
      name: "Habits",
      path: "/habits",
      icon: <FaFire />,
    },

    {
      name: "Settings",
      path: "/settings",
      icon: <FaCog />,
    },

  ];


  /* =========================
     USER INITIAL
  ========================= */

  const userInitial =
    user.name &&
    user.name.length > 0
      ? user.name.charAt(0).toUpperCase()
      : "U";


  /* =========================
     CLOSE SIDEBAR
  ========================= */

  const closeSidebar = () => {

    setMobileOpen(false);

  };


  return (
    <>

      {/* MOBILE OVERLAY */}

      <div
        className={`sidebar-overlay ${
          mobileOpen
            ? "mobile-open"
            : ""
        }`}
        onClick={closeSidebar}
      />


      {/* SIDEBAR */}

      <aside
        className={`sidebar ${
          mobileOpen
            ? "mobile-open"
            : ""
        }`}
      >

        {/* LOGO */}

        <div className="sidebar-logo">

          <div className="sidebar-logo-icon">

            <FaTasks />

          </div>

          <span>
            TaskFlow
          </span>


          {/* CLOSE BUTTON */}

          <button
            type="button"
            className="sidebar-close-btn"
            onClick={closeSidebar}
            aria-label="Close menu"
          >

            <FaTimes />

          </button>

        </div>


        {/* NAVIGATION */}

        <nav className="sidebar-nav">

          {menuItems.map((item) => (

            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `sidebar-link ${
                  isActive
                    ? "active"
                    : ""
                }`
              }
              onClick={closeSidebar}
            >

              <span className="sidebar-icon">
                {item.icon}
              </span>

              <span>
                {item.name}
              </span>

            </NavLink>

          ))}

        </nav>


        {/* USER */}

        <div className="sidebar-bottom">

          <div className="sidebar-user">

            <div className="user-avatar">
              {userInitial}
            </div>

            <div>

              <strong>
                {user.name}
              </strong>

              <span>
                Free Plan
              </span>

            </div>

          </div>

        </div>

      </aside>

    </>
  );
}

export default Sidebar;