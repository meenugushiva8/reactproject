// src/LoginForm.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; // ✅ for redirect
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css"; // ✅ Bootstrap Icons

function LoginForm() {
  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });

  const [error, setError] = useState("");
  const navigate = useNavigate(); // ✅ navigation hook

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.username || !formData.password) {
      setError("⚠️ Please enter both username and password");
      return;
    }

    setError("");
    console.log("✅ Login Submitted:", formData);

    // ✅ Redirect to home page after successful login
    navigate("/Home");
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow p-4 rounded border"
        style={{ width: "350px" }}
      >
        <h2 className="text-center mb-4">Login</h2>

        {error && <p className="text-danger small mb-3">{error}</p>}

        {/* Username with icon */}
        <div className="mb-3 input-group">
          <span className="input-group-text">
            <i className="bi bi-person"></i>
          </span>
          <input
            type="text"
            name="username"
            value={formData.username}
            onChange={handleChange}
            className="form-control"
            placeholder="Enter username"
          />
        </div>

        {/* Password with icon */}
        <div className="mb-3 input-group">
          <span className="input-group-text">
            <i className="bi bi-lock"></i>
          </span>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            className="form-control"
            placeholder="Enter password"
          />
        </div>

        {/* Green button */}
        <button type="submit" className="btn btn-success w-100">
          Login
        </button>
      </form>
    </div>
  );
}

export default LoginForm;
