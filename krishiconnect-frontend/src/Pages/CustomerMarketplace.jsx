import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import './CustomerMarketplace.css'

const API_URL = 'https://krishiconnect-0vv3.onrender.com/api/products/all'
const ORDER_API = 'https://krishiconnect-0vv3.onrender.com/api/orders'
const REVIEW_API_URL = 'https://krishiconnect-0vv3.onrender.com/api/reviews'

const fallbackImage =
  'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=700&q=80'

const productImages = {
  tomato: 'https://images.unsplash.com/photo-1546094096-0df4bcaaa337?auto=format&fit=crop&w=700&q=80',
  potato: 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=700&q=80',
  onion: 'https://images.unsplash.com/photo-1508747703725-719777637510?auto=format&fit=crop&w=700&q=80',
  cabbage: 'https://images.unsplash.com/photo-1594282486552-05b4d80fbb9f?auto=format&fit=crop&w=700&q=80',
  carrot: 'https://images.unsplash.com/photo-1445282768818-728615cc910a?auto=format&fit=crop&w=700&q=80',
  cauliflower: 'https://images.unsplash.com/photo-1568584711075-3d021a7c3ca3?auto=format&fit=crop&w=700&q=80',

  apple: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&w=700&q=80',
  banana: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=700&q=80',
  orange: 'https://images.unsplash.com/photo-1547514701-42782101795e?auto=format&fit=crop&w=700&q=80',
  mango: 'https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&w=700&q=80',
  grapes: 'https://images.unsplash.com/photo-1537640538966-79f369143f8f?auto=format&fit=crop&w=700&q=80',
  pomegranate: 'https://images.unsplash.com/photo-1541344999736-83eca272f6fc?auto=format&fit=crop&w=700&q=80',

  wheat: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=700&q=80',
  rice: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=700&q=80',
  jowar: 'https://images.unsplash.com/photo-1601593768791-3c9f8b6e1f22?auto=format&fit=crop&w=700&q=80',
  bajra: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=700&q=80',
  maize: 'https://images.unsplash.com/photo-1601593768791-3c9f8b6e1f22?auto=format&fit=crop&w=700&q=80',
  ragi: 'https://images.unsplash.com/photo-1518843875459-f738682238a6?auto=format&fit=crop&w=700&q=80',

  'toor dal': 'https://images.unsplash.com/photo-1515543904379-3d757afe72e4?auto=format&fit=crop&w=700&q=80',
  'moong dal': 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=700&q=80',
  chana: 'https://images.unsplash.com/photo-1515543904379-3d757afe72e4?auto=format&fit=crop&w=700&q=80',
  'masoor dal': 'https://images.unsplash.com/photo-1517673132405-a56a62b18caf?auto=format&fit=crop&w=700&q=80',
  'urad dal': 'https://images.unsplash.com/photo-1585996743265-7b6b5a8f7b4b?auto=format&fit=crop&w=700&q=80',
  chickpeas: 'https://images.unsplash.com/photo-1515543904379-3d757afe72e4?auto=format&fit=crop&w=700&q=80',

  spinach: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&w=700&q=80',
  fenugreek: 'https://images.unsplash.com/photo-1588879460618-9249e7d947d1?auto=format&fit=crop&w=700&q=80',
  coriander: 'https://images.unsplash.com/photo-1588879460618-9249e7d947d1?auto=format&fit=crop&w=700&q=80',
  mint: 'https://images.unsplash.com/photo-1628556270448-4d4e4148e1b1?auto=format&fit=crop&w=700&q=80',
  'amaranth leaves': 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&w=700&q=80',

  brinjal: 'https://images.unsplash.com/photo-1659261200845-ec9b4d61c1b3?auto=format&fit=crop&w=700&q=80',
  'green chilli': 'https://images.unsplash.com/photo-1588252303782-cb80119abd6d?auto=format&fit=crop&w=700&q=80',
  'lady finger': 'https://images.unsplash.com/photo-1597362925123-77861d3fbac7?auto=format&fit=crop&w=700&q=80',
  'bottle gourd': 'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?auto=format&fit=crop&w=700&q=80',
  'bitter gourd': 'https://images.unsplash.com/photo-1604977042946-1eecc30f269e?auto=format&fit=crop&w=700&q=80',
  pumpkin: 'https://images.unsplash.com/photo-1509622905150-fa66d390b2e5?auto=format&fit=crop&w=700&q=80',
  cucumber: 'https://images.unsplash.com/photo-1604977042946-1eecc30f269e?auto=format&fit=crop&w=700&q=80',

  papaya: 'https://images.unsplash.com/photo-1517282009859-f000ec3b26fe?auto=format&fit=crop&w=700&q=80',
  guava: 'https://images.unsplash.com/photo-1536511132770-e5058c7e8c46?auto=format&fit=crop&w=700&q=80',
  watermelon: 'https://images.unsplash.com/photo-1563114773-84221bd62daa?auto=format&fit=crop&w=700&q=80',
  muskmelon: 'https://images.unsplash.com/photo-1571575173700-afb9492e6a50?auto=format&fit=crop&w=700&q=80',
  pineapple: 'https://images.unsplash.com/photo-1550258987-190a2d41a8ba?auto=format&fit=crop&w=700&q=80',
  lemon: 'https://images.unsplash.com/photo-1513558161293-cdaf765edfd4?auto=format&fit=crop&w=700&q=80',

  milk: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?auto=format&fit=crop&w=700&q=80',
  ghee: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=700&q=80',
  curd: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=700&q=80',
  honey: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&w=700&q=80',
  eggs: 'https://images.unsplash.com/photo-1506976785307-8732e854ad03?auto=format&fit=crop&w=700&q=80'
}

