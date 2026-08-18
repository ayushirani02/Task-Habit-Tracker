import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  FaTasks,
  FaEye,
  FaEyeSlash,
} from "react-icons/fa";

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] =
    useState(false);

  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  const [error, setError] =
    useState("");

  const [success, setSuccess] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  /* =========================
     HANDLE INPUT
  ========================= */

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    setError("");
    setSuccess("");
  };

  /* =========================
     REGISTER
  ========================= */

  const handleSubmit = (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");
    setLoading(true);

    const name =
      formData.name.trim();

    const email =
      formData.email
        .trim()
        .toLowerCase();

    const password =
      formData.password;

    const confirmPassword =
      formData.confirmPassword;

    /* =========================
       VALIDATION
    ========================= */

    if (!name) {
      setError(
        "Please enter your full name."
      );

      setLoading(false);
      return;
    }

    if (!email) {
      setError(
        "Please enter your email address."
      );

      setLoading(false);
      return;
    }

    if (password.length < 6) {
      setError(
        "Password must contain at least 6 characters."
      );

      setLoading(false);
      return;
    }

    if (
      password !==
      confirmPassword
    ) {
      setError(
        "Passwords do not match."
      );

      setLoading(false);
      return;
    }

    /* =========================
       CHECK EXISTING ACCOUNT
    ========================= */

    const existingUser =
      localStorage.getItem(
        "taskflow-user"
      );

    if (existingUser) {
      try {
        const user =
          JSON.parse(
            existingUser
          );

        if (
          user.email &&
          user.email
            .toLowerCase() ===
            email
        ) {
          setError(
            "An account with this email already exists."
          );

          setLoading(false);
          return;
        }

      } catch (error) {
        console.error(
          "Failed to read existing account:",
          error
        );
      }
    }

    /* =========================
       CREATE ACCOUNT
    ========================= */

    const user = {
      name,
      email,
      password,
    };

    localStorage.setItem(
      "taskflow-user",
      JSON.stringify(user)
    );

    /* =========================
       CLEAR OLD SESSION
    ========================= */

    localStorage.removeItem(
      "taskflow-authenticated"
    );

    localStorage.removeItem(
      "taskflow-current-user"
    );

    /* =========================
       SUCCESS
    ========================= */

    setSuccess(
      "Account created successfully! Redirecting to login..."
    );

    setLoading(false);

    /* =========================
       REDIRECT
    ========================= */

    setTimeout(() => {
      navigate("/login", {
        replace: true,
      });
    }, 1000);
  };

  return (
    <div className="auth-page">

      <div className="auth-card register-card">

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
          Create Account
        </h2>

        <p className="auth-subtitle">
          Join TaskFlow and organize your day.
        </p>

        {/* =========================
            ERROR
        ========================= */}

        {error && (

          <div className="auth-error">
            {error}
          </div>

        )}

        {/* =========================
            SUCCESS
        ========================= */}

        {success && (

          <div
            style={{
              marginBottom:
                "16px",
              padding:
                "12px 14px",
              borderRadius:
                "10px",
              background:
                "rgba(16, 185, 129, 0.12)",
              border:
                "1px solid rgba(16, 185, 129, 0.25)",
              color:
                "#34d399",
              fontSize:
                "14px",
              lineHeight:
                "1.4",
            }}
          >
            {success}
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

          {/* NAME */}

          <div className="form-group">

            <label>
              Full Name
            </label>

            <input
              type="text"
              name="name"
              placeholder="Enter your full name"
              value={
                formData.name
              }
              onChange={
                handleChange
              }
              autoComplete="name"
              required
            />

          </div>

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
                placeholder="Create a password"
                value={
                  formData.password
                }
                onChange={
                  handleChange
                }
                autoComplete="new-password"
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

          {/* CONFIRM PASSWORD */}

          <div className="form-group">

            <label>
              Confirm Password
            </label>

            <div className="password-wrapper">

              <input
                type={
                  showConfirmPassword
                    ? "text"
                    : "password"
                }
                name="confirmPassword"
                placeholder="Confirm your password"
                value={
                  formData.confirmPassword
                }
                onChange={
                  handleChange
                }
                autoComplete="new-password"
                required
              />

              <button
                type="button"
                className="password-toggle"
                onClick={() =>
                  setShowConfirmPassword(
                    !showConfirmPassword
                  )
                }
                aria-label={
                  showConfirmPassword
                    ? "Hide password"
                    : "Show password"
                }
              >

                {showConfirmPassword ? (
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
              ? "Creating Account..."
              : "Create Account"}

          </button>

        </form>

        {/* =========================
            FOOTER
        ========================= */}

        <p className="auth-footer">

          Already have an account?{" "}

          <Link to="/login">
            Sign In
          </Link>

        </p>

      </div>

    </div>
  );
}

export default Register;