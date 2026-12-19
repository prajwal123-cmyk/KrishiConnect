
import { useNavigate } from 'react-router-dom';
import { API_BASE } from "../config"
import { useEffect, useState } from 'react';
import './AdminDashboard.css';

const API_URL = `${API_BASE}/api/admin/dashboard/stats`;

function AdminDashboard() {
    const navigate = useNavigate();

    const [stats, setStats] = useState({
        totalFarmers: 0,
        totalCustomers: 0,
        totalProducts: 0,
        totalOrders: 0
    });

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const adminEmail = localStorage.getItem('adminEmail');

    // Fetch live dashboard statistics
    useEffect(() => {
        const fetchDashboardStats = async () => {
            const token = localStorage.getItem('adminToken');

            if (!token) {
                navigate('/admin-login');
                return;
            }

            try {
                setLoading(true);
                setError('');

                const response = await fetch(API_URL, {
                    method: 'GET',
                    headers: {
                        'Authorization': `Bearer ${token}`,
                        'Content-Type': 'application/json'
                    }
                });

                if (response.status === 401 || response.status === 403) {
                    throw new Error(
                        'Admin access denied. Please login again.'
                    );
                }

                if (!response.ok) {
                    throw new Error('Unable to load dashboard statistics.');
                }

                const data = await response.json();

                setStats({
                    totalFarmers: data.totalFarmers ?? 0,
                    totalCustomers: data.totalCustomers ?? 0,
                    totalProducts: data.totalProducts ?? 0,
                    totalOrders: data.totalOrders ?? 0
                });

            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchDashboardStats();
    }, [navigate]);

    const handleLogout = () => {
        localStorage.removeItem('adminToken');
        localStorage.removeItem('adminEmail');
        navigate('/admin-login');
    };

    const menuItems = [
        { icon: '▦', label: 'Dashboard', active: true },
        { icon: '♙', label: 'Farmers', path: '/admin/farmers' },
        { icon: '♧', label: 'Customers', path: '/admin/customers' },
        { icon: '▣', label: 'Products', path: '/admin/products' },
        { icon: '🛒', label: 'Orders', path: '/admin/orders' },
        { icon: '▤', label: 'Reports', path: '/admin/reports' }
    ];

    const statsCards = [
        {
            title: 'Total Farmers',
            value: stats.totalFarmers,
            icon: '♙',
            color: 'green'
        },
        {
            title: 'Total Customers',
            value: stats.totalCustomers,
            icon: '♧',
            color: 'blue'
        },
        {
            title: 'Total Products',
            value: stats.totalProducts,
            icon: '▣',
            color: 'orange'
        },
        {
            title: 'Total Orders',
            value: stats.totalOrders,
            icon: '🛒',
            color: 'purple'
        }
    ];

    return (
        <div className="admin-dashboard">

            <aside className="admin-sidebar">

                <div className="dashboard-brand">
                    <div className="dashboard-logo">K</div>
                    <span>KrishiConnect</span>
                </div>

                <div className="sidebar-section-title">
                    MAIN MENU
                </div>

                <nav className="dashboard-menu">
                    {menuItems.map((item) => (
                        <button
                            key={item.label}
                            className={`dashboard-menu-item ${item.active ? 'active' : ''}`}
                            onClick={() => item.path && navigate(item.path)}
                        >
                            <span>{item.icon}</span>
                            {item.label}
                        </button>
                    ))}
                </nav>

                <div className="sidebar-bottom">
                    <div className="admin-profile-mini">
                        <div className="admin-avatar">A</div>
                        <div>
                            <strong>Administrator</strong>
                            <small>Super Admin</small>
                        </div>
                    </div>

                    <button
                        className="dashboard-logout"
                        onClick={handleLogout}
                    >
                        ↪ &nbsp; Logout
                    </button>
                </div>

            </aside>

            <main className="dashboard-main">

                <header className="dashboard-header">
                    <div>
                        <h2>Dashboard Overview</h2>
                        <p>Welcome back! Here's what's happening today.</p>
                    </div>

                    <div className="dashboard-header-right">
                        <div className="admin-status">
                            <span></span> Admin Portal
                        </div>
                        <div className="admin-header-avatar">A</div>
                    </div>
                </header>

                <section className="dashboard-welcome">
                    <div>
                        <span>KRISHICONNECT ADMIN PANEL</span>
                        <h1>Welcome, Administrator 👋</h1>
                        <p>
                            Manage your farmers, customers, products
                            and orders from one place.
                        </p>
                    </div>

                    <div className="welcome-decoration">🌱</div>
                </section>

                <section className="dashboard-stats">

                    {statsCards.map((stat) => (
                        <div
                            className="dashboard-stat-card"
                            key={stat.title}
                        >
                            <div className={`stat-icon ${stat.color}`}>
                                {stat.icon}
                            </div>

                            <div className="stat-details">
                                <p>{stat.title}</p>
                                <h2>
                                    {loading ? '...' : stat.value}
                                </h2>
                            </div>
                        </div>
                    ))}

                </section>

                {error && (
                    <div className="dashboard-error">
                        {error}
                    </div>
                )}

                <section className="dashboard-content-grid">

                    <div className="dashboard-panel">
                        <div className="panel-heading">
                            <div>
                                <h3>Platform Management</h3>
                                <p>Manage all your platform modules</p>
                            </div>
                        </div>

                        <div className="management-grid">

                            {menuItems.slice(1, 5).map((item) => (
                                <button
                                    className="management-card"
                                    key={item.label}
                                    onClick={() => navigate(item.path)}
                                >
                                    <span className="management-icon">
                                        {item.icon}
                                    </span>

                                    <strong>{item.label}</strong>

                                    <small>
                                        Manage {item.label.toLowerCase()}
                                    </small>

                                    <span className="management-arrow">
                                        →
                                    </span>
                                </button>
                            ))}

                        </div>
                    </div>

                    <div className="dashboard-panel admin-info-panel">
                        <div className="panel-heading">
                            <div>
                                <h3>Admin Information</h3>
                                <p>Account details</p>
                            </div>
                        </div>

                        <div className="admin-info-item">
                            <span>Account Type</span>
                            <strong>Super Admin</strong>
                        </div>

                        <div className="admin-info-item">
                            <span>Email Address</span>
                            <strong>{adminEmail || 'Admin'}</strong>
                        </div>

                        <div className="admin-info-item">
                            <span>Access Status</span>
                            <strong className="access-active">Active</strong>
                        </div>

                        <div className="admin-security-message">
                            🔒 Your administrator session is protected.
                        </div>
                    </div>

                </section>

                <footer className="dashboard-footer">
                    © 2026 KrishiConnect Admin Panel. All rights reserved.
                </footer>

            </main>

        </div>
    );
}

export default AdminDashboard;
