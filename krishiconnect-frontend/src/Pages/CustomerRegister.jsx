
import React, { useState } from "react";
import { API_BASE } from "../config"
import { Link, useNavigate } from "react-router-dom";
import "./CustomerRegister.css";

const API_URL = `${API_BASE}/api/customers/register`;

function CustomerRegister() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    mobileNumber: "",
    password: "",
    confirmPassword: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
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

    if (formData.password !== formData.confirmPassword) {
      setError("Password and Confirm Password do not match.");
      return;
    }

    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    if (!/^\d{10}$/.test(formData.mobileNumber)) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }

    if (!/^\d{6}$/.test(formData.pincode)) {
      setError("Please enter a valid 6-digit pincode.");
      return;
    }

    try {
      setLoading(true);

      const { confirmPassword, ...registrationData } = formData;

      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(registrationData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Registration failed. Please try again.");
      }

      alert("Registration successful! Please login to continue.");

      navigate("/customer/login");

    } catch (err) {
      setError(err.message || "Unable to register. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="customer-register-page">
      <div className="customer-register-container">

        <div className="register-visual">
          <Link to="/marketplace" className="register-brand">
            <span className="register-brand-icon">🌿</span>
            KrishiConnect
          </Link>

          <div className="register-visual-content">
            <span className="register-visual-tag">
              GROW HEALTHY • LIVE BETTER
            </span>

            <h1>Your fresh food journey starts here.</h1>

            <p>
              Join KrishiConnect and discover fresh farm products
              directly from trusted local farmers.
            </p>

            <div className="register-benefits">
              <div>✓ Fresh and quality farm products</div>
              <div>✓ Direct connection with farmers</div>
              <div>✓ Simple and convenient shopping</div>
              <div>✓ Your orders in one place</div>
            </div>
          </div>

          <div className="register-visual-footer">
            Supporting farmers. Bringing freshness to families.
          </div>
        </div>

        <div className="register-form-section">
          <div className="register-form-wrapper">

            <Link to="/marketplace" className="register-back-link">
              ← Back to marketplace
            </Link>

            <div className="register-heading">
              <span className="register-welcome-label">
                JOIN OUR COMMUNITY
              </span>

              <h2>Create Account</h2>

              <p>
                Enter your details to start shopping fresh.
              </p>
            </div>

            <form onSubmit={handleSubmit}>

              <div className="register-form-grid">

                <div className="register-form-group">
                  <label>Full Name *</label>
                  <input
                    type="text"
                    name="fullName"
                    placeholder="Enter your full name"
                    value={formData.fullName}
                    onChange={handleChange}
                    autoComplete="name"
                    required
                  />
                </div>

                <div className="register-form-group">
                  <label>Email Address *</label>
                  <input
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                    autoComplete="email"
                    required
                  />
                </div>

                <div className="register-form-group">
                  <label>Mobile Number *</label>
                  <input
                    type="tel"
                    name="mobileNumber"
                    placeholder="10-digit mobile number"
                    value={formData.mobileNumber}
                    onChange={handleChange}
                    maxLength="10"
                    autoComplete="tel"
                    required
                  />
                </div>

                <div className="register-form-group">
                  <label>City *</label>
                  <input
                    type="text"
                    name="city"
                    placeholder="Enter your city"
                    value={formData.city}
                    onChange={handleChange}
                    autoComplete="address-level2"
                    required
                  />
                </div>

                <div className="register-form-group register-full-width">
                  <label>Address *</label>
                  <textarea
                    name="address"
                    placeholder="House no., street, area"
                    value={formData.address}
                    onChange={handleChange}
                    autoComplete="street-address"
                    required
                  />
                </div>

                <div className="register-form-group">
                  <label>State *</label>
                  <input
                    type="text"
                    name="state"
                    placeholder="Enter your state"
                    value={formData.state}
                    onChange={handleChange}
                    autoComplete="address-level1"
                    required
                  />
                </div>

                <div className="register-form-group">
                  <label>Pincode *</label>
                  <input
                    type="text"
                    name="pincode"
                    placeholder="6-digit pincode"
                    value={formData.pincode}
                    onChange={handleChange}
                    maxLength="6"
                    inputMode="numeric"
                    autoComplete="postal-code"
                    required
                  />
                </div>

                <div className="register-form-group">
                  <label>Password *</label>
                  <div className="register-password-wrapper">
                    <input
                      type={showPassword ? "text" : "password"}
                      name="password"
                      placeholder="Minimum 6 characters"
                      value={formData.password}
                      onChange={handleChange}
                      autoComplete="new-password"
                      minLength="6"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? "Hide" : "Show"}
                    </button>
                  </div>
                </div>

                <div className="register-form-group">
                  <label>Confirm Password *</label>
                  <input
                    type={showPassword ? "text" : "password"}
                    name="confirmPassword"
                    placeholder="Re-enter password"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    autoComplete="new-password"
                    required
                  />
                </div>

              </div>

              {error && (
                <div className="register-error">
                  {error}
                </div>
              )}

              <button
                type="submit"
                className="register-submit-button"
                disabled={loading}
              >
                {loading ? "Creating Account..." : "Create My Account →"}
              </button>

            </form>

            <div className="register-login-link">
              Already have an account?
              <Link to="/customer/login"> Sign In</Link>
            </div>

            <div className="register-security-note">
              🌱 Welcome to a fresher, healthier way of shopping.
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}

export default CustomerRegister;
