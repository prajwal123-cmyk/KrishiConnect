
import './App.css'
import { Routes, Route, Link } from 'react-router-dom'

import Login from './Pages/Login.jsx'
import Register from './Pages/Register.jsx'
import Dashboard from './Pages/Dashboard.jsx'
import MyProducts from './Pages/MyProducts.jsx'
import AddProduct from './Pages/AddProduct.jsx'
import Profile from './Pages/Profile.jsx'
import Orders from './Pages/Orders.jsx'
import Earnings from './Pages/Earnings.jsx'

import CustomerMarketplace from './Pages/CustomerMarketplace.jsx'
import CustomerMyOrders from './Pages/CustomerMyOrders.jsx'
import CustomerLogin from './Pages/CustomerLogin.jsx'
import CustomerRegister from './Pages/CustomerRegister.jsx'

// Admin Pages
import AdminLogin from './Pages/AdminLogin.jsx'
import AdminDashboard from './Pages/AdminDashboard.jsx'
import AdminFarmers from './Pages/AdminFarmers.jsx'
import AdminCustomers from './Pages/AdminCustomers.jsx'
import AdminProducts from './Pages/AdminProducts.jsx'
import AdminOrders from './Pages/AdminOrders.jsx'
import AdminReports from './Pages/AdminReports.jsx'
import AdminSettings from './Pages/AdminSettings.jsx'

function Home() {
  const products = [
    {
      name: 'Fresh Tomatoes',
      category: 'Vegetables',
      price: '₹30 / kg',
      image: 'https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=500'
    },
    {
      name: 'Fresh Apples',
      category: 'Fruits',
      price: '₹120 / kg',
      image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=500'
    },
    {
      name: 'Organic Carrots',
      category: 'Vegetables',
      price: '₹40 / kg',
      image: 'https://images.unsplash.com/photo-1445282768818-728615cc910a?w=500'
    }
  ]

  return (
    <div className="app">

      {/* NAVBAR */}
      <nav className="navbar">

        <div className="logo">
          🌾 Krishi<span>Connect</span>
        </div>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#products">Products</a>
          <a href="#about">About Us</a>
          <a href="#contact">Contact</a>
        </div>

        {/* NAVBAR BUTTONS */}
        <div className="nav-buttons">

          {/* ADMIN LOGIN BUTTON */}
          <Link to="/admin-login">
            <button className="login-btn">
              🛡 Admin Login
            </button>
          </Link>

          {/* CUSTOMER LOGIN BUTTON */}
          <Link to="/customer/login">
            <button className="login-btn">
              Customer Login
            </button>
          </Link>

          {/* CUSTOMER REGISTER BUTTON */}
          <Link to="/customer/register">
            <button className="register-btn">
              Join as Customer
            </button>
          </Link>

        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="hero-section" id="home">

        <div className="hero-content">

          <p className="tagline">
            🌱 FARM FRESH • DIRECT TO YOU
          </p>

          <h1>
            From Farmers <br />
            <span>To Your Home</span>
          </h1>

          <p className="hero-description">
            Buy fresh and organic fruits and vegetables directly
            from local farmers. Support farmers and enjoy fresh food.
          </p>

          <div className="hero-buttons">

            <Link to="/marketplace">
              <button className="shop-btn">
                Shop Fresh Products →
              </button>
            </Link>

            <Link to="/register">
              <button className="farmer-btn">
                Become a Farmer
              </button>
            </Link>

          </div>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=900"
            alt="Green agricultural farm"
          />
        </div>

      </section>

      {/* FEATURES */}
      <section className="features">

        <div className="feature">
          <h2>🌿 100%</h2>
          <p>Fresh Products</p>
        </div>

        <div className="feature">
          <h2>🚜 Direct</h2>
          <p>From Farmers</p>
        </div>

        <div className="feature">
          <h2>💚 Healthy</h2>
          <p>Organic Food</p>
        </div>

        <div className="feature">
          <h2>🚚 Easy</h2>
          <p>Delivery</p>
        </div>

      </section>

      {/* PRODUCTS SECTION */}
      <section className="products-section" id="products">

        <div className="section-heading products-heading">

          <div className="heading-content">
            <p>OUR FRESH COLLECTION</p>
            <h2>Popular Products</h2>
            <span>
              Fresh products directly from local farmers.
            </span>
          </div>

          <Link to="/marketplace" className="view-all-link">
            <button className="view-all-btn">
              View All Products <span>→</span>
            </button>
          </Link>

        </div>

        <div className="product-container">

          {products.map((product, index) => (
            <div className="product-card" key={index}>

              <img
                src={product.image}
                alt={product.name}
              />

              <div className="product-info">

                <p className="category">
                  {product.category}
                </p>

                <h3>{product.name}</h3>

                <div className="product-bottom">
                  <strong>{product.price}</strong>
                  <button>Add to Cart</button>
                </div>

              </div>

            </div>
          ))}

        </div>

      </section>

      {/* ABOUT SECTION */}
      <section className="about-section" id="about">

        <h2>Connecting Farmers with Customers</h2>

        <p>
          KrishiConnect helps farmers sell their fresh products
          directly to customers and gives everyone access to
          quality farm produce.
        </p>

      </section>

      {/* FOOTER */}
      <footer id="contact">

        <h2>🌾 KrishiConnect</h2>

        <p>Connecting Farmers. Delivering Freshness.</p>

        <p>© 2026 KrishiConnect. All Rights Reserved.</p>

      </footer>

    </div>
  )
}

function App() {
  return (
    <Routes>

      {/* HOME */}
      <Route path="/" element={<Home />} />

      {/* FARMER AUTHENTICATION */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* CUSTOMER AUTHENTICATION */}
      <Route path="/customer/login" element={<CustomerLogin />} />
      <Route path="/customer/register" element={<CustomerRegister />} />

      {/* CUSTOMER MARKETPLACE */}
      <Route path="/marketplace" element={<CustomerMarketplace />} />

      {/* CUSTOMER MY ORDERS */}
      <Route path="/customer/my-orders" element={<CustomerMyOrders />} />

      {/* FARMER DASHBOARD */}
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/dashboard/products" element={<MyProducts />} />
      <Route path="/dashboard/add-product" element={<AddProduct />} />
      <Route path="/dashboard/profile" element={<Profile />} />
      <Route path="/dashboard/orders" element={<Orders />} />
      <Route path="/dashboard/earnings" element={<Earnings />} />

      {/* ADMIN LOGIN */}
      <Route path="/admin-login" element={<AdminLogin />} />

      {/* ADMIN DASHBOARD */}
      <Route path="/admin-dashboard" element={<AdminDashboard />} />

      {/* ADMIN FARMERS */}
      <Route path="/admin/farmers" element={<AdminFarmers />} />

      {/* ADMIN CUSTOMERS */}
      <Route path="/admin/customers" element={<AdminCustomers />} />

      {/* ADMIN PRODUCTS */}
      <Route path="/admin/products" element={<AdminProducts />} />

      {/* ADMIN ORDERS */}
      <Route path="/admin/orders" element={<AdminOrders />} />

      {/* ADMIN REPORTS */}
      <Route path="/admin/reports" element={<AdminReports />} />

      {/* ADMIN SETTINGS */}
      <Route path="/admin/settings" element={<AdminSettings />} />

    </Routes>
  )
}

export default App
