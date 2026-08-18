import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useauth } from "../hooks/useauth";
import "./CSS/loginsignup.css";

const Login = () => {
  const navigate = useNavigate();
  const { loading, handlelogin, error, setError } = useauth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [localError, setLocalError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLocalError("");
    setError(null);

    if (!email.trim() || !password.trim()) {
      setLocalError("Please fill in both email and password.");
      return;
    }

    const res = await handlelogin({ email: email.trim(), password });
    if (res.success) {
      navigate("/home");
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <div className="auth-header">
          <span className="auth-logo">SB</span>
          <h1>Welcome Back</h1>
          <p>Log in to access your interview prep workspace</p>
        </div>

        {(error || localError) && (
          <div className="auth-error-banner">
            {localError || error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="auth-field">
            <label htmlFor="email">Email Address</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              required
            />
          </div>

          <div className="auth-field">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
            />
          </div>

          <button
            type="submit"
            className="auth-submit-btn"
            disabled={loading}
          >
            {loading ? "Logging in..." : "Log In"}
          </button>
        </form>

        <div className="auth-footer">
          <p>
            Don't have an account?{" "}
            <Link to="/register" className="auth-link">
              Create an account
            </Link>
          </p>
          <p className="guest-link-wrap">
            <Link to="/home" className="guest-link">
              ← Continue as Guest to Home
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
