
import React, { useState } from "react";
import { API_BASE } from "../config"
import { Link, useNavigate } from "react-router-dom";
import "./CustomerLogin.css";

const API_URL = `${API_BASE}/api/customers/login`;

function CustomerLogin() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!formData.email.trim() || !formData.password) {
      setError("Please enter your email and password.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Invalid email or password.");
      }

      // Check JWT token
      if (!data.token) {
        throw new Error("Login successful, but JWT token was not received.");
      }

      // Save customer details and JWT token
      localStorage.setItem("customerId", data.id);
      localStorage.setItem("customerName", data.fullName);
      localStorage.setItem("customerEmail", data.email);
      localStorage.setItem("customerMobile", data.mobileNumber);
      localStorage.setItem("customerToken", data.token);

      setFormData({ email: "", password: "" });

      alert("Welcome to KrishiConnect, " + data.fullName + "!");
      navigate("/marketplace");

    } catch (err) {
      setError(err.message || "Unable to login. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="customer-login-page">
      <div className="customer-login-container">

        <div className="customer-login-visual">
          <Link to="/marketplace" className="customer-brand">
            <span className="brand-icon">🌿</span>
            <span>KrishiConnect</span>
          </Link>

          <div className="login-visual-content">
            <span className="visual-tag">FRESH • NATURAL • LOCAL</span>

            <h1>Fresh from farms, delivered to your home.</h1>

            <p>
              Connect directly with local farmers and enjoy fresh,
              healthy and naturally grown products.
            </p>

            <div className="visual-benefits">
              <div>✓ Direct farmer connection</div>
              <div>✓ Fresh farm products</div>
              <div>✓ Easy and convenient ordering</div>
            </div>
          </div>

          <div className="visual-footer">
            Growing together, delivering freshness.
          </div>
        </div>

        <div className="customer-login-form-section">
          <div className="login-form-wrapper">

            <Link to="/marketplace" className="back-marketplace">
              ← Back to marketplace
            </Link>

            <div className="login-heading">
              <span className="welcome-label">WELCOME BACK</span>
              <h2>Customer Login</h2>
              <p>Sign in to continue your fresh shopping journey.</p>
            </div>

            <form onSubmit={handleSubmit}>

              <div className="customer-form-group">
                <label htmlFor="customer-email">Email Address</label>
                <input
                  id="customer-email"
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  autoComplete="email"
                  required
                />
              </div>

              <div className="customer-form-group">
                <label htmlFor="customer-password">Password</label>

                <div className="password-input-wrapper">
                  <input
                    id="customer-password"
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={handleChange}
                    autoComplete="current-password"
                    required
                  />

                  <button
                    type="button"
                    className="toggle-password"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>
              </div>

              {error && (
                <div className="customer-login-error">
                  {error}
                </div>
              )}

              <button
                type="submit"
                className="customer-login-button"
                disabled={loading}
              >
                {loading ? "Signing in..." : "Sign In →"}
              </button>

            </form>

            <div className="login-register-link">
              Don't have an account?
              <Link to="/customer/register"> Create Account</Link>
            </div>

            <div className="login-security-note">
              🌱 Fresh choices. Trusted farmers. Better living.
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}

export default CustomerLogin;
