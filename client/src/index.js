import React from "react";
import ReactDOM from "react-dom/client";

import "./styles/auth.css";
import "./styles/sidebar.css";
import "./styles/dashboard.css";
import "./styles/settings.css";

import "./index.css";

import App from "./App";

/* =========================
   LOAD SAVED THEME
========================= */

const savedTheme =
  localStorage.getItem("taskflow-theme") || "dark";

document.body.classList.add(
  savedTheme === "light"
    ? "light-theme"
    : "dark-theme"
);

/* =========================
   RENDER APP
========================= */

const root = ReactDOM.createRoot(
  document.getElementById("root")
);

root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);