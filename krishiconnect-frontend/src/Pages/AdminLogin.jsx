
import { useState } from 'react';
import { API_BASE } from "../config"
import { useNavigate } from 'react-router-dom';
import './AdminLogin.css';

function AdminLogin() {
    const navigate = useNavigate();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');

        if (!email.trim() || !password) {
            setError('Please enter your email and password.');
            return;
        }

        try {
            setLoading(true);

            const response = await fetch(
                `${API_BASE}/api/admin/login`,
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        email: email.trim(),
                        password: password
                    })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message || 'Invalid admin credentials.'
                );
            }

            localStorage.setItem('adminToken', data.token);
            localStorage.setItem('adminEmail', data.email);

            navigate('/admin-dashboard');

        } catch (err) {
            setError(err.message || 'Unable to connect to server.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="admin-login-page">

            <div className="admin-login-left">

                <div className="admin-brand">
                    <div className="admin-brand-icon">K</div>
                    <span>KrishiConnect</span>
                </div>

                <div className="admin-left-content">
                    <span className="admin-eyebrow">
                        ADMINISTRATION PORTAL
                    </span>

                    <h1>
                        Manage your
                        <br />
                        agricultural
                        <br />
                        <span>ecosystem.</span>
                    </h1>

                    <p>
                        One powerful platform to manage farmers,
                        customers, products and orders across
                        KrishiConnect.
                    </p>

                    <div className="admin-feature-list">
                        <div>✓ &nbsp; Complete platform management</div>
                        <div>✓ &nbsp; Farmer and customer overview</div>
                        <div>✓ &nbsp; Secure administrator access</div>
                    </div>
                </div>

                <div className="admin-left-footer">
                    © 2026 KrishiConnect. All rights reserved.
                </div>

                <div className="admin-decoration admin-circle-one"></div>
                <div className="admin-decoration admin-circle-two"></div>

            </div>

            <div className="admin-login-right">

                <div className="admin-login-card">

                    <div className="admin-mobile-brand">
                        <div className="admin-brand-icon">K</div>
                        <span>KrishiConnect</span>
                    </div>

                    <div className="admin-security-icon">♙</div>

                    <span className="admin-card-label">
                        ADMINISTRATOR ACCESS
                    </span>

                    <h2>Welcome back</h2>

                    <p className="admin-card-description">
                        Sign in to access your administration dashboard.
                    </p>

                    <form onSubmit={handleLogin}>

                        <label htmlFor="admin-email">
                            Email Address
                        </label>

                        <div className="admin-input-wrapper">
                            <span className="admin-input-icon">✉</span>
                            <input
                                id="admin-email"
                                type="email"
                                placeholder="Enter admin email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                autoComplete="username"
                                required
                            />
                        </div>

                        <label htmlFor="admin-password">
                            Password
                        </label>

                        <div className="admin-input-wrapper">
                            <span className="admin-input-icon">♙</span>
                            <input
                                id="admin-password"
                                type={showPassword ? 'text' : 'password'}
                                placeholder="Enter your password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                autoComplete="current-password"
                                required
                            />

                            <button
                                type="button"
                                className="admin-password-toggle"
                                onClick={() => setShowPassword(!showPassword)}
                            >
                                {showPassword ? 'Hide' : 'Show'}
                            </button>
                        </div>

                        {error && (
                            <div className="admin-error">
                                {error}
                            </div>
                        )}

                        <button
                            type="submit"
                            className="admin-login-button"
                            disabled={loading}
                        >
                            {loading ? 'Signing in...' : 'Sign In to Dashboard'}
                            {!loading && <span>→</span>}
                        </button>

                    </form>

                    <div className="admin-secure-note">
                        <span>🔒</span>
                        Secure administrator authentication
                    </div>

                    <div className="admin-card-footer">
                        Authorized administrators only
                    </div>

                </div>

            </div>

        </div>
    );
}

export default AdminLogin;
