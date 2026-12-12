
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./AdminCustomers.css";

function AdminCustomers() {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);

  // Temporary demo data - UI only
  const customers = [
    { id: 1, name: "Amit Sharma", email: "amit@gmail.com", mobile: "9876543210", location: "Pune, Maharashtra", orders: 12, status: "Active" },
    { id: 2, name: "Rahul Patil", email: "rahul@gmail.com", mobile: "9876543211", location: "Dhule, Maharashtra", orders: 8, status: "Active" },
    { id: 3, name: "Priya Deshmukh", email: "priya@gmail.com", mobile: "9876543212", location: "Nashik, Maharashtra", orders: 5, status: "Active" },
    { id: 4, name: "Sneha Joshi", email: "sneha@gmail.com", mobile: "9876543213", location: "Mumbai, Maharashtra", orders: 0, status: "Inactive" },
    { id: 5, name: "Karan More", email: "karan@gmail.com", mobile: "9876543214", location: "Pune, Maharashtra", orders: 15, status: "Active" },
    { id: 6, name: "Neha Kulkarni", email: "neha@gmail.com", mobile: "9876543215", location: "Kolhapur, Maharashtra", orders: 3, status: "Active" },
  ];

  // Search and status filtering
  const filteredCustomers = customers.filter((customer) => {
    const text = search.trim().toLowerCase();

    const matchesSearch =
      customer.name.toLowerCase().includes(text) ||
      customer.email.toLowerCase().includes(text) ||
      customer.mobile.includes(text) ||
      customer.location.toLowerCase().includes(text);

    const matchesStatus =
      statusFilter === "All" || customer.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  // Pagination
  const itemsPerPage = 5;
  const totalPages = Math.max(
    1,
    Math.ceil(filteredCustomers.length / itemsPerPage)
  );

  const safeCurrentPage = Math.min(currentPage, totalPages);

  const currentCustomers = filteredCustomers.slice(
    (safeCurrentPage - 1) * itemsPerPage,
    safeCurrentPage * itemsPerPage
  );

  // Statistics
  const activeCustomers = customers.filter(
    (customer) => customer.status === "Active"
  ).length;

  const totalOrders = customers.reduce(
    (total, customer) => total + customer.orders,
    0
  );

  // Search
  const handleSearch = (value) => {
    setSearch(value);
    setCurrentPage(1);
  };

  // Reset filters
  const handleReset = () => {
    setSearch("");
    setStatusFilter("All");
    setCurrentPage(1);
  };

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    localStorage.removeItem("adminEmail");
    navigate("/admin-login");
  };

  // Close modal with Escape key
  useEffect(() => {
    if (!selectedCustomer) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setSelectedCustomer(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedCustomer]);

  return (
    <div className="ac-layout">

      {/* SIDEBAR */}
      <aside className="ac-sidebar">
        <Link to="/admin-dashboard" className="ac-brand">
          <div className="ac-brand-logo">🌿</div>
          <div>
            <h2>KrishiConnect</h2>
            <p>Fresh Produce • Better Tomorrow</p>
          </div>
        </Link>

        <div className="ac-menu-label">MAIN MENU</div>

        <nav className="ac-navigation">
          <Link to="/admin-dashboard" className="ac-nav-link">
            <span>⌂</span> Dashboard
          </Link>

          <Link to="/admin/farmers" className="ac-nav-link">
            <span>♟</span> Farmers
          </Link>

          <Link
            to="/admin/customers"
            className="ac-nav-link active"
            aria-current="page"
          >
            <span>♙</span> Customers
          </Link>

          <Link to="/admin/products" className="ac-nav-link">
            <span>▣</span> Products
          </Link>

          <Link to="/admin/orders" className="ac-nav-link">
            <span>▤</span> Orders
          </Link>

          <Link to="/admin/reports" className="ac-nav-link">
            <span>▥</span> Reports
          </Link>

          <Link to="/admin/settings" className="ac-nav-link">
            <span>⚙</span> Settings
          </Link>
        </nav>

        <div className="ac-sidebar-bottom">
          <div className="ac-sidebar-message">
            <div className="ac-growing-icon">🌱</div>
            <h3>Growing Together</h3>
            <p>
              Connecting farmers and customers for a better tomorrow.
            </p>
          </div>

          <button
            className="ac-logout"
            type="button"
            onClick={handleLogout}
          >
            ⇥ <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* MAIN AREA */}
      <main className="ac-main">

        {/* TOPBAR */}
        <header className="ac-topbar">
          <div className="ac-global-search">
            <span>⌕</span>
            <input
              type="text"
              placeholder="Search by name, email, mobile or location..."
              value={search}
              onChange={(e) => handleSearch(e.target.value)}
              aria-label="Search customers"
            />
          </div>

          <div className="ac-topbar-right">
            <button
              className="ac-notification"
              type="button"
              aria-label="Notifications"
              title="Notifications"
            >
              ♧ <span>3</span>
            </button>

            <div className="ac-admin-profile">
              <div className="ac-admin-avatar">A</div>
              <div>
                <strong>Admin</strong>
                <small>Super Admin</small>
              </div>
            </div>
          </div>
        </header>

        <div className="ac-content">

          {/* HERO */}
          <section className="ac-hero">
            <div>
              <span className="ac-eyebrow">
                🌿 CUSTOMER MANAGEMENT
              </span>

              <h1>
                Customers <span>Management</span>
              </h1>

              <p>
                Manage and monitor all registered customers on KrishiConnect.
              </p>
            </div>

            <div className="ac-hero-art">
              <span>👥</span>
            </div>
          </section>

          {/* STATISTICS */}
          <section className="ac-stats-grid">
            <div className="ac-stat-card stat-green">
              <div className="ac-stat-icon">♙</div>
              <div>
                <p>Total Customers</p>
                <h2>{customers.length}</h2>
                <small>Registered accounts</small>
              </div>
            </div>

            <div className="ac-stat-card stat-blue">
              <div className="ac-stat-icon">✓</div>
              <div>
                <p>Active Customers</p>
                <h2>{activeCustomers}</h2>
                <small>Currently active</small>
              </div>
            </div>

            <div className="ac-stat-card stat-orange">
              <div className="ac-stat-icon">▤</div>
              <div>
                <p>Total Orders</p>
                <h2>{totalOrders}</h2>
                <small>Orders placed</small>
              </div>
            </div>

            <div className="ac-stat-card stat-purple">
              <div className="ac-stat-icon">⌕</div>
              <div>
                <p>Filtered Customers</p>
                <h2>{filteredCustomers.length}</h2>
                <small>Matching records</small>
              </div>
            </div>
          </section>

          {/* FILTER PANEL */}
          <section className="ac-filter-panel">
            <div className="ac-filter-info">
              <strong>Filter Customers</strong>
              <small>Choose customer status to filter records.</small>
            </div>

            <select
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value);
                setCurrentPage(1);
              }}
              aria-label="Filter customers by status"
            >
              <option value="All">All Customers</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>

            <button
              className="ac-reset-btn"
              type="button"
              onClick={handleReset}
            >
              ↻ Reset Filters
            </button>
          </section>

          {/* CUSTOMER TABLE */}
          <section className="ac-table-panel">
            <div className="ac-table-heading">
              <div>
                <h2>♙ Registered Customers</h2>
                <p>{filteredCustomers.length} customers found</p>
              </div>

              <span className="ac-record-count">
                {filteredCustomers.length} Records
              </span>
            </div>

            <div className="ac-table-wrapper">
              <table className="ac-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Customer Details</th>
                    <th>Contact</th>
                    <th>Location</th>
                    <th>Total Orders</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {currentCustomers.map((customer) => (
                    <tr key={customer.id}>
                      <td className="ac-id">#{customer.id}</td>

                      <td>
                        <div className="ac-customer-cell">
                          <div className="ac-customer-avatar">
                            {customer.name.charAt(0).toUpperCase()}
                          </div>
                          <div>
                            <strong>{customer.name}</strong>
                            <small>Registered Customer</small>
                          </div>
                        </div>
                      </td>

                      <td>
                        <div className="ac-contact-cell">
                          <strong>☎ {customer.mobile}</strong>
                          <small>✉ {customer.email}</small>
                        </div>
                      </td>

                      <td>{customer.location}</td>
                      <td>{customer.orders}</td>

                      <td>
                        <span className={`ac-status ${customer.status.toLowerCase()}`}>
                          ● {customer.status}
                        </span>
                      </td>

                      <td>
                        <button
                          className="ac-view-btn"
                          type="button"
                          onClick={() => setSelectedCustomer(customer)}
                          aria-label={`View details of ${customer.name}`}
                        >
                          ◉ View
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* EMPTY STATE */}
            {filteredCustomers.length === 0 && (
              <div className="ac-empty">
                <h3>No customers found</h3>
                <p>Try changing your search or status filter.</p>

                <button
                  className="ac-reset-btn"
                  type="button"
                  onClick={handleReset}
                >
                  Clear Filters
                </button>
              </div>
            )}

            {/* PAGINATION */}
            <div className="ac-pagination">
              <p>
                Showing{" "}
                {filteredCustomers.length === 0
                  ? 0
                  : (safeCurrentPage - 1) * itemsPerPage + 1}
                {"–"}
                {Math.min(
                  safeCurrentPage * itemsPerPage,
                  filteredCustomers.length
                )}
                {" "}of {filteredCustomers.length} customers
              </p>

              <div>
                <button
                  type="button"
                  disabled={safeCurrentPage === 1}
                  onClick={() =>
                    setCurrentPage((page) => Math.max(1, page - 1))
                  }
                  aria-label="Previous page"
                >
                  ‹
                </button>

                <span>{safeCurrentPage} / {totalPages}</span>

                <button
                  type="button"
                  disabled={safeCurrentPage === totalPages}
                  onClick={() =>
                    setCurrentPage((page) => Math.min(totalPages, page + 1))
                  }
                  aria-label="Next page"
                >
                  ›
                </button>
              </div>
            </div>
          </section>

          {/* CUSTOMER DETAILS MODAL */}
          {selectedCustomer && (
            <div
              className="ac-modal-overlay"
              onClick={(e) => {
                if (e.target === e.currentTarget) {
                  setSelectedCustomer(null);
                }
              }}
            >
              <section
                className="ac-details-modal"
                role="dialog"
                aria-modal="true"
                aria-labelledby="ac-modal-title"
              >
                <div className="ac-modal-header">
                  <h2 id="ac-modal-title">Customer Details</h2>

                  <button
                    type="button"
                    onClick={() => setSelectedCustomer(null)}
                    aria-label="Close customer details"
                  >
                    ×
                  </button>
                </div>

                <div className="ac-modal-body">
                  <div className="ac-large-avatar">
                    {selectedCustomer.name.charAt(0).toUpperCase()}
                  </div>

                  <h2>{selectedCustomer.name}</h2>

                  <span className={`ac-status ${selectedCustomer.status.toLowerCase()}`}>
                    ● {selectedCustomer.status}
                  </span>

                  <div className="ac-detail-info">
                    <p><strong>Customer ID:</strong> #{selectedCustomer.id}</p>
                    <p><strong>Email:</strong> {selectedCustomer.email}</p>
                    <p><strong>Mobile:</strong> {selectedCustomer.mobile}</p>
                    <p><strong>Location:</strong> {selectedCustomer.location}</p>
                    <p><strong>Total Orders:</strong> {selectedCustomer.orders}</p>
                  </div>

                  <button
                    className="ac-close-btn"
                    type="button"
                    onClick={() => setSelectedCustomer(null)}
                  >
                    Close Details
                  </button>
                </div>
              </section>
            </div>
          )}

          {/* FOOTER */}
          <footer className="ac-footer">
            © 2026 KrishiConnect. Empowering Farmers, Connecting India.
          </footer>

        </div>
      </main>
    </div>
  );
}

export default AdminCustomers;