function getProductImage(product) {
  const name = (product.productName || '').toLowerCase().trim()
  return productImages[name] || fallbackImage
}

function getErrorMessage(data, fallback) {
  if (typeof data === 'string' && data.trim()) {
    try {
      const parsed = JSON.parse(data)
      if (parsed && typeof parsed === 'object') {
        return getErrorMessage(parsed, fallback)
      }
    } catch {
      return data
    }

    return data
  }

  if (data?.message) return data.message
  if (data?.error) return data.error

  return fallback
}

function CustomerMarketplace() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [search, setSearch] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [priceFilter, setPriceFilter] = useState('all')
  const [sortBy, setSortBy] = useState('default')

  const [cart, setCart] = useState({})
  const [cartOpen, setCartOpen] = useState(false)
  const [checkoutOpen, setCheckoutOpen] = useState(false)
  const [placingOrder, setPlacingOrder] = useState(false)
  const [checkoutError, setCheckoutError] = useState('')

  // Reviews state
  const [reviewsByProduct, setReviewsByProduct] = useState({})
  const [reviewModalProduct, setReviewModalProduct] = useState(null)
  const [reviewRating, setReviewRating] = useState(5)
  const [reviewComment, setReviewComment] = useState('')
  const [editingReview, setEditingReview] = useState(false)
  const [savingReview, setSavingReview] = useState(false)
  const [reviewLoading, setReviewLoading] = useState(false)
  const [reviewError, setReviewError] = useState('')
  const [reviewSuccess, setReviewSuccess] = useState('')

  const customerId = Number(localStorage.getItem('customerId'))
  const customerToken = localStorage.getItem('customerToken')
  const isCustomerLoggedIn = Boolean(customerToken && customerId)

  const [customer, setCustomer] = useState({
    customerName: localStorage.getItem('customerName') || '',
    customerEmail: localStorage.getItem('customerEmail') || '',
    customerMobile: '',
    deliveryAddress: ''
  })

  const fetchProducts = async () => {
    try {
      setError('')
      const response = await fetch(API_URL)

      if (!response.ok) {
        throw new Error('Unable to load products.')
      }

      const data = await response.json()
      setProducts(Array.isArray(data) ? data : [])
    } catch (err) {
      console.error('Product fetch error:', err)
      setError(err.message || 'Unable to load products.')
    }
  }

  useEffect(() => {
    const loadProducts = async () => {
      try {
        setLoading(true)
        setError('')

        const response = await fetch(API_URL)

        if (!response.ok) {
          throw new Error('Unable to load products. Please try again.')
        }

        const data = await response.json()
        setProducts(Array.isArray(data) ? data : [])
      } catch (err) {
        setError(err.message || 'Something went wrong.')
      } finally {
        setLoading(false)
      }
    }

    loadProducts()
  }, [])

  // Load reviews for all products after products are fetched
  useEffect(() => {
    if (products.length === 0) return

    let cancelled = false

    const loadAllReviews = async () => {
      const results = await Promise.all(
        products.map(async product => {
          try {
            const response = await fetch(
              `${REVIEW_API_URL}/product/${product.id}`
            )

            if (!response.ok) {
              return { productId: product.id, reviews: [] }
            }

            const data = await response.json()

            return {
              productId: product.id,
              reviews: Array.isArray(data) ? data : []
            }
          } catch (err) {
            console.error(`Reviews fetch error for product ${product.id}:`, err)
            return { productId: product.id, reviews: [] }
          }
        })
      )

      if (!cancelled) {
        const updatedReviews = {}

        results.forEach(result => {
          updatedReviews[result.productId] = result.reviews
        })

        setReviewsByProduct(updatedReviews)
      }
    }

    loadAllReviews()

    return () => {
      cancelled = true
    }
  }, [products])

  const fetchReviewsForProduct = async productId => {
    try {
      const response = await fetch(
        `${REVIEW_API_URL}/product/${productId}`
      )

      if (!response.ok) {
        throw new Error('Unable to load reviews.')
      }

      const data = await response.json()
      const reviews = Array.isArray(data) ? data : []

      setReviewsByProduct(previous => ({
        ...previous,
        [productId]: reviews
      }))

      return reviews
    } catch (err) {
      console.error('Review fetch error:', err)
      throw err
    }
  }

  const categories = useMemo(() => {
    const unique = [
      ...new Set(products.map(p => p.category).filter(Boolean))
    ]

    return ['All', ...unique]
  }, [products])

  const filteredProducts = useMemo(() => {
    let result = products.filter(product => {
      const searchText = search.toLowerCase().trim()

      const matchesSearch =
        (product.productName || '').toLowerCase().includes(searchText) ||
        (product.category || '').toLowerCase().includes(searchText) ||
        (product.farmer?.fullName || '').toLowerCase().includes(searchText)

      const matchesCategory =
        selectedCategory === 'All' ||
        product.category === selectedCategory

      const price = Number(product.price) || 0
      let matchesPrice = true

      if (priceFilter === 'under100') matchesPrice = price < 100

      if (priceFilter === '100to500') {
        matchesPrice = price >= 100 && price <= 500
      }

      if (priceFilter === 'above500') matchesPrice = price > 500

      return matchesSearch && matchesCategory && matchesPrice
    })

    if (sortBy === 'low') {
      result = [...result].sort((a, b) => Number(a.price) - Number(b.price))
    } else if (sortBy === 'high') {
      result = [...result].sort((a, b) => Number(b.price) - Number(a.price))
    } else if (sortBy === 'name') {
      result = [...result].sort((a, b) =>
        (a.productName || '').localeCompare(b.productName || '')
      )
    }

    return result
  }, [products, search, selectedCategory, priceFilter, sortBy])

  const cartItems = Object.values(cart)

  const cartCount = cartItems.reduce(
    (sum, item) => sum + item.quantity, 0
  )

  const cartTotal = cartItems.reduce(
    (sum, item) => sum + Number(item.product.price) * item.quantity, 0
  )

  const addToCart = product => {
    setCart(previous => {
      const current = previous[product.id]
      const currentQuantity = current?.quantity || 0

      if (currentQuantity >= Number(product.quantity)) return previous

      return {
        ...previous,
        [product.id]: {
          product,
          quantity: currentQuantity + 1
        }
      }
    })

    setCartOpen(true)
  }

  const changeQuantity = (productId, change) => {
    setCart(previous => {
      const item = previous[productId]
      if (!item) return previous

      const newQuantity = item.quantity + change

      if (newQuantity <= 0) {
        const updated = { ...previous }
        delete updated[productId]
        return updated
      }

      if (newQuantity > Number(item.product.quantity)) return previous

      return {
        ...previous,
        [productId]: { ...item, quantity: newQuantity }
      }
    })
  }

  const removeFromCart = productId => {
    setCart(previous => {
      const updated = { ...previous }
      delete updated[productId]
      return updated
    })
  }

  const handleCustomerChange = e => {
    const { name, value } = e.target

    setCustomer(previous => ({
      ...previous,
      [name]: value
    }))
  }

  // Open review modal
  const openReviewModal = async product => {
    setReviewModalProduct(product)
    setReviewRating(5)
    setReviewComment('')
    setEditingReview(false)
    setReviewError('')
    setReviewSuccess('')
    setReviewLoading(true)

    try {
      await fetchReviewsForProduct(product.id)
    } catch (err) {
      setReviewError(err.message || 'Unable to load reviews.')
    } finally {
      setReviewLoading(false)
    }
  }

  const closeReviewModal = () => {
    if (savingReview) return

    setReviewModalProduct(null)
    setReviewRating(5)
    setReviewComment('')
    setEditingReview(false)
    setReviewError('')
    setReviewSuccess('')
  }

  const currentProductReviews = reviewModalProduct
    ? reviewsByProduct[reviewModalProduct.id] || []
    : []

  const myReview = currentProductReviews.find(
    review => Number(review.customerId) === customerId
  )

  // Add or update review
  const handleSubmitReview = async e => {
    e.preventDefault()

    if (!isCustomerLoggedIn) {
      setReviewError('Please login as a customer before writing a review.')
      return
    }

    if (!reviewModalProduct) return

    if (!reviewComment.trim()) {
      setReviewError('Please enter your review comment.')
      return
    }

    if (reviewRating < 1 || reviewRating > 5) {
      setReviewError('Please select a rating between 1 and 5.')
      return
    }

    setSavingReview(true)
    setReviewError('')
    setReviewSuccess('')

    const reviewData = {
      rating: Number(reviewRating),
      comment: reviewComment.trim()
    }

    try {
      const isEditing = Boolean(myReview && editingReview)

      const url = isEditing
        ? `${REVIEW_API_URL}/${myReview.id}`
        : `${REVIEW_API_URL}/product/${reviewModalProduct.id}`

      const response = await fetch(url, {
        method: isEditing ? 'PUT' : 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${customerToken}`
        },
        body: JSON.stringify(reviewData)
      })

      if (!response.ok) {
        const responseText = await response.text()
        throw new Error(
          getErrorMessage(responseText, 'Unable to save your review.')
        )
      }

      await fetchReviewsForProduct(reviewModalProduct.id)

      setEditingReview(false)
      setReviewComment('')
      setReviewRating(5)
      setReviewSuccess(
        isEditing
          ? 'Your review has been updated successfully!'
          : 'Your review has been submitted successfully!'
      )
    } catch (err) {
      console.error('Review save error:', err)
      setReviewError(err.message || 'Unable to save your review.')
    } finally {
      setSavingReview(false)
    }
  }

  // Delete own review
  const handleDeleteReview = async () => {
    if (!myReview || !customerToken) return

    const confirmed = window.confirm(
      'Are you sure you want to delete your review?'
    )

    if (!confirmed) return

    setSavingReview(true)
    setReviewError('')
    setReviewSuccess('')

    try {
      const response = await fetch(
        `${REVIEW_API_URL}/${myReview.id}`,
        {
          method: 'DELETE',
          headers: {
            Authorization: `Bearer ${customerToken}`
          }
        }
      )

      if (!response.ok) {
        const responseText = await response.text()
        throw new Error(
          getErrorMessage(responseText, 'Unable to delete your review.')
        )
      }

      await fetchReviewsForProduct(reviewModalProduct.id)
      setEditingReview(false)
      setReviewComment('')
      setReviewRating(5)
      setReviewSuccess('Your review has been deleted successfully!')
    } catch (err) {
      console.error('Review delete error:', err)
      setReviewError(err.message || 'Unable to delete your review.')
    } finally {
      setSavingReview(false)
    }
  }

  // Place orders directly without online payment
  const placeOrders = async (itemsToOrder, token) => {
    const failedItems = []
    let successfulOrders = 0

    for (const item of itemsToOrder) {
      const product = item.product

      if (!product.farmer?.id) {
        failedItems.push(item)
        continue
      }

      const orderData = {
        farmerId: Number(product.farmer.id),
        productId: Number(product.id),
        customerName: customer.customerName.trim(),
        customerEmail: customer.customerEmail.trim(),
        customerMobile: customer.customerMobile.trim(),
        deliveryAddress: customer.deliveryAddress.trim(),
        quantity: Number(item.quantity)
      }

      try {
        const response = await fetch(ORDER_API, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify(orderData)
        })

        if (!response.ok) {
          const responseText = await response.text()
          throw new Error(
            getErrorMessage(responseText, 'Order could not be placed.')
          )
        }

        localStorage.setItem('customerEmail', orderData.customerEmail)
        localStorage.setItem('customerName', orderData.customerName)

        successfulOrders++
      } catch (err) {
        console.error('Order error:', err)
        failedItems.push(item)
      }
    }

    await fetchProducts()

    if (failedItems.length === 0) {
      setCart({})
      setCheckoutOpen(false)
      setCartOpen(false)

      setCustomer(previous => ({
        ...previous,
        customerMobile: '',
        deliveryAddress: ''
      }))

      alert(`${successfulOrders} order(s) placed successfully!`)
    } else {
      const remainingCart = {}

      failedItems.forEach(item => {
        remainingCart[item.product.id] = item
      })

      setCart(remainingCart)

      setCheckoutError(
        `${successfulOrders} order(s) placed successfully. ${failedItems.length} item(s) could not be ordered. Please try again.`
      )
    }
  }

  const handlePlaceOrder = async e => {
    e.preventDefault()

    if (cartItems.length === 0) {
      setCheckoutError('Your cart is empty.')
      return
    }

    const token = localStorage.getItem('customerToken')

    if (!token) {
      setCheckoutError('Please login as a customer before placing an order.')
      return
    }

    if (
      !customer.customerName.trim() ||
      !customer.customerEmail.trim() ||
      !customer.customerMobile.trim() ||
      !customer.deliveryAddress.trim()
    ) {
      setCheckoutError('Please fill in all delivery details.')
      return
    }

    if (!/^[0-9]{10}$/.test(customer.customerMobile.trim())) {
      setCheckoutError('Please enter a valid 10 digit mobile number.')
      return
    }

    setPlacingOrder(true)
    setCheckoutError('')

    const itemsToOrder = cartItems.map(item => ({
      ...item,
      product: { ...item.product }
    }))

    try {
      await placeOrders(itemsToOrder, token)
    } catch (err) {
      console.error('Order placement error:', err)
      setCheckoutError(
        err.message || 'Unable to place order. Please try again.'
      )
    } finally {
      setPlacingOrder(false)
    }
  }

  const clearFilters = () => {
    setSearch('')
    setSelectedCategory('All')
    setPriceFilter('all')
    setSortBy('default')
  }
    return (
    <div className="marketplace">
      <header className="market-header">
        <Link to="/" className="market-logo">
          🌾 Krishi<span>Connect</span>
        </Link>

        <nav className="market-nav">
          <Link to="/">Home</Link>
          <a href="#market-products">Marketplace</a>
          <a href="#market-about">About</a>
        </nav>

        <div className="market-header-actions">
          <Link to="/customer/my-orders" className="market-login">
            My Orders
          </Link>

          <Link to="/login" className="market-login">
            Farmer Login
          </Link>

          <button
            className="market-cart-button"
            onClick={() => {
              setCartOpen(true)
              setCheckoutOpen(false)
            }}
          >
            🛒 My Cart <span>{cartCount}</span>
          </button>
        </div>
      </header>

      <main>
        <section className="market-welcome">
          <div>
            <span className="market-eyebrow">WELCOME TO KRISHICONNECT</span>
            <h1>
              Fresh choices, <span>straight from farms.</span>
            </h1>
            <p>
              Discover fresh farm products directly from local farmers.
            </p>
          </div>

          <div className="market-welcome-icon">🌱</div>
        </section>

        <section className="market-hero">
          <div className="market-hero-content">
            <span className="market-eyebrow">
              🌿 FRESH FROM LOCAL FARMS
            </span>

            <h2>
              Nature's Best,<br />
              <span>Delivered Fresh.</span>
            </h2>

            <p>
              Shop fresh fruits, vegetables and farm products.
              Eat fresh, live healthy and support local farmers.
            </p>

            <a href="#market-products" className="market-explore-button">
              Explore Products →
            </a>

            <div className="market-trust">
              <span>✓ Fresh farm produce</span>
              <span>✓ Direct from farmers</span>
            </div>
          </div>

          <div className="market-hero-image">
            <img
              src={fallbackImage}
              alt="Fresh farm vegetables"
              onError={e => {
                e.currentTarget.onerror = null
                e.currentTarget.style.display = 'none'
              }}
            />
          </div>
        </section>

        <section className="market-benefits">
          <div>
            <span>🌱</span>
            <div>
              <strong>Farm Fresh</strong>
              <small>Freshly sourced produce</small>
            </div>
          </div>

          <div>
            <span>🚜</span>
            <div>
              <strong>Support Farmers</strong>
              <small>Buy directly from farmers</small>
            </div>
          </div>

          <div>
            <span>💚</span>
            <div>
              <strong>Quality Products</strong>
              <small>Carefully listed products</small>
            </div>
          </div>

          <div>
            <span>🛒</span>
            <div>
              <strong>Easy Shopping</strong>
              <small>Simple online shopping</small>
            </div>
          </div>
        </section>

        <section className="market-products-section" id="market-products">
          <div className="market-section-heading">
            <div>
              <span className="market-eyebrow">OUR FARM COLLECTION</span>
              <h2>Explore Fresh Products</h2>
              <p>Find your favourite products from local farmers.</p>
            </div>

            <div className="market-product-count">
              <strong>{filteredProducts.length}</strong>
              <span>Products found</span>
            </div>
          </div>

          <div className="market-toolbar">
            <div className="market-search">
              <span>⌕</span>
              <input
                type="text"
                placeholder="Search fruits, vegetables, farmers..."
                value={search}
                onChange={e => setSearch(e.target.value)}
              />

              {search && (
                <button onClick={() => setSearch('')}>✕</button>
              )}
            </div>

            <select
              value={sortBy}
              onChange={e => setSortBy(e.target.value)}
            >
              <option value="default">Sort: Recommended</option>
              <option value="low">Price: Low to High</option>
              <option value="high">Price: High to Low</option>
              <option value="name">Name: A to Z</option>
            </select>
          </div>

          <div className="market-shop-layout">
            <aside className="market-sidebar">
              <div className="market-filter-heading">
                <h3>Filters</h3>
                <button onClick={clearFilters}>Clear all</button>
              </div>

              <div className="market-filter-group">
                <h4>Categories</h4>

                {categories.map(category => (
                  <button
                    key={category}
                    className={`market-filter-option ${
                      selectedCategory === category ? 'active' : ''
                    }`}
                    onClick={() => setSelectedCategory(category)}
                  >
                    <span>
                      {category === 'All' ? '🌿' : '🥬'} {category}
                    </span>

                    {selectedCategory === category && <span>✓</span>}
                  </button>
                ))}
              </div>

              <div className="market-filter-group">
                <h4>Price Range</h4>

                {[
                  { value: 'all', label: 'All prices' },
                  { value: 'under100', label: 'Below ₹100' },
                  { value: '100to500', label: '₹100 – ₹500' },
                  { value: 'above500', label: 'Above ₹500' }
                ].map(option => (
                  <label className="market-price-option" key={option.value}>
                    <input
                      type="radio"
                      name="priceFilter"
                      checked={priceFilter === option.value}
                      onChange={() => setPriceFilter(option.value)}
                    />
                    {option.label}
                  </label>
                ))}
              </div>
            </aside>

            <div className="market-products-main">
              <div className="market-results-heading">
                <span>
                  Showing <strong>{filteredProducts.length}</strong> products
                </span>

                <button onClick={clearFilters}>Reset filters</button>
              </div>

              {loading && (
                <div className="market-message">
                  <div className="market-spinner"></div>
                  <h3>Loading fresh products...</h3>
                  <p>Fetching products from local farmers.</p>
                </div>
              )}

              {!loading && error && (
                <div className="market-message market-error">
                  <h3>Unable to load products</h3>
                  <p>{error}</p>

                  <button
                    onClick={async () => {
                      setLoading(true)
                      await fetchProducts()
                      setLoading(false)
                    }}
                  >
                    Try Again
                  </button>
                </div>
              )}

              {!loading && !error && filteredProducts.length === 0 && (
                <div className="market-message">
                  <span className="market-empty-icon">🥬</span>
                  <h3>No products found</h3>
                  <p>Try another search or select a different filter.</p>
                  <button onClick={clearFilters}>Clear Filters</button>
                </div>
              )}

              {!loading && !error && filteredProducts.length > 0 && (
                <div className="market-product-grid">
                  {filteredProducts.map(product => {
                    const stock = Number(product.quantity) || 0
                    const inCart = cart[product.id]?.quantity || 0
                    const outOfStock = stock <= 0

                    const productReviews =
                      reviewsByProduct[product.id] || []

                    const reviewCount = productReviews.length

                    const averageRating = reviewCount
                      ? productReviews.reduce(
                          (sum, review) => sum + Number(review.rating || 0),
                          0
                        ) / reviewCount
                      : 0

                    return (
                      <article className="market-product-card" key={product.id}>
                        <div className="market-product-image">
                          <img
                            src={getProductImage(product)}
                            alt={product.productName}
                            loading="lazy"
                            onError={e => {
                              e.currentTarget.onerror = null
                              e.currentTarget.src = fallbackImage
                            }}
                          />

                          <span className="market-category-label">
                            {product.category}
                          </span>
                        </div>

                        <div className="market-product-details">
                          <div className="market-farmer">
                            <span>👨‍🌾</span>
                            {product.farmer?.fullName || 'Local Farmer'}
                          </div>

                          <h3>{product.productName}</h3>

                          <p className="market-description">
                            {product.description || 'Fresh farm product'}
                          </p>

                          <div className="market-rating-summary">
                            <span className="market-rating-stars">
                              {reviewCount
                                ? '★'.repeat(Math.round(averageRating)) +
                                  '☆'.repeat(5 - Math.round(averageRating))
                                : '☆☆☆☆☆'}
                            </span>

                            <strong>
                              {reviewCount ? averageRating.toFixed(1) : 'New'}
                            </strong>

                            <span>
                              ({reviewCount}{' '}
                              {reviewCount === 1 ? 'review' : 'reviews'})
                            </span>
                          </div>

                          <button
                            type="button"
                            className="market-review-button"
                            onClick={() => openReviewModal(product)}
                          >
                            ⭐ View Reviews / Write a Review
                          </button>

                          <div className="market-stock">
                            <span>Available Stock</span>
                            <strong className={outOfStock ? 'stock-empty' : ''}>
                              {stock} {product.unit || 'units'}
                            </strong>
                          </div>

                          <div className="market-product-bottom">
                            <div className="market-price">
                              <strong>
                                ₹{Number(product.price).toFixed(2)}
                              </strong>
                              <span>/ {product.unit || 'unit'}</span>
                            </div>

                            <button
                              disabled={outOfStock || inCart >= stock}
                              onClick={() => addToCart(product)}
                            >
                              {outOfStock
                                ? 'Out of Stock'
                                : inCart >= stock
                                ? 'Stock Limit'
                                : inCart > 0
                                ? `Add More (${inCart}) +`
                                : '+ Add'}
                            </button>
                          </div>
                        </div>
                      </article>
                    )
                  })}
                </div>
              )}
            </div>
          </div>
        </section>

        <section className="market-about" id="market-about">
          <span>🌾 ABOUT KRISHICONNECT</span>
          <h2>Connecting Farmers. Delivering Freshness.</h2>
          <p>
            KrishiConnect brings farmers and customers closer by making
            fresh farm products easier to discover and buy.
          </p>
        </section>
      </main>
            <footer className="market-footer">
        <div>
          <strong>🌾 KrishiConnect</strong>
          <p>Fresh from farms, straight to your home.</p>
        </div>

        <span>© 2026 KrishiConnect. All rights reserved.</span>
      </footer>

      {/* Reviews Modal */}
      {reviewModalProduct && (
        <div
          className="market-review-overlay"
          onClick={closeReviewModal}
        >
          <section
            className="market-review-modal"
            onClick={e => e.stopPropagation()}
          >
            <div className="market-review-modal-header">
              <div>
                <span>PRODUCT REVIEWS</span>
                <h2>{reviewModalProduct.productName}</h2>
              </div>

              <button
                type="button"
                onClick={closeReviewModal}
                disabled={savingReview}
                aria-label="Close reviews"
              >
                ✕
              </button>
            </div>

            {reviewError && (
              <div className="market-review-alert error">
                {reviewError}
              </div>
            )}

            {reviewSuccess && (
              <div className="market-review-alert success">
                {reviewSuccess}
              </div>
            )}

            {reviewLoading ? (
              <div className="market-review-loading">
                <div className="market-spinner"></div>
                <p>Loading customer reviews...</p>
              </div>
            ) : (
              <div className="market-review-content">
                <div className="market-review-list">
                  <h3>
                    Customer Reviews ({currentProductReviews.length})
                  </h3>

                  {currentProductReviews.length === 0 ? (
                    <div className="market-no-reviews">
                      <span>⭐</span>
                      <p>No reviews yet. Be the first to review this product!</p>
                    </div>
                  ) : (
                    currentProductReviews.map(review => (
                      <article
                        className="market-review-item"
                        key={review.id}
                      >
                        <div className="market-review-item-top">
                          <strong>
                            {review.customerName || 'Customer'}
                          </strong>

                          <span className="market-review-item-stars">
                            {'★'.repeat(Number(review.rating) || 0)}
                            {'☆'.repeat(5 - (Number(review.rating) || 0))}
                          </span>
                        </div>

                        <p>{review.comment}</p>

                        {review.createdAt && (
                          <small>
                            {new Date(review.createdAt).toLocaleDateString()}
                          </small>
                        )}

                        {Number(review.customerId) === customerId && (
                          <span className="market-my-review-label">
                            Your Review
                          </span>
                        )}
                      </article>
                    ))
                  )}
                </div>

                <div className="market-review-form-section">
                  {!isCustomerLoggedIn ? (
                    <div className="market-review-login-message">
                      <h3>Login Required</h3>
                      <p>
                        Please login with your customer account to write a
                        review and rating.
                      </p>
                      <Link to="/customer-login">
                        Customer Login →
                      </Link>
                    </div>
                  ) : myReview && !editingReview ? (
                    <div className="market-own-review-actions">
                      <h3>Your Review</h3>
                      <p>
                        You have already submitted a review for this product.
                        You can edit or delete your review.
                      </p>

                      <div>
                        <button
                          type="button"
                          className="market-review-edit-button"
                          onClick={() => {
                            setReviewRating(Number(myReview.rating) || 5)
                            setReviewComment(myReview.comment || '')
                            setEditingReview(true)
                            setReviewError('')
                            setReviewSuccess('')
                          }}
                        >
                          ✏️ Edit Review
                        </button>

                        <button
                          type="button"
                          className="market-review-delete-button"
                          onClick={handleDeleteReview}
                          disabled={savingReview}
                        >
                          {savingReview ? 'Deleting...' : '🗑 Delete Review'}
                        </button>
                      </div>
                    </div>
                  ) : (
                    <>
                      <h3>
                        {editingReview ? 'Edit Your Review' : 'Write a Review'}
                      </h3>

                      <form
                        className="market-review-form"
                        onSubmit={handleSubmitReview}
                      >
                        <label>Choose Your Rating</label>

                        <div className="market-star-picker">
                          {[1, 2, 3, 4, 5].map(star => (
                            <button
                              key={star}
                              type="button"
                              className={
                                star <= reviewRating ? 'selected' : ''
                              }
                              onClick={() => setReviewRating(star)}
                              aria-label={`${star} star rating`}
                            >
                              ★
                            </button>
                          ))}
                        </div>

                        <span className="market-rating-hint">
                          {reviewRating} out of 5 stars
                        </span>

                        <label htmlFor="market-review-comment">
                          Your Comment
                        </label>

                        <textarea
                          id="market-review-comment"
                          value={reviewComment}
                          onChange={e => setReviewComment(e.target.value)}
                          placeholder="Share your experience with this product..."
                          maxLength={1000}
                          rows={4}
                          required
                        />

                        <small className="market-review-char-count">
                          {reviewComment.length}/1000 characters
                        </small>

                        <button
                          type="submit"
                          className="market-review-submit"
                          disabled={savingReview}
                        >
                          {savingReview
                            ? 'Saving Review...'
                            : editingReview
                            ? 'Update Review'
                            : 'Submit Review'}
                        </button>

                        {editingReview && (
                          <button
                            type="button"
                            className="market-review-cancel"
                            onClick={() => {
                              setEditingReview(false)
                              setReviewComment('')
                              setReviewRating(5)
                              setReviewError('')
                            }}
                            disabled={savingReview}
                          >
                            Cancel Editing
                          </button>
                        )}
                      </form>
                    </>
                  )}
                </div>
              </div>
            )}
          </section>
        </div>
      )}

      {cartOpen && (
        <div
          className="market-cart-overlay"
          onClick={() => {
            setCartOpen(false)
            setCheckoutOpen(false)
          }}
        >
          <aside
            className="market-cart-panel"
            onClick={e => e.stopPropagation()}
          >
            <div className="market-cart-heading">
              <div>
                <span>{checkoutOpen ? 'ORDER DETAILS' : 'YOUR SHOPPING'}</span>
                <h2>
                  {checkoutOpen ? 'Checkout' : `My Cart (${cartCount})`}
                </h2>
              </div>

              <button
                className="market-close-cart"
                onClick={() => {
                  setCartOpen(false)
                  setCheckoutOpen(false)
                }}
              >
                ✕
              </button>
            </div>

            {checkoutError && (
              <div className="market-checkout-error">
                {checkoutError}
              </div>
            )}

            {cartItems.length === 0 ? (
              <div className="market-cart-empty">
                <span>🛒</span>
                <h3>Your cart is empty</h3>
                <p>Add fresh products to get started.</p>
                <button onClick={() => setCartOpen(false)}>
                  Continue Shopping
                </button>
              </div>
            ) : checkoutOpen ? (
              <div className="market-checkout">
                <h3 className="market-checkout-heading">
                  Delivery Information
                </h3>

                <p className="market-checkout-description">
                  Enter your details to place your fresh farm order.
                </p>

                <div className="market-checkout-summary">
                  <strong>Order Summary</strong>
                  <p>{cartCount} item(s) in your cart</p>
                  <p>Total Amount: ₹{cartTotal.toFixed(2)}</p>
                </div>

                <form
                  className="market-checkout-form"
                  onSubmit={handlePlaceOrder}
                >
                  <label>
                    Customer Name
                    <input
                      type="text"
                      name="customerName"
                      placeholder="Enter your full name"
                      value={customer.customerName}
                      onChange={handleCustomerChange}
                      required
                    />
                  </label>

                  <label>
                    Email Address
                    <input
                      type="email"
                      name="customerEmail"
                      placeholder="Enter your email"
                      value={customer.customerEmail}
                      onChange={handleCustomerChange}
                      required
                    />
                  </label>

                  <label>
                    Mobile Number
                    <input
                      type="tel"
                      name="customerMobile"
                      placeholder="10 digit mobile number"
                      value={customer.customerMobile}
                      onChange={handleCustomerChange}
                      pattern="[0-9]{10}"
                      maxLength="10"
                      required
                    />
                  </label>

                  <label>
                    Delivery Address
                    <textarea
                      name="deliveryAddress"
                      placeholder="Enter your complete delivery address"
                      value={customer.deliveryAddress}
                      onChange={handleCustomerChange}
                      required
                    />
                  </label>

                  <button
                    className="market-place-order"
                    type="submit"
                    disabled={placingOrder}
                  >
                    {placingOrder
                      ? 'Placing Order...'
                      : `Place Order • ₹${cartTotal.toFixed(2)}`}
                  </button>
                </form>

                <button
                  className="market-checkout-back"
                  onClick={() => {
                    setCheckoutOpen(false)
                    setCheckoutError('')
                  }}
                  disabled={placingOrder}
                >
                  ← Back to Cart
                </button>

                <p className="market-checkout-description">
                  Your order will be placed directly with the farmer.
                </p>
              </div>
            ) : (
              <>
                <div className="market-cart-items">
                  {cartItems.map(item => (
                    <div className="market-cart-item" key={item.product.id}>
                      <img
                        src={getProductImage(item.product)}
                        alt={item.product.productName}
                        onError={e => {
                          e.currentTarget.onerror = null
                          e.currentTarget.src = fallbackImage
                        }}
                      />

                      <div className="market-cart-item-info">
                        <strong>{item.product.productName}</strong>

                        <span>
                          ₹{Number(item.product.price).toFixed(2)}
                          {' / '}
                          {item.product.unit}
                        </span>

                        <div className="market-quantity-control">
                          <button
                            onClick={() =>
                              changeQuantity(item.product.id, -1)
                            }
                          >
                            −
                          </button>

                          <strong>{item.quantity}</strong>

                          <button
                            disabled={
                              item.quantity >= Number(item.product.quantity)
                            }
                            onClick={() =>
                              changeQuantity(item.product.id, 1)
                            }
                          >
                            +
                          </button>
                        </div>
                      </div>

                      <div className="market-cart-item-end">
                        <strong>
                          ₹{(
                            Number(item.product.price) * item.quantity
                          ).toFixed(2)}
                        </strong>

                        <button
                          onClick={() => removeFromCart(item.product.id)}
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="market-cart-summary">
                  <div>
                    <span>Total Items</span>
                    <strong>{cartCount}</strong>
                  </div>

                  <div className="market-cart-total">
                    <span>Subtotal</span>
                    <strong>₹{cartTotal.toFixed(2)}</strong>
                  </div>

                  <p>
                    Delivery charges, if any, will be calculated later.
                  </p>

                  <button
                    onClick={() => {
                      setCheckoutError('')
                      setCheckoutOpen(true)
                    }}
                  >
                    Proceed to Checkout →
                  </button>
                </div>
              </>
            )}
          </aside>
        </div>
      )}
    </div>
  )
}

export default CustomerMarketplace