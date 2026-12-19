
import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import './MyProducts.css'

function MyProducts() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [editingId, setEditingId] = useState(null)
  const [stockEditingId, setStockEditingId] = useState(null)
  const [stockQuantity, setStockQuantity] = useState('')
  const [updatingStock, setUpdatingStock] = useState(false)
  const [search, setSearch] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')

  const farmerId = localStorage.getItem('farmerId')
  const farmerToken = localStorage.getItem('farmerToken')

  const [editForm, setEditForm] = useState({
    productName: '',
    category: '',
    description: '',
    price: '',
    quantity: '',
    unit: 'kg'
  })

  const fetchProducts = async () => {
    try {
      setLoading(true)

      if (!farmerId || !farmerToken) {
        throw new Error('Please login again. Farmer token not found.')
      }

      const response = await fetch(
        `https://krishiconnect-0vv3.onrender.com/api/products/farmer/${farmerId}`,
        {
          headers: {
            Authorization: `Bearer ${farmerToken}`
          }
        }
      )

      if (!response.ok) {
        throw new Error(
          response.status === 401
            ? 'Session expired. Please login again.'
            : response.status === 403
              ? 'You are not authorized to view these products.'
              : 'Unable to load products.'
        )
      }

      const data = await response.json()
      setProducts(Array.isArray(data) ? data : [])
      setError('')
    } catch (err) {
      console.error('Fetch Products Error:', err)
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchProducts()
  }, [])

  const categories = useMemo(() => [
    'All',
    ...new Set(products.map(p => p.category).filter(Boolean))
  ], [products])

  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      const name = product.productName || ''
      const description = product.description || ''

      const matchesSearch =
        name.toLowerCase().includes(search.toLowerCase()) ||
        description.toLowerCase().includes(search.toLowerCase())

      const matchesCategory =
        selectedCategory === 'All' ||
        product.category === selectedCategory

      return matchesSearch && matchesCategory
    })
  }, [products, search, selectedCategory])

  const totalStock = products.reduce(
    (total, product) => total + Number(product.quantity || 0),
    0
  )

  const handleEdit = (product) => {
    setEditingId(product.id)

    setEditForm({
      productName: product.productName || '',
      category: product.category || '',
      description: product.description || '',
      price: product.price ?? '',
      quantity: product.quantity ?? '',
      unit: product.unit || 'kg'
    })

    setMessage('')
  }

  const handleChange = (e) => {
    const { name, value } = e.target

    setEditForm(previous => ({
      ...previous,
      [name]: value
    }))
  }

  const handleUpdate = async (e) => {
    e.preventDefault()

    try {
      const response = await fetch(
        `https://krishiconnect-0vv3.onrender.com/api/products/update/${editingId}/${farmerId}`,
        {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${farmerToken}`
          },
          body: JSON.stringify({
            ...editForm,
            price: Number(editForm.price),
            quantity: Number(editForm.quantity)
          })
        }
      )

      if (!response.ok) {
        throw new Error('Product update failed.')
      }

      setEditingId(null)
      setMessage('Product updated successfully!')
      await fetchProducts()
    } catch (err) {
      console.error('Update Error:', err)
      setMessage('Error: ' + err.message)
    }
  }

  const handleStockEdit = (product) => {
    setStockEditingId(product.id)
    setStockQuantity(String(product.quantity ?? 0))
    setMessage('')
  }

  const handleStockUpdate = async (e, productId) => {
    e.preventDefault()

    const quantity = Number(stockQuantity)

    if (
      stockQuantity.trim() === '' ||
      !Number.isInteger(quantity) ||
      quantity < 0
    ) {
      setMessage('Error: Enter a valid whole stock quantity (0 or more).')
      return
    }

    try {
      setUpdatingStock(true)
      setMessage('')

      const response = await fetch(
        `https://krishiconnect-0vv3.onrender.com/api/products/stock/${productId}`,
        {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${farmerToken}`
          },
          body: JSON.stringify({ quantity })
        }
      )

      if (!response.ok) {
        let errorMessage = 'Unable to update product stock.'

        try {
          const errorData = await response.json()
          errorMessage = errorData.message || errorData.error || errorMessage
        } catch {
          // Keep the default error message.
        }

        throw new Error(errorMessage)
      }

      setStockEditingId(null)
      setStockQuantity('')
      setMessage('Product stock updated successfully!')

      await fetchProducts()
    } catch (err) {
      console.error('Stock Update Error:', err)
      setMessage('Error: ' + err.message)
    } finally {
      setUpdatingStock(false)
    }
  }

  const handleDelete = async (productId) => {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this product?'
    )

    if (!confirmDelete) return

    try {
      const response = await fetch(
        `https://krishiconnect-0vv3.onrender.com/api/products/delete/${productId}/${farmerId}`,
        {
          method: 'DELETE',
          headers: {
            Authorization: `Bearer ${farmerToken}`
          }
        }
      )

      if (!response.ok) {
        throw new Error('Product deletion failed.')
      }

      setMessage('Product deleted successfully!')
      await fetchProducts()
    } catch (err) {
      console.error('Delete Error:', err)
      setMessage('Error: ' + err.message)
    }
  }

  return (
    <div className="my-products-page">

      <header className="mp-navbar">
        <Link to="/dashboard" className="mp-brand">
          <span className="mp-brand-icon">K</span>
          <span>Krishi<span>Connect</span></span>
        </Link>

        <Link to="/dashboard" className="mp-dashboard-link">
          <span>←</span> Dashboard
        </Link>
      </header>

      <main className="mp-container">

        <section className="mp-heading">
          <div>
            <span className="mp-overline">FARMER MANAGEMENT</span>
            <h1>My Products</h1>
            <p>Manage your products, update prices and track your available stock.</p>
          </div>

          <Link to="/dashboard/add-product" className="mp-add-button">
            <span>＋</span> Add New Product
          </Link>
        </section>

        <section className="mp-stats">
          <div className="mp-stat-card">
            <div className="mp-stat-icon mp-green-icon">▦</div>
            <div>
              <span>Total Products</span>
              <strong>{products.length}</strong>
              <small>Products listed by you</small>
            </div>
          </div>

          <div className="mp-stat-card">
            <div className="mp-stat-icon mp-orange-icon">◈</div>
            <div>
              <span>Available Stock</span>
              <strong>{totalStock}</strong>
              <small>Total quantity across products</small>
            </div>
          </div>

          <div className="mp-stat-card">
            <div className="mp-stat-icon mp-blue-icon">✓</div>
            <div>
              <span>Showing Products</span>
              <strong>{filteredProducts.length}</strong>
              <small>Matching your current filters</small>
            </div>
          </div>
        </section>

        {message && (
          <div className={`mp-alert ${message.startsWith('Error') ? 'mp-alert-error' : 'mp-alert-success'}`}>
            <span>{message.startsWith('Error') ? '!' : '✓'}</span>
            {message}
            <button onClick={() => setMessage('')}>×</button>
          </div>
        )}

        <section className="mp-toolbar">
          <div className="mp-toolbar-title">
            <h2>Product Inventory</h2>
            <span>{products.length} items</span>
          </div>

          <div className="mp-filters">
            <div className="mp-search">
              <span>⌕</span>
              <input
                type="text"
                placeholder="Search products..."
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
            </div>

            <select
              value={selectedCategory}
              onChange={e => setSelectedCategory(e.target.value)}
              className="mp-category-select"
            >
              {categories.map(category => (
                <option key={category} value={category}>
                  {category === 'All' ? 'All Categories' : category}
                </option>
              ))}
            </select>
          </div>
        </section>

        {loading ? (
          <div className="mp-state">
            <div className="mp-spinner"></div>
            <h3>Loading your products</h3>
            <p>Please wait while we fetch your inventory.</p>
          </div>
        ) : error ? (
          <div className="mp-state">
            <div className="mp-state-icon">!</div>
            <h3>Unable to load products</h3>
            <p>{error}</p>
            <button className="mp-retry-button" onClick={fetchProducts}>
              Try Again
            </button>
          </div>
        ) : products.length === 0 ? (
          <div className="mp-state">
            <div className="mp-state-icon">＋</div>
            <h3>Your inventory is empty</h3>
            <p>Start adding your farm products to reach more customers.</p>
            <Link to="/dashboard/add-product" className="mp-add-button">
              Add Your First Product
            </Link>
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="mp-state">
            <div className="mp-state-icon">⌕</div>
            <h3>No products found</h3>
            <p>Try changing your search or category filter.</p>
            <button
              className="mp-retry-button"
              onClick={() => {
                setSearch('')
                setSelectedCategory('All')
              }}
            >
              Clear Filters
            </button>
          </div>
        ) : (
          <section className="mp-grid">
            {filteredProducts.map(product => (
              <article className="mp-product-card" key={product.id}>

                {editingId === product.id ? (
                  <form onSubmit={handleUpdate} className="mp-edit-form">
                    <div className="mp-edit-heading">
                      <h3>Edit Product</h3>
                      <button
                        type="button"
                        onClick={() => setEditingId(null)}
                      >
                        ×
                      </button>
                    </div>

                    <label>Product Name</label>
                    <input
                      name="productName"
                      value={editForm.productName}
                      onChange={handleChange}
                      required
                    />

                    <label>Category</label>
                    <input
                      name="category"
                      value={editForm.category}
                      onChange={handleChange}
                      required
                    />

                    <label>Description</label>
                    <textarea
                      name="description"
                      value={editForm.description}
                      onChange={handleChange}
                      rows="3"
                    />

                    <div className="mp-edit-row">
                      <div>
                        <label>Price (₹)</label>
                        <input
                          type="number"
                          name="price"
                          value={editForm.price}
                          onChange={handleChange}
                          min="0.01"
                          step="0.01"
                          required
                        />
                      </div>

                      <div>
                        <label>Quantity</label>
                        <input
                          type="number"
                          name="quantity"
                          value={editForm.quantity}
                          onChange={handleChange}
                          min="0"
                          step="1"
                          required
                        />
                      </div>
                    </div>

                    <label>Unit</label>
                    <input
                      name="unit"
                      value={editForm.unit}
                      onChange={handleChange}
                      required
                    />

                    <button type="submit" className="mp-save-button">
                      Save Changes
                    </button>
                  </form>
                ) : (
                  <>
                    <div className="mp-card-visual">
                      <div className="mp-product-symbol">✳</div>

                      <span className={`mp-available-badge ${Number(product.quantity) <= 0 ? 'mp-out-of-stock' : ''}`}>
                        <i></i>
                        {Number(product.quantity) <= 0 ? 'Out of Stock' : 'In Stock'}
                      </span>

                      <span className="mp-product-id">
                        ID #{product.id}
                      </span>
                    </div>

                    <div className="mp-card-content">
                      <div className="mp-product-category">
                        {product.category || 'General'}
                      </div>

                      <h3>{product.productName}</h3>

                      <p className="mp-product-description">
                        {product.description || 'Fresh farm product'}
                      </p>

                      <div className="mp-price-stock">
                        <div>
                          <span>PRICE</span>
                          <strong>₹{product.price}</strong>
                          <small>per {product.unit}</small>
                        </div>

                        <div>
                          <span>AVAILABLE STOCK</span>
                          <strong>{product.quantity}</strong>
                          <small>{product.unit}</small>
                        </div>
                      </div>

                      <div className="mp-stock-editor">
                        {stockEditingId === product.id ? (
                          <form onSubmit={(e) => handleStockUpdate(e, product.id)}>
                            <label>Enter New Stock Quantity</label>

                            <div className="mp-stock-input-row">
                              <input
                                type="number"
                                min="0"
                                step="1"
                                value={stockQuantity}
                                onChange={e => setStockQuantity(e.target.value)}
                                placeholder="Enter quantity"
                                required
                              />
                              <span>{product.unit}</span>
                            </div>

                            <div className="mp-stock-actions">
                              <button
                                type="submit"
                                className="mp-stock-save"
                                disabled={updatingStock}
                              >
                                {updatingStock ? 'Saving...' : 'Save Stock'}
                              </button>

                              <button
                                type="button"
                                className="mp-stock-cancel"
                                disabled={updatingStock}
                                onClick={() => {
                                  setStockEditingId(null)
                                  setStockQuantity('')
                                }}
                              >
                                Cancel
                              </button>
                            </div>
                          </form>
                        ) : (
                          <button
                            type="button"
                            className="mp-stock-update-button"
                            onClick={() => handleStockEdit(product)}
                          >
                            ↻ Update Stock
                          </button>
                        )}
                      </div>

                      <div className="mp-farmer-row">
                        <span className="mp-farmer-avatar">F</span>
                        <div>
                          <small>Listed by</small>
                          <strong>{product.farmer?.fullName || 'Your Farm'}</strong>
                        </div>
                      </div>

                      <div className="mp-card-actions">
                        <button
                          className="mp-edit-button"
                          onClick={() => handleEdit(product)}
                        >
                          ✎ Edit
                        </button>

                        <button
                          className="mp-delete-button"
                          onClick={() => handleDelete(product.id)}
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </>
                )}
              </article>
            ))}
          </section>
        )}

        <footer className="mp-footer">
          <span>© KrishiConnect · Farmer Marketplace</span>
          <Link to="/dashboard">Back to Dashboard ↑</Link>
        </footer>

      </main>
    </div>
  )
}

export default MyProducts
