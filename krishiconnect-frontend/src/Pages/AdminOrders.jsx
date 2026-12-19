
import React, { useState, useEffect, useCallback } from "react";
import { API_BASE } from "../config"
import {
  LayoutDashboard,
  Sprout,
  Users,
  Package,
  ShoppingCart,
  BarChart3,
  Settings,
  Search,
  Bell,
  Eye,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CalendarDays,
  TrendingUp,
  Clock,
  Truck,
  CheckCircle,
  RefreshCw,
  Filter,
  X,
  MapPin,
  CreditCard,
  Phone,
  Mail,
  UserRound,
  Leaf,
  LogOut,
} from "lucide-react";
import { Link } from "react-router-dom";
import "./AdminOrders.css";

const API_URL = `${API_BASE}/api/orders/admin/all`;

const statusOptions = [
  "Pending",
  "Accepted",
  "Rejected",
  "Delivered",
];

function formatOrderDate(dateValue) {
  if (!dateValue) return "N/A";

  let date;

  // Handles LocalDateTime returned as an array
  if (Array.isArray(dateValue)) {
    const [year, month, day, hour = 0, minute = 0, second = 0] = dateValue;
    date = new Date(year, month - 1, day, hour, minute, second);
  } else {
    date = new Date(dateValue);
  }

  if (Number.isNaN(date.getTime())) return "N/A";

  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function formatStatus(status) {
  if (!status) return "Pending";

  const normalized = String(status).toUpperCase();

  const statusMap = {
    PENDING: "Pending",
    ACCEPTED: "Accepted",
    REJECTED: "Rejected",
    DELIVERED: "Delivered",
  };

  return statusMap[normalized] || normalized.charAt(0) + normalized.slice(1).toLowerCase();
}

function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedOrder, setSelectedOrder] = useState(null);

  const ordersPerPage = 5;

  // Fetch all real orders from backend
  const fetchOrders = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const token = localStorage.getItem("adminToken");

      if (!token) {
        setError("Admin session not found. Please login again.");
        setOrders([]);
        return;
      }

      const response = await fetch(API_URL, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      if (response.status === 401 || response.status === 403) {
        throw new Error(
          "Admin authentication failed. Please login again."
        );
      }

      if (!response.ok) {
        throw new Error("Unable to fetch orders from the server.");
      }

      const data = await response.json();

      if (!Array.isArray(data)) {
        throw new Error("Invalid orders data received from server.");
      }

      const formattedOrders = data.map((order) => ({
        id: `ORD-${order.orderId}`,
        backendOrderId: order.orderId,

        customer: order.customerName || "N/A",
        email: order.customerEmail || "N/A",
        phone: order.customerMobile || "N/A",

        farmer: order.farmerName || "N/A",

        product: order.productName || "N/A",
        category: order.category || "N/A",

        quantity: `${order.quantity ?? 0} ${order.unit || ""}`.trim(),

        amount: Number(order.totalAmount) || 0,

        date: formatOrderDate(order.orderDate),

        // Payment information is not currently stored in Order entity
        payment: "N/A",

        status: formatStatus(order.status),

        address: order.deliveryAddress || "N/A",
      }));

      // Latest orders first
      formattedOrders.sort(
        (a, b) => Number(b.backendOrderId) - Number(a.backendOrderId)
      );

      setOrders(formattedOrders);
    } catch (err) {
      setError(err.message || "Something went wrong while loading orders.");
      setOrders([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  // Search and status filtering
  const filteredOrders = orders.filter((order) => {
    const search = searchTerm.toLowerCase();

    const matchesSearch =
      order.id.toLowerCase().includes(search) ||
      order.customer.toLowerCase().includes(search) ||
      order.email.toLowerCase().includes(search) ||
      order.farmer.toLowerCase().includes(search) ||
      order.product.toLowerCase().includes(search);

    const matchesStatus =
      statusFilter === "All" || order.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const totalPages = Math.max(
    1,
    Math.ceil(filteredOrders.length / ordersPerPage)
  );

  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * ordersPerPage;

  const currentOrders = filteredOrders.slice(
    startIndex,
    startIndex + ordersPerPage
  );

  // Dashboard statistics from real orders
  const stats = [
    {
      title: "Total Orders",
      value: orders.length,
      icon: ShoppingCart,
      color: "blue",
      note: "All marketplace orders",
    },
    {
      title: "Pending Orders",
      value: orders.filter((o) => o.status === "Pending").length,
      icon: Clock,
      color: "orange",
      note: "Awaiting confirmation",
    },
    {
      title: "Accepted",
      value: orders.filter((o) => o.status === "Accepted").length,
      icon: RefreshCw,
      color: "purple",
      note: "Orders accepted",
    },
    {
      title: "Rejected",
      value: orders.filter((o) => o.status === "Rejected").length,
      icon: Truck,
      color: "cyan",
      note: "Rejected orders",
    },
    {
      title: "Delivered",
      value: orders.filter((o) => o.status === "Delivered").length,
      icon: CheckCircle,
      color: "green",
      note: "Successfully completed",
    },
  ];

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    localStorage.removeItem("adminEmail");
    window.location.href = "/admin-login";
  };

  return (
    <div className="ao-layout">

      {/* Sidebar */}
      <aside className="ao-sidebar">
        <div className="ao-brand">
          <div className="ao-brand-icon">
            <Leaf size={25} />
          </div>

          <div>
            <h2>KrishiConnect</h2>
            <span>ADMIN PANEL</span>
          </div>
        </div>

        <div className="ao-sidebar-label">MAIN MENU</div>

        <nav className="ao-navigation">
          <Link to="/admin-dashboard" className="ao-nav-item">
            <LayoutDashboard size={19} />
            <span>Dashboard</span>
          </Link>

          <Link to="/admin/farmers" className="ao-nav-item">
            <Sprout size={19} />
            <span>Farmers</span>
          </Link>

          <Link to="/admin/customers" className="ao-nav-item">
            <Users size={19} />
            <span>Customers</span>
          </Link>

          <Link to="/admin/products" className="ao-nav-item">
            <Package size={19} />
            <span>Products</span>
          </Link>

          <Link to="/admin/orders" className="ao-nav-item ao-nav-active">
            <ShoppingCart size={19} />
            <span>Orders</span>
            <span className="ao-nav-count">{orders.length}</span>
          </Link>

          <Link to="/admin/reports" className="ao-nav-item">
            <BarChart3 size={19} />
            <span>Reports</span>
          </Link>

          <Link to="/admin/settings" className="ao-nav-item">
            <Settings size={19} />
            <span>Settings</span>
          </Link>
        </nav>

        <div className="ao-sidebar-bottom">
          <div className="ao-admin-profile">
            <div className="ao-avatar">A</div>

            <div className="ao-admin-info">
              <strong>Administrator</strong>
              <span>Super Admin</span>
            </div>
          </div>

          <button className="ao-logout-btn" onClick={handleLogout}>
            <LogOut size={18} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="ao-main">
        <header className="ao-topbar">
          <div>
            <p className="ao-breadcrumb">Admin / Orders</p>
            <h1>Order Management</h1>
          </div>

          <div className="ao-topbar-right">
            <button className="ao-icon-btn" title="Notifications">
              <Bell size={20} />
              <span className="ao-notification-dot"></span>
            </button>

            <div className="ao-top-admin">
              <div className="ao-avatar">A</div>
              <div>
                <strong>Admin</strong>
                <span>Administrator</span>
              </div>
              <ChevronDown size={16} />
            </div>
          </div>
        </header>

        <section className="ao-content">

          {/* Page Heading */}
          <div className="ao-page-heading">
            <div>
              <h2>Orders Overview</h2>
              <p>
                Track, monitor and review all marketplace orders.
              </p>
            </div>

            <button
              className="ao-refresh-btn"
              onClick={fetchOrders}
              disabled={loading}
            >
              <RefreshCw size={17} />
              {loading ? "Refreshing..." : "Refresh Orders"}
            </button>
          </div>

          {/* Statistics */}
          <div className="ao-stats-grid">
            {stats.map((stat) => {
              const Icon = stat.icon;

              return (
                <div className="ao-stat-card" key={stat.title}>
                  <div className={`ao-stat-icon ao-${stat.color}`}>
                    <Icon size={22} />
                  </div>

                  <div className="ao-stat-details">
                    <span>{stat.title}</span>
                    <h3>{stat.value}</h3>
                    <small>{stat.note}</small>
                  </div>

                  <TrendingUp className="ao-stat-trend" size={19} />
                </div>
              );
            })}
          </div>

          {/* Orders Table */}
          <section className="ao-orders-section">
            <div className="ao-table-heading">
              <div>
                <h2>All Orders</h2>
                <p>Real customer orders from the database.</p>
              </div>

              <div className="ao-total-label">
                {filteredOrders.length} Orders Found
              </div>
            </div>

            {/* Search and Filters */}
            <div className="ao-toolbar">
              <div className="ao-search-box">
                <Search size={19} />

                <input
                  type="text"
                  placeholder="Search order ID, customer, farmer..."
                  value={searchTerm}
                  onChange={(e) => {
                    setSearchTerm(e.target.value);
                    setCurrentPage(1);
                  }}
                />

                {searchTerm && (
                  <button onClick={() => setSearchTerm("")}>
                    <X size={16} />
                  </button>
                )}
              </div>

              <div className="ao-filter-group">
                <div className="ao-filter-box">
                  <Filter size={17} />

                  <select
                    value={statusFilter}
                    onChange={(e) => {
                      setStatusFilter(e.target.value);
                      setCurrentPage(1);
                    }}
                  >
                    <option value="All">All Status</option>

                    {statusOptions.map((status) => (
                      <option key={status} value={status}>
                        {status}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Loading State */}
            {loading && (
              <div className="ao-empty-state">
                <RefreshCw size={32} />
                <h3>Loading Orders...</h3>
                <p>Please wait while we fetch database orders.</p>
              </div>
            )}

            {/* Error State */}
            {!loading && error && (
              <div className="ao-empty-state">
                <XCircle size={36} />
                <h3>Unable to Load Orders</h3>
                <p>{error}</p>

                <button
                  className="ao-refresh-btn"
                  onClick={fetchOrders}
                >
                  <RefreshCw size={17} />
                  Try Again
                </button>
              </div>
            )}

            {/* Orders Table */}
            {!loading && !error && (
              <>
                <div className="ao-table-wrapper">
                  <table className="ao-table">
                    <thead>
                      <tr>
                        <th>ORDER DETAILS</th>
                        <th>CUSTOMER</th>
                        <th>PRODUCT</th>
                        <th>AMOUNT</th>
                        <th>PAYMENT</th>
                        <th>ORDER STATUS</th>
                        <th>ACTION</th>
                      </tr>
                    </thead>

                    <tbody>
                      {currentOrders.map((order) => (
                        <tr key={order.backendOrderId}>
                          <td>
                            <div className="ao-order-id">
                              {order.id}
                            </div>

                            <span className="ao-date">
                              <CalendarDays size={13} />
                              {order.date}
                            </span>
                          </td>

                          <td>
                            <div className="ao-customer-cell">
                              <div className="ao-customer-avatar">
                                {order.customer.charAt(0).toUpperCase()}
                              </div>

                              <div>
                                <strong>{order.customer}</strong>
                                <span>{order.email}</span>
                              </div>
                            </div>
                          </td>

                          <td>
                            <strong className="ao-product-name">
                              {order.product}
                            </strong>

                            <span className="ao-product-category">
                              {order.category} · {order.quantity}
                            </span>
                          </td>

                          <td>
                            <strong className="ao-amount">
                              ₹{order.amount.toLocaleString("en-IN")}
                            </strong>
                          </td>

                          <td>
                            <span className="ao-payment-badge">
                              N/A
                            </span>
                          </td>

                          <td>
                            <span
                              className={`ao-status-badge ao-status-${order.status.toLowerCase()}`}
                            >
                              <span></span>
                              {order.status}
                            </span>
                          </td>

                          <td>
                            <div className="ao-action-buttons">
                              <button
                                className="ao-view-btn"
                                title="View Order"
                                onClick={() => setSelectedOrder(order)}
                              >
                                <Eye size={17} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}

                      {currentOrders.length === 0 && (
                        <tr>
                          <td colSpan="7">
                            <div className="ao-empty-state">
                              <ShoppingCart size={36} />
                              <h3>No Orders Found</h3>
                              <p>
                                No orders match your search or selected filter.
                              </p>
                            </div>
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>

                {/* Pagination */}
                <div className="ao-pagination">
                  <p>
                    Showing{" "}
                    {filteredOrders.length === 0 ? 0 : startIndex + 1}
                    {" "}to{" "}
                    {Math.min(
                      startIndex + ordersPerPage,
                      filteredOrders.length
                    )}
                    {" "}of {filteredOrders.length} orders
                  </p>

                  <div className="ao-pagination-controls">
                    <button
                      disabled={safePage === 1}
                      onClick={() => setCurrentPage(safePage - 1)}
                    >
                      <ChevronLeft size={18} />
                    </button>

                    <span>
                      Page {safePage} of {totalPages}
                    </span>

                    <button
                      disabled={safePage === totalPages}
                      onClick={() => setCurrentPage(safePage + 1)}
                    >
                      <ChevronRight size={18} />
                    </button>
                  </div>
                </div>
              </>
            )}
          </section>
        </section>
      </main>

      {/* Order Details Modal */}
      {selectedOrder && (
        <div
          className="ao-modal-overlay"
          onClick={() => setSelectedOrder(null)}
        >
          <div
            className="ao-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="ao-modal-header">
              <div>
                <span>ORDER INFORMATION</span>
                <h2>{selectedOrder.id}</h2>
              </div>

              <button onClick={() => setSelectedOrder(null)}>
                <X size={21} />
              </button>
            </div>

            <div className="ao-modal-body">
              <div className="ao-modal-status-row">
                <span>Current Order Status</span>

                <span
                  className={`ao-status-badge ao-status-${selectedOrder.status.toLowerCase()}`}
                >
                  <span></span>
                  {selectedOrder.status}
                </span>
              </div>

              <div className="ao-detail-grid">
                <div className="ao-detail-card">
                  <h3>
                    <UserRound size={17} /> Customer Details
                  </h3>

                  <strong>{selectedOrder.customer}</strong>

                  <p>
                    <Mail size={14} /> {selectedOrder.email}
                  </p>

                  <p>
                    <Phone size={14} /> {selectedOrder.phone}
                  </p>
                </div>

                <div className="ao-detail-card">
                  <h3>
                    <Sprout size={17} /> Farmer Details
                  </h3>

                  <strong>{selectedOrder.farmer}</strong>

                  <p>
                    <Package size={14} /> {selectedOrder.product}
                  </p>

                  <p>
                    <span>{selectedOrder.quantity}</span>
                  </p>
                </div>
              </div>

              <div className="ao-detail-card ao-address-card">
                <h3>
                  <MapPin size={17} /> Delivery Address
                </h3>

                <p>{selectedOrder.address}</p>
              </div>

              <div className="ao-order-summary">
                <div>
                  <span>Order Date</span>
                  <strong>{selectedOrder.date}</strong>
                </div>

                <div>
                  <span>Payment Status</span>
                  <strong>Not Available</strong>
                </div>

                <div>
                  <span>Total Amount</span>
                  <strong className="ao-summary-amount">
                    ₹{selectedOrder.amount.toLocaleString("en-IN")}
                  </strong>
                </div>
              </div>
            </div>

            <div className="ao-modal-footer">
              <button
                className="ao-modal-close"
                onClick={() => setSelectedOrder(null)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminOrders;
