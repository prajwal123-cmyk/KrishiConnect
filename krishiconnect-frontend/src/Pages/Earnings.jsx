
import { Link, useNavigate } from 'react-router-dom'
import { API_BASE } from "../config"
import { useEffect, useState } from 'react'
import './Dashboard.css'
import './Earnings.css'

function Earnings() {
  const navigate = useNavigate()

  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const farmerId = localStorage.getItem('farmerId')
  const farmerToken = localStorage.getItem('farmerToken')

  useEffect(() => {
    const fetchEarnings = async () => {
      try {
        if (!farmerId || !farmerToken) {
          throw new Error('Please login again.')
        }

        const response = await fetch(
          `${API_BASE}/api/orders/farmer/${farmerId}`,
          {
            method: 'GET',
            headers: {
              'Authorization': `Bearer ${farmerToken}`,
              'Content-Type': 'application/json'
            }
          }
        )

        if (!response.ok) {
          throw new Error(`Unable to fetch earnings data: ${response.status}`)
        }

        const data = await response.json()
        setOrders(data)

      } catch (err) {
        console.error('Earnings fetching error:', err)
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchEarnings()
  }, [farmerId, farmerToken])

  const deliveredOrders = orders.filter(
    order => order.status === 'DELIVERED'
  )

  const totalEarnings = deliveredOrders.reduce(
    (total, order) => total + Number(order.totalAmount || 0),
    0
  )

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
          <Link to="/dashboard">🏠 Dashboard</Link>
          <Link to="/dashboard/products">🥬 My Products</Link>
          <Link to="/dashboard/add-product">➕ Add Product</Link>
          <Link to="/dashboard/orders">📦 My Orders</Link>
          <Link to="/dashboard/earnings" className="active">
            💰 Earnings
          </Link>
          <Link to="/dashboard/profile">👤 My Profile</Link>
        </div>

        <button className="logout-link" onClick={handleLogout}>
          🚪 Logout
        </button>
      </aside>

      <main className="dashboard-main earnings-main">

        <header className="earnings-header">
          <div>
            <span>FARMER FINANCE</span>
            <h1>My Earnings 💰</h1>
            <p>Track your delivered product sales.</p>
          </div>

          <div className="earnings-user">
            👨‍🌾 {localStorage.getItem('farmerName') || 'Farmer'}
          </div>
        </header>

        <section className="earnings-banner">
          <div>
            <span>YOUR BUSINESS PERFORMANCE</span>
            <h2>Grow your farm business! 🌱</h2>
            <p>Your delivered order value at a glance.</p>
          </div>
          <div className="earnings-banner-icon">💹</div>
        </section>

        {loading ? (
          <div className="earnings-message">
            Loading earnings...
          </div>
        ) : error ? (
          <div className="earnings-message">
            ⚠️ {error}
          </div>
        ) : (
          <>
            <section className="earnings-stats">

              <div className="earnings-stat-card">
                <span>💰</span>
                <p>Total Delivered Sales</p>
                <h2>
                  ₹{totalEarnings.toLocaleString('en-IN', {
                    minimumFractionDigits: 2
                  })}
                </h2>
              </div>

              <div className="earnings-stat-card">
                <span>📦</span>
                <p>Delivered Orders</p>
                <h2>{deliveredOrders.length}</h2>
              </div>

              <div className="earnings-stat-card">
                <span>🧾</span>
                <p>Average Order Value</p>
                <h2>
                  ₹{deliveredOrders.length
                    ? (totalEarnings / deliveredOrders.length).toFixed(2)
                    : '0.00'}
                </h2>
              </div>

            </section>

            <section className="earnings-history">
              <div className="earnings-history-heading">
                <h2>Sales History</h2>
                <span>Delivered Orders Only</span>
              </div>

              {deliveredOrders.length === 0 ? (
                <div className="earnings-empty">
                  <div>📊</div>
                  <h3>No delivered sales yet</h3>
                  <p>Your delivered orders will appear here.</p>
                </div>
              ) : (
                <div className="earnings-table-wrapper">
                  <table className="earnings-table">
                    <thead>
                      <tr>
                        <th>Order ID</th>
                        <th>Customer</th>
                        <th>Product</th>
                        <th>Quantity</th>
                        <th>Amount</th>
                        <th>Date</th>
                      </tr>
                    </thead>

                    <tbody>
                      {deliveredOrders.map(order => (
                        <tr key={order.orderId}>
                          <td>#{order.orderId}</td>
                          <td>{order.customerName}</td>
                          <td>{order.productName}</td>
                          <td>{order.quantity} {order.unit}</td>
                          <td>
                            ₹{Number(order.totalAmount).toLocaleString('en-IN')}
                          </td>
                          <td>
                            {order.orderDate
                              ? new Date(order.orderDate).toLocaleDateString('en-IN')
                              : 'N/A'}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>

            <p className="earnings-note">
              Note: These figures represent delivered order sales value,
              not verified payments or net profit.
            </p>
          </>
        )}

        <footer className="earnings-footer">
          © 2026 KrishiConnect | Connecting Farmers. Delivering Freshness.
        </footer>

      </main>
    </div>
  )
}

export default Earnings
