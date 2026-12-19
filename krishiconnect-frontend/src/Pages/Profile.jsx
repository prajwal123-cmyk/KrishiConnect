
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './Profile.css'

function Profile() {
  const navigate = useNavigate()

  const farmerId = localStorage.getItem('farmerId')
  const farmerToken = localStorage.getItem('farmerToken')

  const [profile, setProfile] = useState({
    fullName: '',
    email: '',
    mobileNumber: '',
    address: '',
    village: '',
    district: '',
    state: ''
  })

  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState('')
  const [messageType, setMessageType] = useState('')

  useEffect(() => {
    const fetchProfile = async () => {
      if (!farmerId || !farmerToken) {
        navigate('/login')
        return
      }

      try {
        const response = await fetch(
          `https://krishiconnect-0vv3.onrender.com/api/farmers/profile/${farmerId}`,
          {
            headers: {
              Authorization: `Bearer ${farmerToken}`,
              'Content-Type': 'application/json'
            }
          }
        )

        if (!response.ok) {
          throw new Error(`Unable to load profile (${response.status})`)
        }

        const data = await response.json()
        setProfile(data)

      } catch (error) {
        console.error('Profile loading error:', error)
        setMessage(error.message || 'Profile load failed!')
        setMessageType('error')
      } finally {
        setLoading(false)
      }
    }

    fetchProfile()
  }, [farmerId, farmerToken, navigate])

  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)
    setMessage('')

    try {
      const response = await fetch(
        `https://krishiconnect-0vv3.onrender.com/api/farmers/profile/update/${farmerId}`,
        {
          method: 'PUT',
          headers: {
            Authorization: `Bearer ${farmerToken}`,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            fullName: profile.fullName,
            mobileNumber: profile.mobileNumber,
            address: profile.address,
            village: profile.village,
            district: profile.district,
            state: profile.state
          })
        }
      )

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.message || `Update failed (${response.status})`)
      }

      localStorage.setItem('farmerName', profile.fullName)

      setMessage(result.message || 'Profile updated successfully!')
      setMessageType('success')

    } catch (error) {
      console.error('Profile update error:', error)
      setMessage(error.message || 'Something went wrong!')
      setMessageType('error')
    } finally {
      setSaving(false)
    }
  }

  const initials = profile.fullName
    ? profile.fullName.trim().split(/\s+/).slice(0, 2).map(word => word[0]).join('').toUpperCase()
    : 'F'

  if (loading) {
    return (
      <div className="profile-loading">
        <div className="profile-spinner"></div>
        <p>Loading your profile...</p>
      </div>
    )
  }

  return (
    <div className="profile-page">

      <div className="profile-topbar">
        <div className="profile-brand">
          <span className="profile-brand-icon">🌾</span>
          <span>KrishiConnect</span>
        </div>

        <button
          className="profile-back-btn"
          type="button"
          onClick={() => navigate('/dashboard')}
        >
          ← Back to Dashboard
        </button>
      </div>

      <div className="profile-content">

        <div className="profile-page-heading">
          <div>
            <span className="profile-eyebrow">ACCOUNT MANAGEMENT</span>
            <h1>My Profile</h1>
            <p>Manage your personal information and farmer account details.</p>
          </div>

          <div className="profile-heading-icon">👨‍🌾</div>
        </div>

        <div className="profile-layout">

          <aside className="profile-summary-card">

            <div className="profile-cover">
              <span>🌱</span>
            </div>

            <div className="profile-avatar-wrapper">
              <div className="profile-avatar">
                {initials}
              </div>
            </div>

            <div className="profile-summary-info">
              <h2>{profile.fullName || 'Farmer Name'}</h2>
              <p>{profile.email || 'Email not available'}</p>

              <span className="profile-account-badge">
                <span></span> Farmer Account
              </span>
            </div>

            <div className="profile-summary-divider"></div>

            <div className="profile-summary-detail">
              <span>📱</span>
              <div>
                <small>Mobile Number</small>
                <strong>{profile.mobileNumber || 'Not added'}</strong>
              </div>
            </div>

            <div className="profile-summary-detail">
              <span>📍</span>
              <div>
                <small>Location</small>
                <strong>
                  {[profile.village, profile.district]
                    .filter(Boolean).join(', ') || 'Not added'}
                </strong>
              </div>
            </div>

            <div className="profile-summary-note">
              🌿 Keep your profile updated so customers can connect with you.
            </div>

          </aside>

          <section className="profile-edit-card">

            <div className="profile-card-heading">
              <div>
                <h2>Personal Information</h2>
                <p>Update your details using the form below.</p>
              </div>
              <span className="profile-edit-icon">✎</span>
            </div>

            {message && (
              <div className={`profile-alert ${messageType}`}>
                {messageType === 'success' ? '✓ ' : '⚠ '}
                {message}
              </div>
            )}

            <form onSubmit={handleSubmit}>

              <div className="profile-form-section">
                <h3>Basic Details</h3>
                <div className="profile-form-grid">

                  <div className="profile-field">
                    <label>Full Name <span>*</span></label>
                    <input
                      type="text"
                      name="fullName"
                      placeholder="Enter your full name"
                      value={profile.fullName || ''}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="profile-field">
                    <label>Email Address</label>
                    <input
                      type="email"
                      value={profile.email || ''}
                      readOnly
                      className="profile-readonly"
                    />
                    <small>Email address cannot be changed here.</small>
                  </div>

                  <div className="profile-field">
                    <label>Mobile Number <span>*</span></label>
                    <input
                      type="tel"
                      name="mobileNumber"
                      placeholder="Enter mobile number"
                      value={profile.mobileNumber || ''}
                      onChange={handleChange}
                      required
                    />
                  </div>

                </div>
              </div>

              <div className="profile-form-section">
                <h3>Address Information</h3>

                <div className="profile-form-grid">

                  <div className="profile-field profile-full-width">
                    <label>Complete Address</label>
                    <input
                      type="text"
                      name="address"
                      placeholder="House number, street, area"
                      value={profile.address || ''}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="profile-field">
                    <label>Village</label>
                    <input
                      type="text"
                      name="village"
                      placeholder="Enter village"
                      value={profile.village || ''}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="profile-field">
                    <label>District</label>
                    <input
                      type="text"
                      name="district"
                      placeholder="Enter district"
                      value={profile.district || ''}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="profile-field">
                    <label>State</label>
                    <input
                      type="text"
                      name="state"
                      placeholder="Enter state"
                      value={profile.state || ''}
                      onChange={handleChange}
                    />
                  </div>

                </div>
              </div>

              <div className="profile-form-footer">
                <span>Fields marked * are required.</span>

                <button
                  type="submit"
                  className="profile-save-btn"
                  disabled={saving}
                >
                  {saving ? 'Saving Changes...' : '✓  Save Changes'}
                </button>
              </div>

            </form>
          </section>

        </div>

        <footer className="profile-footer">
          © 2026 KrishiConnect | Connecting Farmers. Delivering Freshness.
        </footer>

      </div>
    </div>
  )
}

export default Profile
