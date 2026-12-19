
import { useState } from 'react'
import { API_BASE } from "../config"
import { Link, useNavigate } from 'react-router-dom'
import './Login.css'

function Login() {
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)

  const handleLogin = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      const response = await fetch(
        `${API_BASE}/api/farmers/login`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            email: email,
            password: password
          })
        }
      )

      const resultText = await response.text()

      let result
      try {
        result = JSON.parse(resultText)
      } catch {
        result = resultText
      }

      if (!response.ok) {
        alert(
          typeof result === 'object'
            ? result.message || 'Login failed! Check your details.'
            : result || 'Login failed! Check your details.'
        )
        return
      }

      // Check JWT token
      if (!result.token) {
        alert('Login successful, but JWT token was not received!')
        return
      }

      // Save farmer details and JWT token
      localStorage.setItem('farmerId', result.farmerId)
      localStorage.setItem('farmerName', result.fullName)
      localStorage.setItem('farmerEmail', result.email)
      localStorage.setItem('farmerToken', result.token)

      alert(result.message || 'Farmer login successful!')

      navigate('/dashboard')

    } catch (error) {
      console.error('Login Error:', error)
      alert('Backend connection failed! Check Spring Boot server.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="login-page">

      <section className="login-left">
        <div className="brand-logo">
          🌱 KrishiConnect
          <small>Connecting Farmers. Delivering Freshness.</small>
        </div>

        <div className="welcome-content">
          <h1>Welcome Back!</h1>
          <p>Login to continue your fresh journey with us.</p>
        </div>

        <div className="welcome-points">
          <div>🌿 <span>Fresh<br />Products</span></div>
          <div>👨‍🌾 <span>Direct<br />from Farmers</span></div>
          <div>🛡️ <span>Healthy<br />& Organic</span></div>
        </div>
      </section>

      <section className="login-right">
        <div className="login-form-container">

          <div className="form-logo">🌱</div>

          <h2>Login to <span>KrishiConnect</span></h2>

          <p className="form-description">
            Enter your credentials to access your account
          </p>

          <form onSubmit={handleLogin}>
            <input
              type="email"
              placeholder="✉  Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <input
              type="password"
              placeholder="🔒  Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <div className="login-options">
              <label>
                <input type="checkbox" />
                Remember Me
              </label>

              <a href="#forgot">Forgot Password?</a>
            </div>

            <button
              type="submit"
              className="login-submit"
              disabled={loading}
            >
              {loading ? 'Logging in...' : 'Login ❯'}
            </button>
          </form>

          <div className="register-link">
            Don't have an account?
            <Link to="/register"> Register Now</Link>
          </div>

          <div className="or-divider">
            <span>OR</span>
          </div>

          <Link to="/" className="back-home">
            🏠　Back to Home
          </Link>

        </div>
      </section>

    </div>
  )
}

export default Login
