
import { useEffect, useState } from 'react'
import { API_BASE } from "../config"
import { Link, useNavigate } from 'react-router-dom'
import './Dashboard.css'

function Dashboard() {
  const navigate = useNavigate()

  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  const farmerId = localStorage.getItem('farmerId')
  const farmerName = localStorage.getItem('farmerName') || 'Farmer'
  const farmerToken = localStorage.getItem('farmerToken')

  useEffect(() => {
    const fetchProducts = async () => {
      if (!farmerId || !farmerToken) {
        setLoading(false)
        return
      }

      try {
        const response = await fetch(
          `${API_BASE}/api/products/farmer/${farmerId}`,
          {
            method: 'GET',
            headers: {
              'Authorization': `Bearer ${farmerToken}`,
              'Content-Type': 'application/json'
            }
          }
        )

        if (!response.ok) {
          throw new Error(`Failed to fetch products: ${response.status}`)
        }

        const data = await response.json()
        setProducts(data)

      } catch (error) {
        console.error('Product fetching error:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchProducts()
  }, [farmerId, farmerToken])

  const handleLogout = () => {
    localStorage.removeItem('farmerId')
    localStorage.removeItem('farmerName')
    localStorage.removeItem('farmerEmail')
    localStorage.removeItem('farmerToken')
    navigate('/')
  }

  return (
    <div className="dashboard-page">

      <aside className="dashboard-sidebar">
        <h2>🌾 KrishiConnect</h2>

        <div className="sidebar-links">
          <Link to="/dashboard" className="active">🏠 Dashboard</Link>
          <Link to="/dashboard/products">🥬 My Products</Link>
          <Link to="/dashboard/add-product">➕ Add Product</Link>
          <Link to="/dashboard/orders">📦 My Orders</Link>
          <Link to="/dashboard/earnings">💰 Earnings</Link>
          <Link to="/dashboard/profile">👤 My Profile</Link>
        </div>

        <button type="button" className="logout-link" onClick={handleLogout}>
          🚪 Logout
        </button>
      </aside>

      <main className="dashboard-main">

        <header className="dashboard-header">
          <div>
            <h1>Farmer Dashboard</h1>
            <p>Manage your farm and grow your business.</p>
          </div>

          <div className="farmer-avatar">
            👨‍🌾 {farmerName}
          </div>
        </header>

        <section className="dashboard-welcome">
          <div>
            <h2>Welcome, {farmerName}! 🌱</h2>
            <p>
              Sell your fresh farm products directly to customers.
              Let's grow your farming business together.
            </p>
          </div>

          <span>🚜</span>
        </section>

        <section className="dashboard-stats">

          <div className="stat-card">
            <span>🥬</span>
            <p>Total Products</p>
            <h2>{loading ? 'Loading...' : products.length}</h2>
          </div>

          <div className="stat-card">
            <span>📦</span>
            <p>Total Orders</p>
            <h2>0</h2>
          </div>

          <div className="stat-card">
            <span>💰</span>
            <p>Total Earnings</p>
            <h2>₹0</h2>
          </div>

          <div className="stat-card">
            <span>⭐</span>
            <p>Customer Rating</p>
            <h2>New</h2>
          </div>

        </section>

        <section className="dashboard-content">

          <div className="dashboard-panel">
            <h2>Quick Actions</h2>

            <div className="quick-actions">
              <button type="button" onClick={() => navigate('/dashboard/add-product')}>
                ➕ Add New Product
              </button>

              <button type="button" onClick={() => navigate('/dashboard/products')}>
                🥬 View My Products
              </button>

              <button type="button" onClick={() => navigate('/dashboard/orders')}>
                📦 Manage Orders
              </button>

              <button type="button" onClick={() => navigate('/dashboard/profile')}>
                👤 Update Profile
              </button>
            </div>
          </div>

          <div className="dashboard-panel">
            <h2>Getting Started</h2>

            <div className="getting-started">
              <p>🌱 Complete your farmer profile</p>
              <p>🥕 Add your first farm product</p>
              <p>📦 Start receiving customer orders</p>
              <p>💰 Grow your farming business</p>
            </div>
          </div>

        </section>

        <footer className="dashboard-footer">
          © 2026 KrishiConnect | Connecting Farmers. Delivering Freshness.
        </footer>

      </main>
    </div>
  )
}

export default Dashboard
