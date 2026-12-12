
import React, { useMemo, useState } from "react";
import {
  LayoutDashboard,
  Sprout,
  Users,
  Package,
  ShoppingCart,
  BarChart3,
  Settings,
  Bell,
  Search,
  Download,
  CalendarDays,
  TrendingUp,
  IndianRupee,
  Wallet,
  ShoppingBag,
  ArrowUpRight,
  ArrowDownRight,
  Leaf,
  LogOut,
  ChevronDown,
  FileSpreadsheet,
} from "lucide-react";
import { Link } from "react-router-dom";
import "./AdminReports.css";

const monthlySales = [
  { month: "Jan", sales: 42000, orders: 32 },
  { month: "Feb", sales: 55000, orders: 41 },
  { month: "Mar", sales: 48000, orders: 36 },
  { month: "Apr", sales: 68000, orders: 52 },
  { month: "May", sales: 62000, orders: 47 },
  { month: "Jun", sales: 79000, orders: 61 },
  { month: "Jul", sales: 72000, orders: 55 },
  { month: "Aug", sales: 91000, orders: 70 },
  { month: "Sep", sales: 84000, orders: 64 },
  { month: "Oct", sales: 105000, orders: 82 },
  { month: "Nov", sales: 98000, orders: 76 },
  { month: "Dec", sales: 125000, orders: 96 },
];

const topProducts = [
  { name: "Fresh Tomatoes", category: "Vegetables", sold: 420, revenue: 12600, percent: 92 },
  { name: "Organic Wheat", category: "Grains", sold: 350, revenue: 15750, percent: 78 },
  { name: "Alphonso Mango", category: "Fruits", sold: 290, revenue: 52200, percent: 65 },
  { name: "Fresh Spinach", category: "Vegetables", sold: 240, revenue: 6000, percent: 52 },
  { name: "Basmati Rice", category: "Grains", sold: 190, revenue: 17100, percent: 42 },
];

const recentTransactions = [
  { id: "ORD-1008", customer: "Amit Sharma", product: "Fresh Tomatoes", date: "10 Dec 2026", amount: 450, payment: "Paid", status: "Delivered" },
  { id: "ORD-1007", customer: "Priya Deshmukh", product: "Organic Wheat", date: "10 Dec 2026", amount: 1100, payment: "Paid", status: "Processing" },
  { id: "ORD-1006", customer: "Rahul Patil", product: "Alphonso Mango", date: "09 Dec 2026", amount: 1800, payment: "Paid", status: "Shipped" },
  { id: "ORD-1005", customer: "Sneha Joshi", product: "Fresh Spinach", date: "09 Dec 2026", amount: 200, payment: "Pending", status: "Pending" },
  { id: "ORD-1004", customer: "Karan More", product: "Basmati Rice", date: "08 Dec 2026", amount: 950, payment: "Paid", status: "Delivered" },
];

