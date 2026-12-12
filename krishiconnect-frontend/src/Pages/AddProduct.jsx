
import { useState } from 'react'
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

    setLoading(true)

    try {
      const response = await fetch(
        'http://localhost:8080/api/products/add/1',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            productName: product.productName,
            category: product.category,
            description: product.description,
            price: Number(product.price),
            quantity: Number(product.quantity),
            unit: product.unit
          })
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Product could not be added')
      }

      alert('Product added successfully!')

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
