
import React, { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Users,
  Package,
  ShoppingCart,
  BarChart3,
  Settings,
  LogOut,
  Search,
  Eye,
  X,
  ChevronLeft,
  ChevronRight,
  TrendingUp,
  Boxes,
  IndianRupee,
  LayoutGrid,
  LayoutDashboard,
  Sprout,
} from "lucide-react";
import "./AdminProducts.css";

const sampleProducts = [
  {
    id: 1,
    name: "Fresh Tomatoes",
    farmer: "Amit Sharma",
    email: "amit.sharma@gmail.com",
    category: "Vegetables",
    price: 30,
    stock: 120,
    status: "Active",
    image: "🍅",
    location: "Pune, Maharashtra",
    description: "Fresh farm-grown red tomatoes.",
  },
  {
    id: 2,
    name: "Organic Wheat",
    farmer: "Rahul Patil",
    email: "rahul.patil@gmail.com",
    category: "Grains",
    price: 45,
    stock: 85,
    status: "Active",
    image: "🌾",
    location: "Nashik, Maharashtra",
    description: "High-quality wheat harvested from local farms.",
  },
  {
    id: 3,
    name: "Alphonso Mango",
    farmer: "Suresh Jadhav",
    email: "suresh.j@gmail.com",
    category: "Fruits",
    price: 180,
    stock: 0,
    status: "Out of Stock",
    image: "🥭",
    location: "Ratnagiri, Maharashtra",
    description: "Naturally ripened Alphonso mangoes.",
  },
  {
    id: 4,
    name: "Fresh Spinach",
    farmer: "Priya Deshmukh",
    email: "priya.d@gmail.com",
    category: "Vegetables",
    price: 25,
    stock: 60,
    status: "Active",
    image: "🥬",
    location: "Pune, Maharashtra",
    description: "Fresh green spinach leaves.",
  },
  {
    id: 5,
    name: "Basmati Rice",
    farmer: "Kiran More",
    email: "kiran.more@gmail.com",
    category: "Grains",
    price: 90,
    stock: 42,
    status: "Pending",
    image: "🍚",
    location: "Kolhapur, Maharashtra",
    description: "Premium long-grain basmati rice.",
  },
  {
    id: 6,
    name: "Fresh Bananas",
    farmer: "Neha Kulkarni",
    email: "neha.k@gmail.com",
    category: "Fruits",
    price: 50,
    stock: 95,
    status: "Active",
    image: "🍌",
    location: "Jalgaon, Maharashtra",
    description: "Fresh and naturally ripened bananas.",
  },
  {
    id: 7,
    name: "Red Onions",
    farmer: "Vikas Pawar",
    email: "vikas.p@gmail.com",
    category: "Vegetables",
    price: 35,
    stock: 150,
    status: "Active",
    image: "🧅",
    location: "Nashik, Maharashtra",
    description: "Farm-fresh red onions.",
  },
  {
    id: 8,
    name: "Groundnut",
    farmer: "Ramesh Shinde",
    email: "ramesh.s@gmail.com",
    category: "Other",
    price: 110,
    stock: 28,
    status: "Pending",
    image: "🥜",
    location: "Satara, Maharashtra",
    description: "Quality groundnuts from local farms.",
  },
];