function AdminReports() {
  const [dateFilter, setDateFilter] = useState("This Year");
  const [searchTerm, setSearchTerm] = useState("");
  const [reportType, setReportType] = useState("All Reports");

  const stats = [
    {
      title: "Total Sales",
      value: "₹8,89,000",
      change: "+12.8%",
      note: "Compared to last period",
      icon: IndianRupee,
      color: "green",
      trend: "up",
    },
    {
      title: "Total Orders",
      value: "752",
      change: "+8.4%",
      note: "Compared to last period",
      icon: ShoppingBag,
      color: "blue",
      trend: "up",
    },
    {
      title: "Total Customers",
      value: "486",
      change: "+6.2%",
      note: "Compared to last period",
      icon: Users,
      color: "purple",
      trend: "up",
    },
    {
      title: "Total Farmers",
      value: "128",
      change: "+4.5%",
      note: "Compared to last period",
      icon: Sprout,
      color: "orange",
      trend: "up",
    },
  ];

  const filteredTransactions = useMemo(() => {
    return recentTransactions.filter((transaction) => {
      const matchesSearch =
        transaction.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        transaction.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
        transaction.product.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesType =
        reportType === "All Reports" ||
        transaction.status === reportType ||
        transaction.payment === reportType;

      return matchesSearch && matchesType;
    });
  }, [searchTerm, reportType]);

  const maxSales = Math.max(...monthlySales.map((item) => item.sales));

  const handleExport = () => {
    const headers = ["Order ID", "Customer", "Product", "Date", "Amount", "Payment", "Status"];
    const rows = filteredTransactions.map((item) => [
      item.id,
      item.customer,
      item.product,
      item.date,
      item.amount,
      item.payment,
      item.status,
    ]);

    const csvContent = [
      headers.join(","),
      ...rows.map((row) =>
        row.map((value) => `"${String(value).replace(/"/g, '""')}"`).join(",")
      ),
    ].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "krishiconnect-report.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    localStorage.removeItem("adminEmail");
    window.location.href = "/admin-login";
  };

  return (
    <div className="ar-layout">
      {/* Sidebar */}
      <aside className="ar-sidebar">
        <div className="ar-brand">
          <div className="ar-brand-icon">
            <Leaf size={25} />
          </div>
          <div>
            <h2>KrishiConnect</h2>
            <span>ADMIN PORTAL</span>
          </div>
        </div>

        <div className="ar-sidebar-label">MAIN MENU</div>

        <nav className="ar-navigation">
          <Link to="/admin-dashboard" className="ar-nav-item">
            <LayoutDashboard size={19} />
            <span>Dashboard</span>
          </Link>

          <Link to="/admin/farmers" className="ar-nav-item">
            <Sprout size={19} />
            <span>Farmers</span>
          </Link>

          <Link to="/admin/customers" className="ar-nav-item">
            <Users size={19} />
            <span>Customers</span>
          </Link>

          <Link to="/admin/products" className="ar-nav-item">
            <Package size={19} />
            <span>Products</span>
          </Link>

          <Link to="/admin/orders" className="ar-nav-item">
            <ShoppingCart size={19} />
            <span>Orders</span>
          </Link>

          <Link to="/admin/reports" className="ar-nav-item ar-nav-active">
            <BarChart3 size={19} />
            <span>Reports</span>
          </Link>

          <Link to="/admin/settings" className="ar-nav-item">
            <Settings size={19} />
            <span>Settings</span>
          </Link>
        </nav>

        <div className="ar-sidebar-bottom">
          <div className="ar-admin-profile">
            <div className="ar-avatar">A</div>
            <div className="ar-admin-info">
              <strong>Administrator</strong>
              <span>Super Admin</span>
            </div>
          </div>

          <button className="ar-logout-btn" onClick={handleLogout}>
            <LogOut size={17} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="ar-main">
        <header className="ar-topbar">
          <div>
            <p className="ar-topbar-label">ADMINISTRATION / REPORTS</p>
            <h2>Reports & Analytics</h2>
          </div>

          <div className="ar-topbar-actions">
            <button className="ar-notification-btn" title="Notifications">
              <Bell size={19} />
              <span></span>
            </button>
            <div className="ar-top-admin">
              <div className="ar-top-avatar">A</div>
              <div>
                <strong>Administrator</strong>
                <span>Super Admin</span>
              </div>
            </div>
          </div>
        </header>

        <div className="ar-content">
          {/* Page Heading */}
          <section className="ar-page-heading">
            <div>
              <h1>Reports Overview</h1>
              <p>Monitor sales, orders and marketplace performance.</p>
            </div>

            <div className="ar-heading-actions">
              <div className="ar-date-select">
                <CalendarDays size={17} />
                <select
                  value={dateFilter}
                  onChange={(e) => setDateFilter(e.target.value)}
                >
                  <option>This Year</option>
                  <option>This Month</option>
                  <option>This Week</option>
                  <option>Today</option>
                </select>
                <ChevronDown size={15} />
              </div>

              <button className="ar-export-btn" onClick={handleExport}>
                <Download size={17} />
                Export Report
              </button>
            </div>
          </section>

          {/* Statistics */}
          <section className="ar-stats-grid">
            {stats.map((stat) => {
              const Icon = stat.icon;

              return (
                <div className="ar-stat-card" key={stat.title}>
                  <div className="ar-stat-top">
                    <div className={`ar-stat-icon ar-icon-${stat.color}`}>
                      <Icon size={21} />
                    </div>
                    <span className="ar-stat-change">
                      <ArrowUpRight size={14} />
                      {stat.change}
                    </span>
                  </div>

                  <p>{stat.title}</p>
                  <h3>{stat.value}</h3>
                  <small>{stat.note}</small>
                </div>
              );
            })}
          </section>

          {/* Charts */}
          <section className="ar-chart-grid">
            <div className="ar-panel ar-sales-panel">
              <div className="ar-panel-heading">
                <div>
                  <h3>Sales Overview</h3>
                  <p>Monthly revenue performance</p>
                </div>
                <div className="ar-chart-legend">
                  <span></span> Sales
                </div>
              </div>

              <div className="ar-sales-summary">
                <h2>₹8,89,000</h2>
                <span>
                  <TrendingUp size={15} /> 12.8% growth
                </span>
              </div>

              <div className="ar-chart">
                <div className="ar-y-labels">
                  <span>₹1.5L</span>
                  <span>₹1.0L</span>
                  <span>₹50K</span>
                  <span>₹0</span>
                </div>

                <div className="ar-chart-bars">
                  {monthlySales.map((item) => (
                    <div className="ar-chart-column" key={item.month}>
                      <div className="ar-bar-track">
                        <div
                          className="ar-bar"
                          style={{
                            height: `${(item.sales / maxSales) * 100}%`,
                          }}
                          title={`${item.month}: ₹${item.sales.toLocaleString("en-IN")}`}
                        ></div>
                      </div>
                      <span>{item.month}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="ar-panel ar-order-panel">
              <div className="ar-panel-heading">
                <div>
                  <h3>Order Summary</h3>
                  <p>Marketplace order status</p>
                </div>
                <div className="ar-order-icon">
                  <ShoppingCart size={19} />
                </div>
              </div>

              <div className="ar-order-total">
                <h2>752</h2>
                <span>Total Orders</span>
              </div>

              <div className="ar-order-progress">
                <div className="ar-progress-line">
                  <span className="ar-progress-delivered"></span>
                  <span className="ar-progress-processing"></span>
                  <span className="ar-progress-pending"></span>
                  <span className="ar-progress-cancelled"></span>
                </div>

                <div className="ar-order-status-list">
                  <div>
                    <span className="ar-dot ar-dot-delivered"></span>
                    <span>Delivered</span>
                    <strong>482</strong>
                  </div>
                  <div>
                    <span className="ar-dot ar-dot-processing"></span>
                    <span>Processing</span>
                    <strong>142</strong>
                  </div>
                  <div>
                    <span className="ar-dot ar-dot-pending"></span>
                    <span>Pending</span>
                    <strong>86</strong>
                  </div>
                  <div>
                    <span className="ar-dot ar-dot-cancelled"></span>
                    <span>Cancelled</span>
                    <strong>42</strong>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Top Products */}
          <section className="ar-panel ar-products-panel">
            <div className="ar-panel-heading">
              <div>
                <h3>Top Selling Products</h3>
                <p>Best performing products on KrishiConnect</p>
              </div>
              <span className="ar-panel-tag">Top 5 Products</span>
            </div>

            <div className="ar-products-table-wrap">
              <table className="ar-products-table">
                <thead>
                  <tr>
                    <th>PRODUCT</th>
                    <th>CATEGORY</th>
                    <th>UNITS SOLD</th>
                    <th>REVENUE</th>
                    <th>PERFORMANCE</th>
                  </tr>
                </thead>

                <tbody>
                  {topProducts.map((product, index) => (
                    <tr key={product.name}>
                      <td>
                        <div className="ar-product-name">
                          <span>{index + 1}</span>
                          <strong>{product.name}</strong>
                        </div>
                      </td>
                      <td>{product.category}</td>
                      <td>{product.sold} units</td>
                      <td className="ar-revenue">
                        ₹{product.revenue.toLocaleString("en-IN")}
                      </td>
                      <td>
                        <div className="ar-performance">
                          <div>
                            <span style={{ width: `${product.percent}%` }}></span>
                          </div>
                          <small>{product.percent}%</small>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Recent Transactions */}
          <section className="ar-panel ar-transactions-panel">
            <div className="ar-panel-heading ar-transaction-heading">
              <div>
                <h3>Recent Transactions</h3>
                <p>Latest customer orders and payments</p>
              </div>
              <button className="ar-export-small" onClick={handleExport}>
                <FileSpreadsheet size={16} />
                Export CSV
              </button>
            </div>

            <div className="ar-transaction-toolbar">
              <div className="ar-search-box">
                <Search size={17} />
                <input
                  type="text"
                  placeholder="Search order, customer or product..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>

              <select
                className="ar-report-filter"
                value={reportType}
                onChange={(e) => setReportType(e.target.value)}
              >
                <option>All Reports</option>
                <option>Delivered</option>
                <option>Processing</option>
                <option>Shipped</option>
                <option>Pending</option>
                <option>Paid</option>
              </select>
            </div>

            <div className="ar-transactions-table-wrap">
              <table className="ar-transactions-table">
                <thead>
                  <tr>
                    <th>ORDER ID</th>
                    <th>CUSTOMER</th>
                    <th>PRODUCT</th>
                    <th>DATE</th>
                    <th>AMOUNT</th>
                    <th>PAYMENT</th>
                    <th>STATUS</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredTransactions.length > 0 ? (
                    filteredTransactions.map((transaction) => (
                      <tr key={transaction.id}>
                        <td className="ar-order-id">{transaction.id}</td>
                        <td>{transaction.customer}</td>
                        <td>{transaction.product}</td>
                        <td>{transaction.date}</td>
                        <td className="ar-revenue">
                          ₹{transaction.amount.toLocaleString("en-IN")}
                        </td>
                        <td>
                          <span className={`ar-payment-badge ${transaction.payment === "Paid" ? "ar-paid" : "ar-unpaid"}`}>
                            {transaction.payment}
                          </span>
                        </td>
                        <td>
                          <span className={`ar-status-badge ar-status-${transaction.status.toLowerCase()}`}>
                            {transaction.status}
                          </span>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="7" className="ar-empty-state">
                        No transactions found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <div className="ar-table-footer">
              Showing {filteredTransactions.length} of {recentTransactions.length} transactions
            </div>
          </section>

          <footer className="ar-footer">
            © 2026 KrishiConnect Admin Panel. All Rights Reserved.
          </footer>
        </div>
      </main>
    </div>
  );
}

export default AdminReports;
