
import { Link, useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import './Dashboard.css'
import './Orders.css'

function Orders() {
  const navigate = useNavigate()

  const [orders, setOrders] = useState([])
  const [activeFilter, setActiveFilter] = useState('All Orders')
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [updatingOrder, setUpdatingOrder] = useState(null)

  const farmerId = localStorage.getItem('farmerId')
  const farmerToken = localStorage.getItem('farmerToken')

  const filters = [
    'All Orders',
    'Pending',
    'Accepted',
    'Delivered',
    'Rejected'
  ]

  // Fetch farmer orders from backend
  const fetchOrders = async () => {
    try {
      setLoading(true)
      setError('')

      if (!farmerId) {
        throw new Error('Farmer login information not found. Please login again.')
      }

      if (!farmerToken) {
        throw new Error('Farmer login session expired. Please login again.')
      }

      const response = await fetch(
        `https://krishiconnect-0vv3.onrender.com/api/orders/farmer/${farmerId}`,
        {
          method: 'GET',
          headers: {
            'Authorization': `Bearer ${farmerToken}`,
            'Content-Type': 'application/json'
          }
        }
      )

      if (!response.ok) {
        if (response.status === 401 || response.status === 403) {
          throw new Error('Farmer login expired or access denied. Please login again.')
        }

        throw new Error('Unable to fetch orders. Server error: ' + response.status)
      }

      const data = await response.json()
      setOrders(Array.isArray(data) ? data : [])

    } catch (err) {
      setError(err.message || 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchOrders()
  }, [])

  // Update order status
  const updateOrderStatus = async (orderId, status) => {
    try {
      setUpdatingOrder(orderId)
      setError('')

      if (!farmerToken) {
        throw new Error('Farmer login session expired. Please login again.')
      }

      const response = await fetch(
        `https://krishiconnect-0vv3.onrender.com/api/orders/${orderId}/farmer/${farmerId}/status?status=${status}`,
        {
          method: 'PUT',
          headers: {
            'Authorization': `Bearer ${farmerToken}`,
            'Content-Type': 'application/json'
          }
        }
      )

      if (!response.ok) {
        if (response.status === 401 || response.status === 403) {
          throw new Error('You are not authorized to update this order.')
        }

        throw new Error('Unable to update order status. Server error: ' + response.status)
      }

      const updatedOrder = await response.json()

      setOrders(previousOrders =>
        previousOrders.map(order =>
          order.orderId === orderId ? updatedOrder : order
        )
      )

    } catch (err) {
      setError(err.message || 'Status update failed')
    } finally {
      setUpdatingOrder(null)
    }
  }

  // Search and filter
  const filteredOrders = orders.filter(order => {
    const matchesFilter =
      activeFilter === 'All Orders' ||
      order.status?.toUpperCase() === activeFilter.toUpperCase()

    const searchText = search.toLowerCase()

    const matchesSearch =
      order.customerName?.toLowerCase().includes(searchText) ||
      order.productName?.toLowerCase().includes(searchText) ||
      String(order.orderId).includes(searchText)

    return matchesFilter && matchesSearch
  })

  // Dashboard statistics
  const totalOrders = orders.length

  const pendingOrders = orders.filter(
    order => order.status === 'PENDING'
  ).length

  const acceptedOrders = orders.filter(
    order => order.status === 'ACCEPTED'
  ).length

  const deliveredOrders = orders.filter(
    order => order.status === 'DELIVERED'
  ).length

  const handleLogout = () => {
    localStorage.removeItem('farmerId')
    localStorage.removeItem('farmerName')
    localStorage.removeItem('farmerEmail')
    localStorage.removeItem('farmerToken')
    navigate('/')
  }

  return (
    <div className="dashboard-page">

      {/* Sidebar */}
      <aside className="dashboard-sidebar">
        <h2>🌾 KrishiConnect</h2>

        <div className="sidebar-links">
          <Link to="/dashboard">🏠 Dashboard</Link>
          <Link to="/dashboard/products">🥬 My Products</Link>
          <Link to="/dashboard/add-product">➕ Add Product</Link>
          <Link to="/dashboard/orders" className="active">
            📦 My Orders
          </Link>
          <Link to="/dashboard/earnings">💰 Earnings</Link>
          <Link to="/dashboard/profile">👤 My Profile</Link>
        </div>

        <button className="logout-link" onClick={handleLogout}>
          🚪 Logout
        </button>
      </aside>

      {/* Main Content */}
      <main className="dashboard-main orders-main">

        <header className="orders-topbar">
          <div>
            <p className="orders-eyebrow">FARMER MANAGEMENT</p>
            <h1>My Orders <span>📦</span></h1>
            <p>Track and manage all your customer orders.</p>
          </div>

          <div className="orders-user">
            👨‍🌾 {localStorage.getItem('farmerName') || 'Farmer'}
          </div>
        </header>

        {/* Welcome Banner */}
        <section className="orders-banner">
          <div>
            <span>YOUR BUSINESS AT A GLANCE</span>
            <h2>Every order matters! 🌱</h2>
            <p>
              Manage customer orders and deliver fresh farm products.
            </p>
          </div>
          <div className="orders-banner-icon">🚜</div>
        </section>

        {/* Statistics */}
        <section className="orders-stats">

          <div className="orders-stat-card">
            <div className="orders-stat-icon">📦</div>
            <p>Total Orders</p>
            <h2>{totalOrders}</h2>
            <span>All customer orders</span>
          </div>

          <div className="orders-stat-card">
            <div className="orders-stat-icon">⏳</div>
            <p>Pending Orders</p>
            <h2>{pendingOrders}</h2>
            <span>Waiting for action</span>
          </div>

          <div className="orders-stat-card">
            <div className="orders-stat-icon">✅</div>
            <p>Accepted Orders</p>
            <h2>{acceptedOrders}</h2>
            <span>Orders confirmed</span>
          </div>

          <div className="orders-stat-card">
            <div className="orders-stat-icon">🚚</div>
            <p>Delivered Orders</p>
            <h2>{deliveredOrders}</h2>
            <span>Successfully delivered</span>
          </div>

        </section>

        {/* Order Management */}
        <section className="orders-management">

          <div className="orders-section-heading">
            <div>
              <h2>Order Management</h2>
              <p>View and manage your incoming orders.</p>
            </div>
            <span className="orders-live-badge">● Live Order Overview</span>
          </div>

          {/* Search */}
          <div className="orders-toolbar">
            <div className="orders-search">
              <span>🔍</span>
              <input
                type="text"
                placeholder="Search customer or product..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>

          {/* Filters */}
          <div className="orders-filters">
            {filters.map(filter => (
              <button
                key={filter}
                className={activeFilter === filter ? 'selected' : ''}
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
              </button>
            ))}
          </div>

          {/* Loading */}
          {loading && (
            <div className="orders-empty-premium">
              <h2>Loading orders...</h2>
              <p>Please wait while we fetch your orders.</p>
            </div>
          )}

          {/* Error */}
          {!loading && error && (
            <div className="orders-empty-premium">
              <h2>⚠️ Something went wrong</h2>
              <p>{error}</p>
              <button onClick={fetchOrders}>
                Try Again
              </button>
            </div>
          )}

          {/* No Orders */}
          {!loading && !error && filteredOrders.length === 0 && (
            <div className="orders-empty-premium">
              <div className="empty-order-art">📦</div>
              <span className="empty-order-label">
                NO ORDERS FOUND
              </span>
              <h2>No customer orders found</h2>
              <p>
                No orders match your current search or filter.
              </p>

              <Link
                to="/dashboard/products"
                className="orders-view-products"
              >
                🥬 View My Products
              </Link>
            </div>
          )}

          {/* Orders List */}
          {!loading && !error && filteredOrders.map(order => (

            <div className="order-card" key={order.orderId}>

              <div className="order-card-header">
                <div>
                  <h3>Order #{order.orderId}</h3>
                  <span>
                    {order.orderDate
                      ? new Date(order.orderDate).toLocaleString('en-IN')
                      : 'Date unavailable'}
                  </span>
                </div>

                <span className={`order-status ${order.status?.toLowerCase()}`}>
                  {order.status}
                </span>
              </div>

              <div className="order-card-details">
                <p><strong>Customer:</strong> {order.customerName}</p>
                <p><strong>Email:</strong> {order.customerEmail}</p>
                <p><strong>Mobile:</strong> {order.customerMobile}</p>
                <p><strong>Product:</strong> {order.productName}</p>
                <p><strong>Category:</strong> {order.category}</p>
                <p><strong>Quantity:</strong> {order.quantity} {order.unit}</p>
                <p><strong>Unit Price:</strong> ₹{order.unitPrice}</p>
                <p><strong>Total Amount:</strong> ₹{order.totalAmount}</p>
                <p><strong>Delivery Address:</strong> {order.deliveryAddress}</p>
              </div>

              {/* Order Actions */}
              <div className="order-card-actions">

                {order.status === 'PENDING' && (
                  <>
                    <button
                      disabled={updatingOrder === order.orderId}
                      onClick={() =>
                        updateOrderStatus(order.orderId, 'ACCEPTED')
                      }
                    >
                      Accept Order
                    </button>

                    <button
                      disabled={updatingOrder === order.orderId}
                      onClick={() =>
                        updateOrderStatus(order.orderId, 'REJECTED')
                      }
                    >
                      Reject Order
                    </button>
                  </>
                )}

                {order.status === 'ACCEPTED' && (
                  <button
                    disabled={updatingOrder === order.orderId}
                    onClick={() =>
                      updateOrderStatus(order.orderId, 'DELIVERED')
                    }
                  >
                    Mark as Delivered
                  </button>
                )}

                {updatingOrder === order.orderId && (
                  <span>Updating...</span>
                )}

              </div>

            </div>

          ))}

        </section>

        <footer className="orders-footer">
          © 2026 KrishiConnect | Connecting Farmers. Delivering Freshness.
        </footer>

      </main>
    </div>
  )
}

export default Orders
