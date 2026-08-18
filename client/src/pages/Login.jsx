import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  FaTasks,
  FaEye,
  FaEyeSlash,
} from "react-icons/fa";

function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] =
    useState(false);

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState("");

  /* =========================
     HANDLE INPUT
  ========================= */

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    setError("");
  };

  /* =========================
     LOGIN
  ========================= */

  const handleSubmit = (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    const email =
      formData.email.trim();

    const password =
      formData.password;

    /* =========================
       GET REGISTERED USER
    ========================= */

    const savedUser =
      localStorage.getItem(
        "taskflow-user"
      );

    if (!savedUser) {
      setError(
        "No account found. Please create an account first."
      );

      setLoading(false);
      return;
    }

    try {
      const user =
        JSON.parse(savedUser);

      /* =========================
         VALIDATE USER DATA
      ========================= */

      if (
        !user.email ||
        !user.password
      ) {
        setError(
          "Your account information is incomplete. Please register again."
        );

        setLoading(false);
        return;
      }

      /* =========================
         CHECK EMAIL + PASSWORD
      ========================= */

      const emailMatches =
        user.email.toLowerCase() ===
        email.toLowerCase();

      const passwordMatches =
        user.password === password;

      if (
        !emailMatches ||
        !passwordMatches
      ) {
        setError(
          "Invalid email or password."
        );

        setLoading(false);
        return;
      }

      /* =========================
         CREATE LOGIN SESSION
      ========================= */

      localStorage.setItem(
        "taskflow-authenticated",
        "true"
      );

      /* =========================
         SAVE CURRENT USER
      ========================= */

      const currentUser = {
        name:
          user.name || "User",
        email:
          user.email,
      };

      localStorage.setItem(
        "taskflow-current-user",
        JSON.stringify(
          currentUser
        )
      );

      /* =========================
         SYNC USER DATA
      ========================= */

      window.dispatchEvent(
        new Event(
          "taskflow-user-updated"
        )
      );

      /* =========================
         GO TO DASHBOARD
      ========================= */

      navigate("/dashboard", {
        replace: true,
      });

    } catch (error) {
      console.error(
        "Login error:",
        error
      );

      setError(
        "Something went wrong. Please try again."
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">

      <div className="auth-card">

        {/* =========================
            LOGO
        ========================= */}

        <div className="auth-logo">

          <div className="auth-logo-icon">
            <FaTasks />
          </div>

          <h1>
            TaskFlow
          </h1>

        </div>

        {/* =========================
            TITLE
        ========================= */}

        <h2>
          Welcome Back 👋
        </h2>

        <p className="auth-subtitle">
          Sign in to continue managing
          your tasks.
        </p>

        {/* =========================
            ERROR
        ========================= */}

        {error && (

          <div
            style={{
              marginBottom:
                "16px",

              padding:
                "12px 14px",

              borderRadius:
                "10px",

              background:
                "rgba(239, 68, 68, 0.12)",

              border:
                "1px solid rgba(239, 68, 68, 0.25)",

              color:
                "#f87171",

              fontSize:
                "14px",

              lineHeight:
                "1.4",
            }}
          >
            {error}
          </div>

        )}

        {/* =========================
            FORM
        ========================= */}

        <form
          onSubmit={
            handleSubmit
          }
        >

          {/* EMAIL */}

          <div className="form-group">

            <label>
              Email
            </label>

            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={
                formData.email
              }
              onChange={
                handleChange
              }
              autoComplete="email"
              required
            />

          </div>

          {/* PASSWORD */}

          <div className="form-group">

            <label>
              Password
            </label>

            <div className="password-wrapper">

              <input
                type={
                  showPassword
                    ? "text"
                    : "password"
                }
                name="password"
                placeholder="Enter your password"
                value={
                  formData.password
                }
                onChange={
                  handleChange
                }
                autoComplete="current-password"
                required
              />

              <button
                type="button"
                className="password-toggle"
                onClick={() =>
                  setShowPassword(
                    !showPassword
                  )
                }
                aria-label={
                  showPassword
                    ? "Hide password"
                    : "Show password"
                }
              >

                {showPassword ? (
                  <FaEyeSlash />
                ) : (
                  <FaEye />
                )}

              </button>

            </div>

          </div>

          {/* =========================
              SUBMIT
          ========================= */}

          <button
            type="submit"
            className="auth-button"
            disabled={loading}
          >

            {loading
              ? "Signing In..."
              : "Sign In"}

          </button>

        </form>

        {/* =========================
            REGISTER LINK
        ========================= */}

        <p className="auth-footer">

          Don't have an account?{" "}

          <Link to="/register">
            Create Account
          </Link>

        </p>

      </div>

    </div>
  );
}

export default Login;