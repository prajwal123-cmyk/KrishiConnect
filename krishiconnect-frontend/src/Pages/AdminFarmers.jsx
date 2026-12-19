import React, { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./AdminFarmers.css";

function AdminFarmers() {
  const navigate = useNavigate();

  const [farmers, setFarmers] = useState([]);
  const [selectedFarmer, setSelectedFarmer] = useState(null);
  const [search, setSearch] = useState("");
  const [districtFilter, setDistrictFilter] = useState("All");
  const [villageFilter, setVillageFilter] = useState("All");
  const [stateFilter, setStateFilter] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({});
  const [updateLoading, setUpdateLoading] = useState(false);
  const [updateError, setUpdateError] = useState("");
  const [updateSuccess, setUpdateSuccess] = useState("");

  const itemsPerPage = 5;

  useEffect(() => {
    fetchFarmers();
  }, []);

  const fetchFarmers = async () => {
    const token = localStorage.getItem("adminToken");

    if (!token) {
      navigate("/admin-login");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        "https://krishiconnect-0vv3.onrender.com/api/admin/farmers",
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      if (response.status === 401 || response.status === 403) {
        setError("Access denied. Please login again as Admin.");
        return;
      }

      if (!response.ok) {
        throw new Error("Unable to fetch farmers.");
      }

      const data = await response.json();
      setFarmers(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  const districts = useMemo(
    () => [...new Set(farmers.map((f) => f.district?.trim()).filter(Boolean))].sort(),
    [farmers]
  );

  const villages = useMemo(
    () => [...new Set(farmers.map((f) => f.village?.trim()).filter(Boolean))].sort(),
    [farmers]
  );

  const states = useMemo(
    () => [...new Set(farmers.map((f) => f.state?.trim()).filter(Boolean))].sort(),
    [farmers]
  );

  const filteredFarmers = useMemo(() => {
    const searchText = search.toLowerCase().trim();

    return farmers.filter((farmer) => {
      const matchesSearch =
        farmer.fullName?.toLowerCase().includes(searchText) ||
        farmer.email?.toLowerCase().includes(searchText) ||
        farmer.mobileNumber?.includes(searchText);

      const matchesDistrict =
        districtFilter === "All" ||
        farmer.district?.trim() === districtFilter;

      const matchesVillage =
        villageFilter === "All" ||
        farmer.village?.trim() === villageFilter;

      const matchesState =
        stateFilter === "All" ||
        farmer.state?.trim() === stateFilter;

      return matchesSearch && matchesDistrict && matchesVillage && matchesState;
    });
  }, [farmers, search, districtFilter, villageFilter, stateFilter]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredFarmers.length / itemsPerPage)
  );

  const currentFarmers = filteredFarmers.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const resetFilters = () => {
    setSearch("");
    setDistrictFilter("All");
    setVillageFilter("All");
    setStateFilter("All");
    setCurrentPage(1);
  };

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    localStorage.removeItem("adminEmail");
    navigate("/admin-login");
  };

  const openFarmerDetails = (farmer) => {
    setSelectedFarmer(farmer);
    setIsEditing(false);
    setUpdateError("");
    setUpdateSuccess("");
  };

  const closeFarmerDetails = () => {
    setSelectedFarmer(null);
    setIsEditing(false);
    setUpdateError("");
    setUpdateSuccess("");
  };

  const handleEdit = () => {
    setEditForm({
      fullName: selectedFarmer.fullName || "",
      email: selectedFarmer.email || "",
      mobileNumber: selectedFarmer.mobileNumber || "",
      address: selectedFarmer.address || "",
      village: selectedFarmer.village || "",
      district: selectedFarmer.district || "",
      state: selectedFarmer.state || "",
    });

    setUpdateError("");
    setUpdateSuccess("");
    setIsEditing(true);
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;

    setEditForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleUpdateFarmer = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("adminToken");

    if (!token) {
      navigate("/admin-login");
      return;
    }

    if (
      !editForm.fullName.trim() ||
      !editForm.email.trim() ||
      !editForm.mobileNumber.trim()
    ) {
      setUpdateError("Name, Email and Mobile Number are required.");
      return;
    }

    if (!/^\d{10}$/.test(editForm.mobileNumber.trim())) {
      setUpdateError("Mobile number must contain exactly 10 digits.");
      return;
    }

    try {
      setUpdateLoading(true);
      setUpdateError("");
      setUpdateSuccess("");

      const response = await fetch(
        `https://krishiconnect-0vv3.onrender.com/api/admin/farmers/${selectedFarmer.id}`,
        {
          method: "PUT",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            fullName: editForm.fullName.trim(),
            email: editForm.email.trim(),
            mobileNumber: editForm.mobileNumber.trim(),
            address: editForm.address,
            village: editForm.village,
            district: editForm.district,
            state: editForm.state,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to update farmer details.");
      }

      setFarmers((previous) =>
        previous.map((farmer) =>
          farmer.id === selectedFarmer.id ? data : farmer
        )
      );

      setSelectedFarmer(data);
      setIsEditing(false);
      setUpdateSuccess("Farmer details updated successfully!");
    } catch (err) {
      setUpdateError(err.message || "Something went wrong.");
    } finally {
      setUpdateLoading(false);
    }
  };

  return (
    <div className="af-layout">

      {/* SIDEBAR */}
      <aside className="af-sidebar">
        <Link to="/admin-dashboard" className="af-brand">
          <div className="af-brand-logo">🌿</div>
          <div>
            <h2>KrishiConnect</h2>
            <p>Fresh Produce • Better Tomorrow</p>
          </div>
        </Link>

        <div className="af-menu-label">MAIN MENU</div>

        <nav className="af-navigation">
          <Link to="/admin-dashboard" className="af-nav-link">
            <span>⌂</span> Dashboard
          </Link>
          <Link to="/admin/farmers" className="af-nav-link active">
            <span>♟</span> Farmers
          </Link>
          <Link to="/admin/customers" className="af-nav-link">
            <span>♙</span> Customers
          </Link>
          <Link to="/admin/products" className="af-nav-link">
            <span>▣</span> Products
          </Link>
          <Link to="/admin/orders" className="af-nav-link">
            <span>▤</span> Orders
          </Link>
          <Link to="/admin/reports" className="af-nav-link">
            <span>▥</span> Reports
          </Link>
          <Link to="/admin/settings" className="af-nav-link">
            <span>⚙</span> Settings
          </Link>
        </nav>

        <div className="af-sidebar-bottom">
          <div className="af-sidebar-message">
            <div className="af-growing-icon">🌱</div>
            <h3>Growing Together</h3>
            <p>Empowering farmers, building a better tomorrow.</p>
          </div>

          <button className="af-logout" onClick={handleLogout}>
            ⇥ <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* MAIN AREA */}
      <main className="af-main">

        {/* TOPBAR */}
        <header className="af-topbar">
          <div className="af-global-search">
            <span>⌕</span>
            <input
              type="text"
              placeholder="Search farmers by name, email or mobile..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setCurrentPage(1);
              }}
            />
            <small>Ctrl + K</small>
          </div>

          <div className="af-topbar-right">
            <button className="af-notification" type="button" title="Notifications">
              ♧ <span>3</span>
            </button>
            <div className="af-admin-profile">
              <div className="af-admin-avatar">A</div>
              <div>
                <strong>Admin</strong>
                <small>Super Admin</small>
              </div>
            </div>
          </div>
        </header>

        <div className="af-content">

          {/* HERO BANNER */}
          <section className="af-hero">
            <div className="af-hero-content">
              <span className="af-eyebrow">🌿 FARMERS MANAGEMENT</span>
              <h1>Farmers <span>Management</span></h1>
              <p>
                Manage and view all registered farmers on KrishiConnect platform.
              </p>
            </div>

            <div className="af-hero-art">
              <span className="af-hero-leaf leaf-one">🌿</span>
              <span className="af-hero-leaf leaf-two">🌱</span>
              <span className="af-hero-leaf leaf-three">🍃</span>
              <div className="af-hero-slogan">
                Digital India
                <strong>Green India</strong>
              </div>
            </div>

            <button className="af-refresh-btn" onClick={fetchFarmers}>
              ↻ Refresh
            </button>
          </section>

          {/* STAT CARDS */}
          <section className="af-stats-grid">
            <div className="af-stat-card stat-green">
              <div className="af-stat-icon">♟</div>
              <div>
                <p>Total Farmers</p>
                <h2>{farmers.length.toLocaleString("en-IN")}</h2>
                <small>Registered accounts</small>
              </div>
            </div>

            <div className="af-stat-card stat-blue">
              <div className="af-stat-icon">⌖</div>
              <div>
                <p>Total Districts</p>
                <h2>{districts.length.toLocaleString("en-IN")}</h2>
                <small>Districts represented</small>
              </div>
            </div>

            <div className="af-stat-card stat-orange">
              <div className="af-stat-icon">⌂</div>
              <div>
                <p>Total Villages</p>
                <h2>{villages.length.toLocaleString("en-IN")}</h2>
                <small>Villages represented</small>
              </div>
            </div>

            <div className="af-stat-card stat-purple">
              <div className="af-stat-icon">✓</div>
              <div>
                <p>Filtered Farmers</p>
                <h2>{filteredFarmers.length.toLocaleString("en-IN")}</h2>
                <small>Matching records</small>
              </div>
            </div>
          </section>

          {/* FILTERS */}
          <section className="af-filter-panel">
            <div className="af-search-box">
              <span>⌕</span>
              <input
                type="text"
                placeholder="Search by name, email or mobile..."
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setCurrentPage(1);
                }}
              />
            </div>

            <select
              value={districtFilter}
              onChange={(e) => {
                setDistrictFilter(e.target.value);
                setCurrentPage(1);
              }}
            >
              <option value="All">All Districts</option>
              {districts.map((district) => (
                <option key={district} value={district}>{district}</option>
              ))}
            </select>

            <select
              value={villageFilter}
              onChange={(e) => {
                setVillageFilter(e.target.value);
                setCurrentPage(1);
              }}
            >
              <option value="All">All Villages</option>
              {villages.map((village) => (
                <option key={village} value={village}>{village}</option>
              ))}
            </select>

            <select
              value={stateFilter}
              onChange={(e) => {
                setStateFilter(e.target.value);
                setCurrentPage(1);
              }}
            >
              <option value="All">All States</option>
              {states.map((state) => (
                <option key={state} value={state}>{state}</option>
              ))}
            </select>

            <button className="af-reset-btn" onClick={resetFilters}>
              ↻ Reset
            </button>
          </section>

          {/* TABLE AND PROFILE */}
          <div className={`af-workspace ${selectedFarmer ? "has-profile" : ""}`}>
            <section className="af-table-panel">
              <div className="af-table-heading">
                <div>
                  <h2><span>♟</span> Registered Farmers</h2>
                  <p>{filteredFarmers.length} farmers found</p>
                </div>
                <span className="af-record-count">
                  {filteredFarmers.length} Records
                </span>
              </div>

              {loading ? (
                <div className="af-message">
                  <div className="af-loader"></div>
                  <p>Loading farmers...</p>
                </div>
              ) : error ? (
                <div className="af-error">
                  <h3>Unable to load farmers</h3>
                  <p>{error}</p>
                  <button onClick={fetchFarmers}>Try Again</button>
                </div>
              ) : filteredFarmers.length === 0 ? (
                <div className="af-message">
                  <span>🔍</span>
                  <h3>No farmers found</h3>
                  <p>Try changing your search or filters.</p>
                </div>
              ) : (
                <>
                  <div className="af-table-wrapper">
                    <table className="af-table">
                      <thead>
                        <tr>
                          <th>ID</th>
                          <th>Farmer Details</th>
                          <th>Contact</th>
                          <th>Village</th>
                          <th>District</th>
                          <th>State</th>
                          <th>Action</th>
                        </tr>
                      </thead>

                      <tbody>
                        {currentFarmers.map((farmer) => (
                          <tr
                            key={farmer.id}
                            className={
                              selectedFarmer?.id === farmer.id ? "selected-row" : ""
                            }
                          >
                            <td className="af-id">#{farmer.id}</td>

                            <td>
                              <div className="af-farmer-cell">
                                <div className="af-farmer-avatar">
                                  {farmer.fullName?.charAt(0)?.toUpperCase() || "F"}
                                </div>
                                <div>
                                  <strong>{farmer.fullName}</strong>
                                  <small>Registered Farmer</small>
                                </div>
                              </div>
                            </td>

                            <td>
                              <div className="af-contact-cell">
                                <strong>☎ {farmer.mobileNumber || "—"}</strong>
                                <small>✉ {farmer.email || "—"}</small>
                              </div>
                            </td>

                            <td>{farmer.village?.trim() || "—"}</td>
                            <td>{farmer.district || "—"}</td>
                            <td>{farmer.state || "—"}</td>

                            <td>
                              <button
                                className="af-view-btn"
                                onClick={() => openFarmerDetails(farmer)}
                              >
                                ◉ View
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <div className="af-pagination">
                    <p>
                      Showing {(currentPage - 1) * itemsPerPage + 1}–
                      {Math.min(currentPage * itemsPerPage, filteredFarmers.length)}
                      {" "}of {filteredFarmers.length} farmers
                    </p>

                    <div>
                      <button
                        disabled={currentPage === 1}
                        onClick={() => setCurrentPage((p) => p - 1)}
                      >
                        ‹
                      </button>
                      <span>{currentPage} / {totalPages}</span>
                      <button
                        disabled={currentPage === totalPages}
                        onClick={() => setCurrentPage((p) => p + 1)}
                      >
                        ›
                      </button>
                    </div>
                  </div>
                </>
              )}
            </section>

            {/* RIGHT FARMER PROFILE PANEL */}
            {selectedFarmer && (
              <aside className="af-profile-panel">
                <div className="af-profile-header">
                  <h3>♟ Farmer Details</h3>
                  <button onClick={closeFarmerDetails}>×</button>
                </div>

                {isEditing ? (
                  <div className="af-profile-body">
                    <h3 className="af-edit-title">Edit Farmer Details</h3>

                    <form onSubmit={handleUpdateFarmer}>
                      {[
                        ["fullName", "Full Name"],
                        ["email", "Email Address"],
                        ["mobileNumber", "Mobile Number"],
                        ["village", "Village"],
                        ["district", "District"],
                        ["state", "State"],
                      ].map(([name, label]) => (
                        <div className="af-edit-field" key={name}>
                          <label>{label}</label>
                          <input
                            type="text"
                            name={name}
                            value={editForm[name] || ""}
                            onChange={handleEditChange}
                            required={["fullName", "email", "mobileNumber"].includes(name)}
                          />
                        </div>
                      ))}

                      <div className="af-edit-field">
                        <label>Full Address</label>
                        <textarea
                          name="address"
                          rows="3"
                          value={editForm.address || ""}
                          onChange={handleEditChange}
                        />
                      </div>

                      {updateError && (
                        <div className="af-update-error">{updateError}</div>
                      )}

                      <button
                        className="af-save-btn"
                        type="submit"
                        disabled={updateLoading}
                      >
                        {updateLoading ? "Saving..." : "✓ Save Changes"}
                      </button>

                      <button
                        className="af-cancel-btn"
                        type="button"
                        onClick={() => {
                          setIsEditing(false);
                          setUpdateError("");
                        }}
                        disabled={updateLoading}
                      >
                        Cancel
                      </button>
                    </form>
                  </div>
                ) : (
                  <div className="af-profile-body">
                    <div className="af-profile-section">
                      <div className="af-large-avatar">
                        {selectedFarmer.fullName?.charAt(0)?.toUpperCase() || "F"}
                      </div>
                      <h2>{selectedFarmer.fullName}</h2>
                      <span className="af-status active">● Registered</span>
                      <p>Farmer ID: #{selectedFarmer.id}</p>
                    </div>

                    {updateSuccess && (
                      <div className="af-update-success">{updateSuccess}</div>
                    )}

                    <div className="af-profile-tabs">
                      <span className="active">Personal Details</span>
                    </div>

                    <div className="af-profile-info">
                      <div><span>✉</span><section><small>Email Address</small><strong>{selectedFarmer.email || "Not provided"}</strong></section></div>
                      <div><span>☎</span><section><small>Mobile Number</small><strong>{selectedFarmer.mobileNumber || "Not provided"}</strong></section></div>
                      <div><span>⌂</span><section><small>Village</small><strong>{selectedFarmer.village || "Not provided"}</strong></section></div>
                      <div><span>⌖</span><section><small>District</small><strong>{selectedFarmer.district || "Not provided"}</strong></section></div>
                      <div><span>◈</span><section><small>State</small><strong>{selectedFarmer.state || "Not provided"}</strong></section></div>
                      <div><span>⌂</span><section><small>Full Address</small><strong>{selectedFarmer.address || "Not provided"}</strong></section></div>
                    </div>

                    <div className="af-profile-note">
                      🌱 <div><strong>KrishiConnect Farmer</strong><p>Registered on the KrishiConnect platform.</p></div>
                    </div>

                    <button className="af-edit-btn" onClick={handleEdit}>
                      ✎ Edit Farmer Details
                    </button>
                  </div>
                )}
              </aside>
            )}
          </div>

          <footer className="af-footer">
            © 2026 KrishiConnect. Empowering Farmers, Connecting India.
          </footer>
        </div>
      </main>
    </div>
  );
}

export default AdminFarmers;