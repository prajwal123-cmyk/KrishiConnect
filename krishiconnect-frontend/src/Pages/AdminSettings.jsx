
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import './AdminDashboard.css';
import './AdminSettings.css';

function AdminSettings() {
    const navigate = useNavigate();

    const getSavedProfile = () => ({
        name: localStorage.getItem('adminName') || 'Administrator',
        email:
            localStorage.getItem('adminProfileEmail') ||
            localStorage.getItem('adminEmail') ||
            'admin@krishiconnect.com',
        phone: localStorage.getItem('adminPhone') || ''
    });

    const [profile, setProfile] = useState(getSavedProfile);
    const [isEditing, setIsEditing] = useState(false);
    const [profileMessage, setProfileMessage] = useState('');

    const [password, setPassword] = useState({
        current: '',
        newPassword: '',
        confirm: ''
    });

    const [passwordMessage, setPasswordMessage] = useState('');
    const [showPasswords, setShowPasswords] = useState(false);

    const menuItems = [
        { icon: '▦', label: 'Dashboard', path: '/admin-dashboard' },
        { icon: '♙', label: 'Farmers', path: '/admin/farmers' },
        { icon: '♧', label: 'Customers', path: '/admin/customers' },
        { icon: '▣', label: 'Products', path: '/admin/products' },
        { icon: '🛒', label: 'Orders', path: '/admin/orders' },
        { icon: '▤', label: 'Reports', path: '/admin/reports' },
        { icon: '⚙', label: 'Settings', path: '/admin/settings', active: true }
    ];

    // Logout
    const handleLogout = () => {
        localStorage.removeItem('adminToken');
        localStorage.removeItem('adminEmail');
        navigate('/admin-login', { replace: true });
    };

    // Edit button: only enable editing
    const handleEditProfile = () => {
        setProfile(getSavedProfile());
        setProfileMessage('');
        setIsEditing(true);
    };

    // Profile input change
    const handleProfileChange = (e) => {
        const { name, value } = e.target;

        setProfile((previous) => ({
            ...previous,
            [name]: value
        }));

        setProfileMessage('');
    };

    // Save button: save only when editing
    const handleProfileSave = (e) => {
        e.preventDefault();

        if (!isEditing) {
            return;
        }

        const updatedName = profile.name.trim();
        const updatedEmail = profile.email.trim();
        const updatedPhone = profile.phone.trim();

        if (!updatedName || !updatedEmail) {
            setProfileMessage('Name and email are required.');
            return;
        }

        localStorage.setItem('adminName', updatedName);
        localStorage.setItem('adminProfileEmail', updatedEmail);
        localStorage.setItem('adminPhone', updatedPhone);

        setProfile({
            name: updatedName,
            email: updatedEmail,
            phone: updatedPhone
        });

        setIsEditing(false);
        setProfileMessage('');

        window.alert('Profile updated successfully!');
    };

    // Cancel editing
    const handleProfileCancel = () => {
        setProfile(getSavedProfile());
        setIsEditing(false);
        setProfileMessage('');
    };

    // Password input change
    const handlePasswordChange = (e) => {
        const { name, value } = e.target;

        setPassword((previous) => ({
            ...previous,
            [name]: value
        }));

        setPasswordMessage('');
    };

    // Password validation
    const handlePasswordSubmit = (e) => {
        e.preventDefault();

        if (
            !password.current ||
            !password.newPassword ||
            !password.confirm
        ) {
            setPasswordMessage('Please fill in all password fields.');
            return;
        }

        if (password.newPassword.length < 8) {
            setPasswordMessage(
                'New password must contain at least 8 characters.'
            );
            return;
        }

        if (password.newPassword !== password.confirm) {
            setPasswordMessage(
                'New password and confirm password do not match.'
            );
            return;
        }

        setPasswordMessage(
            'Validation successful. Backend API integration is required to update your actual password.'
        );

        setPassword({
            current: '',
            newPassword: '',
            confirm: ''
        });
    };

    return (
        <div className="admin-dashboard">

            {/* Sidebar */}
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
                            type="button"
                            key={item.label}
                            className={`dashboard-menu-item ${
                                item.active ? 'active' : ''
                            }`}
                            onClick={() => navigate(item.path)}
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
                            <strong>{profile.name || 'Administrator'}</strong>
                            <small>Super Admin</small>
                        </div>
                    </div>

                    <button
                        type="button"
                        className="dashboard-logout"
                        onClick={handleLogout}
                    >
                        ↪ &nbsp; Logout
                    </button>

                </div>

            </aside>

            {/* Main Content */}
            <main className="dashboard-main">

                <header className="dashboard-header">

                    <div>
                        <h2>Admin Settings</h2>
                        <p>
                            Manage your administrator account and security.
                        </p>
                    </div>

                    <div className="dashboard-header-right">

                        <div className="admin-status">
                            <span></span> Admin Portal
                        </div>

                        <div className="admin-header-avatar">A</div>

                    </div>

                </header>

                <section className="admin-settings-content">

                    <div className="admin-settings-heading">
                        <h1>Settings</h1>
                        <p>
                            Manage your KrishiConnect admin account settings.
                        </p>
                    </div>

                    {/* Admin Profile */}
                    <section className="settings-panel">

                        <div className="settings-panel-heading">

                            <div className="settings-heading-icon">
                                👤
                            </div>

                            <div>
                                <h3>Admin Profile</h3>
                                <p>
                                    View and update your account information.
                                </p>
                            </div>

                        </div>

                        {/* Profile Form */}
                        <form onSubmit={handleProfileSave}>

                            <div className="settings-form-grid">

                                <div className="settings-field">
                                    <label>Full Name</label>

                                    <input
                                        type="text"
                                        name="name"
                                        value={profile.name}
                                        onChange={handleProfileChange}
                                        disabled={!isEditing}
                                        placeholder="Enter admin name"
                                        required
                                    />
                                </div>

                                <div className="settings-field">
                                    <label>Email Address</label>

                                    <input
                                        type="email"
                                        name="email"
                                        value={profile.email}
                                        onChange={handleProfileChange}
                                        disabled={!isEditing}
                                        placeholder="Enter email address"
                                        required
                                    />
                                </div>

                                <div className="settings-field">
                                    <label>Mobile Number</label>

                                    <input
                                        type="tel"
                                        name="phone"
                                        value={profile.phone}
                                        onChange={handleProfileChange}
                                        disabled={!isEditing}
                                        placeholder="Enter mobile number"
                                    />
                                </div>

                                <div className="settings-field">
                                    <label>Account Role</label>

                                    <input
                                        type="text"
                                        value="Super Admin"
                                        disabled
                                        readOnly
                                    />
                                </div>

                            </div>

                            {profileMessage && (
                                <p className="settings-message">
                                    {profileMessage}
                                </p>
                            )}

                            {/* Buttons outside the form submission flow */}
                            <div className="settings-actions">

                                {!isEditing ? (
                                    <button
                                        type="button"
                                        className="settings-primary-btn"
                                        onClick={handleEditProfile}
                                    >
                                        ✎ Edit Profile
                                    </button>
                                ) : (
                                    <>
                                        <button
                                            type="submit"
                                            className="settings-primary-btn"
                                        >
                                            Save Profile
                                        </button>

                                        <button
                                            type="button"
                                            className="settings-cancel-btn"
                                            onClick={handleProfileCancel}
                                        >
                                            Cancel
                                        </button>
                                    </>
                                )}

                            </div>

                        </form>

                    </section>

                    {/* Change Password */}
                    <section className="settings-panel">

                        <div className="settings-panel-heading">

                            <div className="settings-heading-icon">
                                🔒
                            </div>

                            <div>
                                <h3>Change Password</h3>
                                <p>
                                    Enter your password details below.
                                </p>
                            </div>

                        </div>

                        <form onSubmit={handlePasswordSubmit}>

                            <div className="settings-form-grid">

                                <div className="settings-field">
                                    <label>Current Password</label>

                                    <input
                                        type={showPasswords ? 'text' : 'password'}
                                        name="current"
                                        value={password.current}
                                        onChange={handlePasswordChange}
                                        placeholder="Enter current password"
                                    />
                                </div>

                                <div className="settings-field">
                                    <label>New Password</label>

                                    <input
                                        type={showPasswords ? 'text' : 'password'}
                                        name="newPassword"
                                        value={password.newPassword}
                                        onChange={handlePasswordChange}
                                        placeholder="Enter new password"
                                    />
                                </div>

                                <div className="settings-field">
                                    <label>Confirm New Password</label>

                                    <input
                                        type={showPasswords ? 'text' : 'password'}
                                        name="confirm"
                                        value={password.confirm}
                                        onChange={handlePasswordChange}
                                        placeholder="Confirm new password"
                                    />
                                </div>

                            </div>

                            <label className="settings-show-password">

                                <input
                                    type="checkbox"
                                    checked={showPasswords}
                                    onChange={(e) =>
                                        setShowPasswords(e.target.checked)
                                    }
                                />

                                Show passwords

                            </label>

                            {passwordMessage && (
                                <p className="settings-message">
                                    {passwordMessage}
                                </p>
                            )}

                            <div className="settings-actions">

                                <button
                                    type="submit"
                                    className="settings-primary-btn"
                                >
                                    Update Password
                                </button>

                            </div>

                        </form>

                    </section>

                </section>

                <footer className="dashboard-footer">
                    © 2026 KrishiConnect Admin Panel. All rights reserved.
                </footer>

            </main>

        </div>
    );
}

export default AdminSettings;
