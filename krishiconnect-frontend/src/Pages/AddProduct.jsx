
import { useState } from 'react'
import { API_BASE } from "../config"
import { Link } from 'react-router-dom'
import './AddProduct.css'

function AddProduct() {
  const [product, setProduct] = useState({
    productName: '',
    category: '',
    description: '',
    price: '',
    quantity: '',
    unit: 'kg'
  })

  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target

    setProduct((previous) => ({
      ...previous,
      [name]: value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (loading) return

    const farmerId = localStorage.getItem('farmerId')
    const farmerToken = localStorage.getItem('farmerToken')

    if (!farmerId || !farmerToken) {
      alert('Farmer login session missing. Please login again.')
      return
    }

    if (!product.productName.trim()) {
      alert('Please enter product name.')
      return
    }

    if (!product.category) {
      alert('Please select product category.')
      return
    }

    if (!product.price || Number(product.price) <= 0) {
      alert('Please enter a valid product price.')
      return
    }

    if (
      product.quantity === '' ||
      !Number.isInteger(Number(product.quantity)) ||
      Number(product.quantity) < 1
    ) {
      alert('Please enter a valid quantity.')
      return
    }

    if (!product.description.trim()) {
      alert('Please enter product description.')
      return
    }

    setLoading(true)

    try {
      const response = await fetch(
        `${API_BASE}/api/products/add/${farmerId}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${farmerToken}`
          },
          body: JSON.stringify({
            productName: product.productName.trim(),
            category: product.category,
            description: product.description.trim(),
            price: Number(product.price),
            quantity: Number(product.quantity),
            unit: product.unit
          })
        }
      )

      const responseText = await response.text()

      let data = {}

      if (responseText.trim()) {
        try {
          data = JSON.parse(responseText)
        } catch {
          data = { message: responseText }
        }
      }

      if (!response.ok) {
        throw new Error(
          data.message ||
          `Failed to add product. Server status: ${response.status}`
        )
      }

      alert(data.message || 'Product added successfully!')

      setProduct({
        productName: '',
        category: '',
        description: '',
        price: '',
        quantity: '',
        unit: 'kg'
      })

    } catch (error) {
      console.error('Add Product Error:', error)
      alert('Error: ' + error.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="add-product-page">

      <div className="add-product-header">
        <div>
          <p className="add-product-tag">
            KRISHICONNECT FARMER PANEL
          </p>

          <h1>Add New Product 🌱</h1>

          <p>
            List your fresh farm products for customers.
          </p>
        </div>

        <Link
          to="/dashboard/products"
          className="back-products-btn"
        >
          ← My Products
        </Link>
      </div>

      <div className="add-product-card">

        <h2>Product Information</h2>

        <p className="form-subtitle">
          Enter your product details below.
        </p>

        <form onSubmit={handleSubmit}>

          <div className="add-form-grid">

            <div className="add-form-group">
              <label>Product Name *</label>

              <input
                type="text"
                name="productName"
                placeholder="Example: Fresh Tomatoes"
                value={product.productName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="add-form-group">
              <label>Category *</label>

              <select
                name="category"
                value={product.category}
                onChange={handleChange}
                required
              >
                <option value="">Select Category</option>
                <option value="Vegetables">Vegetables</option>
                <option value="Fruits">Fruits</option>
                <option value="Grains">Grains</option>
                <option value="Pulses">Pulses</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="add-form-group">
              <label>Price (₹) *</label>

              <input
                type="number"
                name="price"
                placeholder="Enter price"
                min="0.01"
                step="0.01"
                value={product.price}
                onChange={handleChange}
                required
              />
            </div>

            <div className="add-form-group">
              <label>Quantity *</label>

              <input
                type="number"
                name="quantity"
                placeholder="Enter quantity"
                min="1"
                step="1"
                value={product.quantity}
                onChange={handleChange}
                required
              />
            </div>

            <div className="add-form-group">
              <label>Unit *</label>

              <select
                name="unit"
                value={product.unit}
                onChange={handleChange}
                required
              >
                <option value="kg">Kilogram (kg)</option>
                <option value="dozen">Dozen</option>
                <option value="piece">Piece</option>
                <option value="quintal">Quintal</option>
              </select>
            </div>

            <div className="add-form-group full-width">
              <label>Description *</label>

              <textarea
                name="description"
                placeholder="Describe your fresh farm product..."
                rows="5"
                value={product.description}
                onChange={handleChange}
                required
              />
            </div>

          </div>

          <div className="add-form-actions">

            <Link
              to="/dashboard/products"
              className="cancel-product-btn"
            >
              Cancel
            </Link>

            <button
              type="submit"
              className="save-product-btn"
              disabled={loading}
            >
              {loading ? 'Adding Product...' : '+ Add Product'}
            </button>

          </div>

        </form>
      </div>
    </div>
  )
}

export default AddProduct