const AdminProducts = () => {
  const navigate = useNavigate();

  const [products] = useState(sampleProducts);
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const productsPerPage = 5;

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const search = searchTerm.toLowerCase();

      const matchesSearch =
        product.name.toLowerCase().includes(search) ||
        product.farmer.toLowerCase().includes(search) ||
        product.category.toLowerCase().includes(search);

      const matchesCategory =
        categoryFilter === "All" || product.category === categoryFilter;

      const matchesStatus =
        statusFilter === "All" || product.status === statusFilter;

      return matchesSearch && matchesCategory && matchesStatus;
    });
  }, [products, searchTerm, categoryFilter, statusFilter]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredProducts.length / productsPerPage)
  );

  const startIndex = (currentPage - 1) * productsPerPage;

  const currentProducts = filteredProducts.slice(
    startIndex,
    startIndex + productsPerPage
  );

  const activeProducts = products.filter(
    (product) => product.status === "Active"
  ).length;

  const pendingProducts = products.filter(
    (product) => product.status === "Pending"
  ).length;

  const outOfStockProducts = products.filter(
    (product) => product.stock === 0
  ).length;

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    localStorage.removeItem("adminEmail");
    navigate("/admin-login");
  };

  const handleSearch = (value) => {
    setSearchTerm(value);
    setCurrentPage(1);
  };

  const handleCategoryChange = (value) => {
    setCategoryFilter(value);
    setCurrentPage(1);
  };

  const handleStatusChange = (value) => {
    setStatusFilter(value);
    setCurrentPage(1);
  };

  const getStatusClass = (status) => {
    if (status === "Active") return "ap-status-active";
    if (status === "Pending") return "ap-status-pending";
    return "ap-status-out";
  };

  return (
    <div className="ap-layout">

      {/* SIDEBAR */}
      <aside className="ap-sidebar">

        <div className="ap-brand">
          <div className="ap-brand-icon">K</div>
          <div>
            <h2>KrishiConnect</h2>
            <span>ADMIN PORTAL</span>
          </div>
        </div>

        <div className="ap-menu-heading">MAIN MENU</div>

        {/* COMPLETE ADMIN NAVIGATION */}
        <nav className="ap-navigation">

          <Link to="/admin-dashboard" className="ap-nav-item">
            <LayoutDashboard size={19} />
            <span>Dashboard</span>
          </Link>

          <Link to="/admin/farmers" className="ap-nav-item">
            <Sprout size={19} />
            <span>Farmers</span>
          </Link>

          <Link to="/admin/customers" className="ap-nav-item">
            <Users size={19} />
            <span>Customers</span>
          </Link>

          <Link
            to="/admin/products"
            className="ap-nav-item ap-nav-active"
          >
            <Package size={19} />
            <span>Products</span>
          </Link>

          <Link to="/admin/orders" className="ap-nav-item">
            <ShoppingCart size={19} />
            <span>Orders</span>
          </Link>

          <Link to="/admin/reports" className="ap-nav-item">
            <BarChart3 size={19} />
            <span>Reports</span>
          </Link>

          <Link to="/admin/settings" className="ap-nav-item">
            <Settings size={19} />
            <span>Settings</span>
          </Link>

        </nav>

        <div className="ap-sidebar-bottom">

          <div className="ap-admin-profile">
            <div className="ap-admin-avatar">A</div>

            <div className="ap-admin-info">
              <strong>Administrator</strong>
              <span>Super Admin</span>
            </div>
          </div>

          <button className="ap-logout-btn" onClick={handleLogout}>
            <LogOut size={18} />
            <span>Logout</span>
          </button>

        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="ap-main">

        <header className="ap-topbar">
          <div>
            <p className="ap-breadcrumb">Admin Portal / Management</p>
            <h1>Product Management</h1>
          </div>

          <div className="ap-topbar-right">
            <div className="ap-portal-status">
              <span className="ap-online-dot"></span>
              Admin Portal
            </div>

            <div className="ap-top-avatar">A</div>
          </div>
        </header>

        <section className="ap-content">

          {/* PAGE INTRO */}
          <div className="ap-page-intro">
            <div>
              <h2>Products Overview</h2>
              <p>
                Monitor and manage all products listed by farmers on
                KrishiConnect.
              </p>
            </div>

            <div className="ap-total-label">
              <LayoutGrid size={17} />
              <span>{products.length} Listed Products</span>
            </div>
          </div>

          {/* STATISTICS */}
          <div className="ap-stats-grid">

            <div className="ap-stat-card">
              <div className="ap-stat-top">
                <div className="ap-stat-icon ap-icon-green">
                  <Package size={22} />
                </div>

                <span className="ap-stat-trend">
                  <TrendingUp size={14} /> Overview
                </span>
              </div>

              <p>Total Products</p>
              <h3>{products.length}</h3>

              <span className="ap-stat-description">
                Products listed on platform
              </span>
            </div>

            <div className="ap-stat-card">
              <div className="ap-stat-top">
                <div className="ap-stat-icon ap-icon-blue">
                  <Boxes size={22} />
                </div>

                <span className="ap-stat-tag">Published</span>
              </div>

              <p>Active Products</p>
              <h3>{activeProducts}</h3>

              <span className="ap-stat-description">
                Currently available listings
              </span>
            </div>

            <div className="ap-stat-card">
              <div className="ap-stat-top">
                <div className="ap-stat-icon ap-icon-orange">
                  <IndianRupee size={22} />
                </div>

                <span className="ap-stat-tag">Review</span>
              </div>

              <p>Pending Approval</p>
              <h3>{pendingProducts}</h3>

              <span className="ap-stat-description">
                Waiting for admin review
              </span>
            </div>

            <div className="ap-stat-card">
              <div className="ap-stat-top">
                <div className="ap-stat-icon ap-icon-red">
                  <ShoppingCart size={22} />
                </div>

                <span className="ap-stat-tag">Inventory</span>
              </div>

              <p>Out of Stock</p>
              <h3>{outOfStockProducts}</h3>

              <span className="ap-stat-description">
                Products with zero stock
              </span>
            </div>

          </div>

          {/* PRODUCTS TABLE */}
          <section className="ap-table-card">

            <div className="ap-table-heading">
              <div>
                <h2>All Products</h2>
                <p>View and monitor farmer product listings.</p>
              </div>

              <span className="ap-record-count">
                {filteredProducts.length} Records
              </span>
            </div>

            {/* FILTERS */}
            <div className="ap-filter-bar">

              <div className="ap-search-box">
                <Search size={19} />

                <input
                  type="text"
                  placeholder="Search product, farmer or category..."
                  value={searchTerm}
                  onChange={(e) => handleSearch(e.target.value)}
                />

                {searchTerm && (
                  <button
                    type="button"
                    className="ap-clear-search"
                    onClick={() => handleSearch("")}
                    aria-label="Clear search"
                  >
                    <X size={16} />
                  </button>
                )}
              </div>

              <select
                value={categoryFilter}
                onChange={(e) => handleCategoryChange(e.target.value)}
                aria-label="Filter by category"
              >
                <option value="All">All Categories</option>
                <option value="Vegetables">Vegetables</option>
                <option value="Fruits">Fruits</option>
                <option value="Grains">Grains</option>
                <option value="Other">Other</option>
              </select>

              <select
                value={statusFilter}
                onChange={(e) => handleStatusChange(e.target.value)}
                aria-label="Filter by status"
              >
                <option value="All">All Status</option>
                <option value="Active">Active</option>
                <option value="Pending">Pending</option>
                <option value="Out of Stock">Out of Stock</option>
              </select>

            </div>

            {/* TABLE */}
            <div className="ap-table-wrapper">
              <table className="ap-products-table">

                <thead>
                  <tr>
                    <th>PRODUCT</th>
                    <th>FARMER DETAILS</th>
                    <th>CATEGORY</th>
                    <th>PRICE</th>
                    <th>STOCK</th>
                    <th>STATUS</th>
                    <th>ACTION</th>
                  </tr>
                </thead>

                <tbody>
                  {currentProducts.length > 0 ? (
                    currentProducts.map((product) => (
                      <tr key={product.id}>

                        <td>
                          <div className="ap-product-cell">
                            <div className="ap-product-image">
                              {product.image}
                            </div>

                            <div>
                              <strong>{product.name}</strong>
                              <span>Product ID: #{product.id}</span>
                            </div>
                          </div>
                        </td>

                        <td>
                          <div className="ap-farmer-cell">
                            <strong>{product.farmer}</strong>
                            <span>{product.email}</span>
                          </div>
                        </td>

                        <td>
                          <span className="ap-category-label">
                            {product.category}
                          </span>
                        </td>

                        <td>
                          <strong className="ap-price">
                            ₹{product.price}
                            <small> / kg</small>
                          </strong>
                        </td>

                        <td>
                          <span
                            className={
                              product.stock === 0
                                ? "ap-stock-empty"
                                : "ap-stock-value"
                            }
                          >
                            {product.stock} kg
                          </span>
                        </td>

                        <td>
                          <span
                            className={`ap-status ${getStatusClass(
                              product.status
                            )}`}
                          >
                            <span></span>
                            {product.status}
                          </span>
                        </td>

                        <td>
                          <button
                            className="ap-view-btn"
                            onClick={() => setSelectedProduct(product)}
                            title="View product details"
                          >
                            <Eye size={17} />
                            View
                          </button>
                        </td>

                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="7">
                        <div className="ap-empty-state">
                          <Package size={34} />
                          <strong>No products found</strong>
                          <span>
                            Try changing your search or filter selection.
                          </span>
                        </div>
                      </td>
                    </tr>
                  )}
                </tbody>

              </table>
            </div>

            {/* PAGINATION */}
            <div className="ap-pagination">

              <span>
                Showing{" "}
                {filteredProducts.length === 0 ? 0 : startIndex + 1} to{" "}
                {Math.min(
                  startIndex + productsPerPage,
                  filteredProducts.length
                )}{" "}
                of {filteredProducts.length} products
              </span>

              <div className="ap-page-controls">

                <button
                  onClick={() =>
                    setCurrentPage((page) => Math.max(1, page - 1))
                  }
                  disabled={currentPage === 1}
                  aria-label="Previous page"
                >
                  <ChevronLeft size={18} />
                </button>

                <span>
                  Page <strong>{currentPage}</strong> of {totalPages}
                </span>

                <button
                  onClick={() =>
                    setCurrentPage((page) =>
                      Math.min(totalPages, page + 1)
                    )
                  }
                  disabled={currentPage === totalPages}
                  aria-label="Next page"
                >
                  <ChevronRight size={18} />
                </button>

              </div>
            </div>

          </section>
        </section>
      </main>

      {/* PRODUCT DETAILS MODAL */}
      {selectedProduct && (
        <div
          className="ap-modal-overlay"
          onClick={() => setSelectedProduct(null)}
        >
          <div
            className="ap-product-modal"
            onClick={(e) => e.stopPropagation()}
          >

            <div className="ap-modal-header">
              <div>
                <span>PRODUCT INFORMATION</span>
                <h2>Product Details</h2>
              </div>

              <button
                onClick={() => setSelectedProduct(null)}
                aria-label="Close product details"
              >
                <X size={21} />
              </button>
            </div>

            <div className="ap-modal-product">
              <div className="ap-modal-product-image">
                {selectedProduct.image}
              </div>

              <div>
                <h3>{selectedProduct.name}</h3>
                <span>Product ID: #{selectedProduct.id}</span>

                <div
                  className={`ap-status ${getStatusClass(
                    selectedProduct.status
                  )}`}
                >
                  <span></span>
                  {selectedProduct.status}
                </div>
              </div>
            </div>

            <div className="ap-detail-grid">

              <div className="ap-detail-item">
                <span>Farmer Name</span>
                <strong>{selectedProduct.farmer}</strong>
              </div>

              <div className="ap-detail-item">
                <span>Category</span>
                <strong>{selectedProduct.category}</strong>
              </div>

              <div className="ap-detail-item">
                <span>Price</span>
                <strong>₹{selectedProduct.price} / kg</strong>
              </div>

              <div className="ap-detail-item">
                <span>Available Stock</span>
                <strong>{selectedProduct.stock} kg</strong>
              </div>

              <div className="ap-detail-item ap-detail-full">
                <span>Farmer Email</span>
                <strong>{selectedProduct.email}</strong>
              </div>

              <div className="ap-detail-item ap-detail-full">
                <span>Location</span>
                <strong>{selectedProduct.location}</strong>
              </div>

              <div className="ap-detail-item ap-detail-full">
                <span>Description</span>
                <strong>{selectedProduct.description}</strong>
              </div>

            </div>

            <button
              className="ap-modal-close-btn"
              onClick={() => setSelectedProduct(null)}
            >
              Close Details
            </button>

          </div>
        </div>
      )}

    </div>
  );
};

export default AdminProducts;
