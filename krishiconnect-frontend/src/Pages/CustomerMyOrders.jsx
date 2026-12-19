
import { useEffect, useState } from 'react'
import { API_BASE } from "../config"
import { Link } from 'react-router-dom'
import './CustomerMyOrders.css'

const API_URL = `${API_BASE}/api/orders/customer`

function CustomerMyOrders() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const customerEmail = localStorage.getItem('customerEmail') || ''
  const customerName = localStorage.getItem('customerName') || 'Customer'

  useEffect(() => {
    const fetchOrders = async () => {
      const customerToken = localStorage.getItem('customerToken')

      if (!customerEmail) {
        setError('Please login as a customer to view your orders.')
        setLoading(false)
        return
      }

      if (!customerToken) {
        setError('Customer login session expired. Please login again.')
        setLoading(false)
        return
      }

      try {
        setLoading(true)
        setError('')

        const response = await fetch(
          `${API_URL}/${encodeURIComponent(customerEmail)}`,
          {
            method: 'GET',
            headers: {
              Authorization: `Bearer ${customerToken}`,
              'Content-Type': 'application/json'
            }
          }
        )

        if (!response.ok) {
          if (response.status === 401 || response.status === 403) {
            throw new Error(
              'Login session expired or access denied. Please login again.'
            )
          }

          throw new Error('Unable to load your orders.')
        }

        const responseText = await response.text()
        const data = responseText.trim()
          ? JSON.parse(responseText)
          : []

        setOrders(Array.isArray(data) ? data : [])

      } catch (err) {
        setError(err.message || 'Something went wrong.')
      } finally {
        setLoading(false)
      }
    }

    fetchOrders()
  }, [customerEmail])

  const formatDate = (date) => {
    if (!date) return 'Date unavailable'

    return new Date(date).toLocaleString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const getStatusClass = (status) =>
    (status || 'PENDING').toLowerCase()

  // Current backend statuses: PENDING, ACCEPTED, REJECTED, DELIVERED
  const trackingSteps = [
    { status: 'PENDING', label: 'Order Placed', icon: '🛒' },
    { status: 'ACCEPTED', label: 'Accepted', icon: '✓' },
    { status: 'DELIVERED', label: 'Delivered', icon: '📦' }
  ]

  const getTrackingStep = (status) => {
    const normalizedStatus = (status || 'PENDING').toUpperCase()

    if (normalizedStatus === 'REJECTED') return -1
    if (normalizedStatus === 'DELIVERED') return 2
    if (normalizedStatus === 'ACCEPTED') return 1

    return 0
  }

  const totalSpent = orders.reduce(
    (sum, order) => sum + Number(order.totalAmount || 0),
    0
  )

  const deliveredCount = orders.filter(
    order => order.status === 'DELIVERED'
  ).length

  const pendingCount = orders.filter(
    order => order.status === 'PENDING'
  ).length

  return (
    <div className="customer-orders-page">

      <header className="co-header">
        <Link to="/" className="co-logo">
          <span className="co-logo-icon">🌾</span>
          <span>Krishi<span className="co-logo-green">Connect</span></span>
        </Link>

        <nav className="co-nav">
          <Link to="/">Home</Link>
          <Link to="/marketplace">Marketplace</Link>
          <Link to="/customer/my-orders" className="co-active">
            My Orders
          </Link>
        </nav>

        <Link to="/marketplace" className="co-shop-button">
          Continue Shopping <span>→</span>
        </Link>
      </header>

      <main className="co-main">

        <section className="co-hero">
          <div>
            <span className="co-eyebrow">CUSTOMER DASHBOARD</span>
            <h1>Your Orders, <span>All in One Place.</span></h1>
            <p>
              Hello, {customerName}! Track your purchases and stay updated
              on your fresh farm deliveries.
            </p>
          </div>

          <div className="co-hero-art">
            <span>🛍️</span>
            <div className="co-hero-leaf">🌿</div>
          </div>
        </section>

        <section className="co-stats">

          <div className="co-stat-card">
            <div className="co-stat-icon co-icon-green">📦</div>
            <div>
              <p>Total Orders</p>
              <h2>{orders.length}</h2>
              <span>All your purchases</span>
            </div>
          </div>

          <div className="co-stat-card">
            <div className="co-stat-icon co-icon-blue">🚚</div>
            <div>
              <p>Delivered Orders</p>
              <h2>{deliveredCount}</h2>
              <span>Successfully delivered</span>
            </div>
          </div>

          <div className="co-stat-card">
            <div className="co-stat-icon co-icon-orange">⏳</div>
            <div>
              <p>Pending Orders</p>
              <h2>{pendingCount}</h2>
              <span>Awaiting confirmation</span>
            </div>
          </div>

          <div className="co-stat-card">
            <div className="co-stat-icon co-icon-purple">₹</div>
            <div>
              <p>Total Order Value</p>
              <h2>₹{totalSpent.toFixed(2)}</h2>
              <span>Combined order amount</span>
            </div>
          </div>

        </section>

        <section className="co-orders-section">

          <div className="co-section-heading">
            <div>
              <span className="co-eyebrow">YOUR PURCHASES</span>
              <h2>Order History</h2>
              <p>View your order details and delivery information.</p>
            </div>

            <span className="co-order-count">
              {orders.length} Orders
            </span>
          </div>

          {loading && (
            <div className="co-state">
              <div className="co-loader"></div>
              <h3>Loading your orders...</h3>
              <p>Please wait while we fetch your order history.</p>
            </div>
          )}

          {!loading && error && (
            <div className="co-state">
              <span className="co-empty-icon">📋</span>
              <h3>Unable to show orders</h3>
              <p>{error}</p>

              <Link to="/marketplace" className="co-primary-button">
                Explore Marketplace →
              </Link>
            </div>
          )}

          {!loading && !error && orders.length === 0 && (
            <div className="co-state">
              <span className="co-empty-icon">🛒</span>
              <h3>No orders yet</h3>
              <p>
                Your fresh farm purchases will appear here once you place an order.
              </p>

              <Link to="/marketplace" className="co-primary-button">
                Start Shopping →
              </Link>
            </div>
          )}

          {!loading && !error && orders.length > 0 && (
            <div className="co-order-list">

              {orders.map((order, index) => {
                const currentStep = getTrackingStep(order.status)
                const isRejected = currentStep === -1

                return (
                  <article
                    className="co-order-card"
                    key={order.orderId || index}
                  >

                    <div className="co-order-header">
                      <div>
                        <span className="co-order-label">ORDER ID</span>
                        <h3>#{order.orderId}</h3>
                        <p>{formatDate(order.orderDate)}</p>
                      </div>

                      <span className={`co-status ${getStatusClass(order.status)}`}>
                        <span className="co-status-dot"></span>
                        {order.status || 'PENDING'}
                      </span>
                    </div>

                    <div className="co-product-row">

                      <div className="co-product-icon">🌿</div>

                      <div className="co-product-info">
                        <span className="co-product-category">
                          {order.category || 'Farm Product'}
                        </span>

                        <h3>{order.productName}</h3>

                        <p>
                          Quantity: {order.quantity} {order.unit || 'units'}
                        </p>
                      </div>

                      <div className="co-price-block">
                        <span>Price per unit</span>
                        <strong>
                          ₹{Number(order.unitPrice || 0).toFixed(2)}
                        </strong>
                      </div>

                      <div className="co-total-block">
                        <span>Order Total</span>
                        <strong>
                          ₹{Number(order.totalAmount || 0).toFixed(2)}
                        </strong>
                      </div>

                    </div>

                    {/* ORDER TRACKING */}

                    <div className="co-tracking">
                      <h3>🚚 Order Tracking</h3>

                      {isRejected ? (
                        <div className="co-rejected-message">
                          <span>✕</span>
                          <div>
                            <strong>Order Rejected</strong>
                            <p>
                              This order was rejected by the farmer.
                            </p>
                          </div>
                        </div>
                      ) : (
                        <div className="co-tracking-timeline">
                          {trackingSteps.map((step, stepIndex) => {
                            const completed = stepIndex <= currentStep
                            const active = stepIndex === currentStep

                            return (
                              <div
                                className={`co-tracking-step
                                  ${completed ? 'completed' : ''}
                                  ${active ? 'active' : ''}`}
                                key={step.status}
                              >
                                <div className="co-tracking-circle">
                                  {completed ? '✓' : step.icon}
                                </div>

                                <span>{step.label}</span>
                              </div>
                            )
                          })}
                        </div>
                      )}

                      <p className="co-tracking-note">
                        Current status: <strong>{order.status || 'PENDING'}</strong>
                      </p>
                    </div>

                    <div className="co-delivery-row">

                      <div className="co-delivery-info">
                        <span className="co-delivery-icon">📍</span>

                        <div>
                          <strong>Delivery Address</strong>
                          <p>
                            {order.deliveryAddress || 'Address not available'}
                          </p>
                        </div>
                      </div>

                      <div className="co-customer-info">
                        <span>👤 {order.customerName}</span>
                        <span>📞 {order.customerMobile}</span>
                      </div>

                    </div>

                    <div className="co-order-footer">
                      <span>
                        🌱 Thank you for supporting local farmers!
                      </span>

                      <strong>
                        ₹{Number(order.totalAmount || 0).toFixed(2)}
                      </strong>
                    </div>

                  </article>
                )
              })}

            </div>
          )}

        </section>

      </main>

      <footer className="co-footer">
        <Link to="/" className="co-footer-logo">
          🌾 KrishiConnect
        </Link>

        <p>Connecting Farmers. Delivering Freshness.</p>

        <span>© 2026 KrishiConnect. All rights reserved.</span>
      </footer>

    </div>
  )
}

export default CustomerMyOrders
