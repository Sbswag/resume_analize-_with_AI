import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useauth } from "../hooks/useauth";
import "./CSS/register.css";

const Register = () => {
  const navigate = useNavigate();
  const { loading, handleregister, error, setError } = useauth();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [localError, setLocalError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLocalError("");
    setError(null);

    if (!username.trim() || !email.trim() || !password.trim()) {
      setLocalError("All fields are required.");
      return;
    }

    if (password.length < 6) {
      setLocalError("Password must be at least 6 characters long.");
      return;
    }

    const res = await handleregister({
      username: username.trim(),
      email: email.trim(),
      password,
    });

    if (res.success) {
      navigate("/home");
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <div className="auth-header">
          <span className="auth-logo">SB</span>
          <h1>Create Account</h1>
          <p>Join to generate customized interview preparation kits</p>
        </div>

        {(error || localError) && (
          <div className="auth-error-banner">
            {localError || error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="auth-field">
            <label htmlFor="username">Username</label>
            <input
              id="username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="johndoe"
              required
            />
          </div>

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
              placeholder="At least 6 characters"
              required
            />
          </div>

          <button
            type="submit"
            className="auth-submit-btn"
            disabled={loading}
          >
            {loading ? "Creating Account..." : "Create Account"}
          </button>
        </form>

        <div className="auth-footer">
          <p>
            Already have an account?{" "}
            <Link to="/login" className="auth-link">
              Log in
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

export default Register;
