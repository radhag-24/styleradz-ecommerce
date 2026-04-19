import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./AdminDashboard.css";

function AdminDashboard() {
  const navigate = useNavigate();

  const [stats, setStats] = useState({
    total: 0,
    featured: 0,
    trending: 0,
    categories: 0,
  });

  const [products, setProducts] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState("");
  const [modalData, setModalData] = useState([]);

  const adminToken = localStorage.getItem("admin_token");

  useEffect(() => {
    if (!adminToken) {
      navigate("/admin/adminlogin");
      return;
    }

    fetch("http://127.0.0.1:8000/api/admin/products", {
      headers: { Authorization: `Bearer ${adminToken}` },
    })
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);

        const categories = [...new Set(data.map((p) => p.category))];

        setStats({
          total: data.length,
          featured: data.filter((p) => p.is_featured).length,
          trending: data.filter((p) => p.is_trending).length,
          categories: categories.length,
        });
      });
  }, [adminToken]);

  const handleLogout = () => {
    localStorage.removeItem("admin_token");
    navigate("/admin/adminlogin");
  };

  // 🔥 HANDLE CARD CLICK
  const handleCardClick = (type) => {
    setModalType(type);
    setShowModal(true);

    if (type === "total") {
      setModalData(products);
    } else if (type === "featured") {
      setModalData(products.filter((p) => p.is_featured));
    } else if (type === "trending") {
      setModalData(products.filter((p) => p.is_trending));
    } else if (type === "categories") {
      const cats = [...new Set(products.map((p) => p.category))];
      setModalData(cats);
    }
  };

  return (
    <div className="admin-page">
      {/* NAVBAR */}
      <nav className="admin-nav">
        <div className="admin-nav-logo">
          <span>Style</span>Radz Admin
        </div>

        <div className="admin-nav-links">
          <span className="active">Dashboard</span>
          <span onClick={() => navigate("/admin/inventory")}>Inventory</span>
        </div>

        <div className="admin-nav-actions">
          <span onClick={() => navigate("/")}>← Store</span>
          <button onClick={handleLogout}>Logout</button>
        </div>
      </nav>

      {/* CONTENT */}
      <div className="admin-container">
        <h1 className="admin-page-title">Dashboard</h1>

        {/* 🔥 STATS */}
        <div className="admin-stats">
          <div className="stat-card" onClick={() => handleCardClick("total")}>
            <p className="stat-value">{stats.total}</p>
            <p className="stat-label">Total Products</p>
          </div>

          <div
            className="stat-card categories"
            onClick={() => handleCardClick("categories")}
          >
            <p className="stat-value">{stats.categories}</p>
            <p className="stat-label">Categories</p>
          </div>

          <div
            className="stat-card featured"
            onClick={() => handleCardClick("featured")}
          >
            <p className="stat-value">{stats.featured}</p>
            <p className="stat-label">Featured</p>
          </div>

          <div
            className="stat-card trending"
            onClick={() => handleCardClick("trending")}
          >
            <p className="stat-value">{stats.trending}</p>
            <p className="stat-label">Trending</p>
          </div>
        </div>

        {/* QUICK ACTIONS */}
        <div className="admin-quick-actions">
          <h2>Quick Actions</h2>

          <div className="action-cards">
            <div
              className="action-card"
              onClick={() => navigate("/admin/inventory")}
            >
              <span className="action-icon">📦</span>
              <h3>Manage Inventory</h3>
              <p>Add, edit or delete products</p>
            </div>

            <div className="action-card" onClick={() => navigate("/shop")}>
              <span className="action-icon">🛍️</span>
              <h3>View Store</h3>
              <p>See how the store looks</p>
            </div>
          </div>
        </div>
      </div>

      {/* 🔥 MODAL */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            {/* HEADER */}
            <div className="modal-header">
              <h2>{modalType.toUpperCase()}</h2>
              <button onClick={() => setShowModal(false)}>✖</button>
            </div>

            {/* CATEGORY VIEW */}
            {modalType === "categories" ? (
              <div className="category-list">
                {modalData.map((cat, i) => (
                  <div key={i} className="category-item">
                    {cat}
                  </div>
                ))}
              </div>
            ) : (
              /* PRODUCT VIEW */
              <div className="modal-table">
                <table>
                  <thead>
                    <tr>
                      <th>Image</th>
                      <th>Name</th>
                      <th>Category</th>
                      <th>Price</th>
                      <th>Stock</th>
                    </tr>
                  </thead>

                  <tbody>
                    {modalData.map((p) => (
                      <tr key={p.id}>
                        <td>
                          <img
                            src={`/products/${p.image}`}
                            alt={p.name}
                            className="table-img"
                          />
                        </td>
                        <td>{p.name}</td>
                        <td>{p.category}</td>
                        <td>₹{p.price}</td>
                        <td>
                          <span
                            style={{
                              color: p.stock < 10 ? "#ef4444" : "#10b981",
                            }}
                          >
                            {p.stock} {p.stock < 10 ? "⚠️" : ""}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                {modalData.length === 0 && (
                  <p style={{ textAlign: "center", marginTop: "20px" }}>
                    No data found
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminDashboard;
