import { useState } from 'react'
import { API_BASE } from "../config"
import { Link } from 'react-router-dom'
import './Register.css'

function Register() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    mobileNumber: '',
    password: '',
    address: '',
    village: '',
    district: '',
    state: ''
  })

  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [messageType, setMessageType] = useState('')

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleRegister = async (e) => {
    e.preventDefault()

    setLoading(true)
    setMessage('')

    try {
      const response = await fetch(
        `${API_BASE}/api/farmers/register`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(formData)
        }
      )

      const result = await response.json().catch(() => ({}))

      if (!response.ok) {
        throw new Error(
          result.message || result.error || 'Registration failed!'
        )
      }

      setMessage(
        result.message || 'Registration successful! Your account has been created.'
      )
      setMessageType('success')

      setFormData({
        fullName: '',
        email: '',
        mobileNumber: '',
        password: '',
        address: '',
        village: '',
        district: '',
        state: ''
      })

    } catch (error) {
      setMessage(
        error.message === 'Failed to fetch'
          ? 'Backend connection failed. Please check whether Spring Boot is running.'
          : error.message
      )
      setMessageType('error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="register-page">
      <div className="register-overlay">
        <div className="register-card">

          <Link to="/" className="register-brand">
            🌾 KrishiConnect
          </Link>

          <div className="register-heading">
            <span className="register-tag">JOIN OUR COMMUNITY</span>
            <h1>Create Your Account</h1>
            <p>Connect with farmers and enjoy fresh farm products.</p>
          </div>

          <form onSubmit={handleRegister} className="register-form">

            <div className="register-field">
              <label>Full Name</label>
              <input
                type="text"
                name="fullName"
                placeholder="Enter your full name"
                value={formData.fullName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="register-field">
              <label>Email Address</label>
              <input
                type="email"
                name="email"
                placeholder="example@gmail.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="register-field">
              <label>Mobile Number</label>
              <input
                type="tel"
                name="mobileNumber"
                placeholder="Enter mobile number"
                value={formData.mobileNumber}
                onChange={handleChange}
                required
              />
            </div>

            <div className="register-field">
              <label>Password</label>
              <input
                type="password"
                name="password"
                placeholder="Create password"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>

            <div className="register-field full-width">
              <label>Address</label>
              <input
                type="text"
                name="address"
                placeholder="Enter your full address"
                value={formData.address}
                onChange={handleChange}
                required
              />
            </div>

            <div className="register-field">
              <label>Village</label>
              <input
                type="text"
                name="village"
                placeholder="Enter village"
                value={formData.village}
                onChange={handleChange}
                required
              />
            </div>

            <div className="register-field">
              <label>District</label>
              <input
                type="text"
                name="district"
                placeholder="Enter district"
                value={formData.district}
                onChange={handleChange}
                required
              />
            </div>

            <div className="register-field">
              <label>State</label>
              <input
                type="text"
                name="state"
                placeholder="Enter state"
                value={formData.state}
                onChange={handleChange}
                required
              />
            </div>

            {message && (
              <p
                role="alert"
                style={{
                  color: messageType === 'success' ? 'green' : 'red',
                  fontWeight: '600',
                  textAlign: 'center',
                  gridColumn: '1 / -1'
                }}
              >
                {message}
              </p>
            )}

            <button
              type="submit"
              className="register-submit"
              disabled={loading}
            >
              {loading ? 'Creating Account...' : 'Create Account →'}
            </button>

          </form>

          <div className="register-login-link">
            Already have an account?
            <Link to="/login"> Login</Link>
          </div>

          <Link to="/" className="register-home">
            ← Back to Home
          </Link>

        </div>
      </div>
    </div>
  )
}

export default Register
