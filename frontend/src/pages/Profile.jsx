import "./Profile.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";

function Profile() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const [user, setUser] = useState(null);
  const [activeTab, setActiveTab] = useState("overview");
  const [wishlistProducts, setWishlistProducts] = useState([]);
  const [wishlistLoading, setWishlistLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveMsg, setSaveMsg] = useState("");
  const [orders, setOrders] = useState([]);
  const [ordersLoading, setOrdersLoading] = useState(false);

  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
  });

  useEffect(() => {
    if (activeTab === "orders" && token) {
      setOrdersLoading(true);
      API.get("/orders")
        .then((res) => {
          setOrders(res.data);
          setOrdersLoading(false);
        })
        .catch(() => setOrdersLoading(false));
    }
  }, [activeTab]);

  useEffect(() => {
    const saved = localStorage.getItem("wishlist");
    const wishlist = saved ? JSON.parse(saved) : [];
    const ids = wishlist
      .map((key) => {
        const parts = key.split("_");
        return parseInt(parts[parts.length - 1]);
      })
      .filter((id) => !isNaN(id));
    const uniqueIds = [...new Set(ids)];
    if (uniqueIds.length === 0) {
      setWishlistLoading(false);
      return;
    }
    API.post("/products/by-ids", uniqueIds)
      .then((res) => {
        setWishlistProducts(res.data);
        setWishlistLoading(false);
      })
      .catch(() => setWishlistLoading(false));
  }, []);

  useEffect(() => {
    if (token) {
      API.get("/me")
        .then((res) => {
          setUser(res.data);
          setForm({
            name: res.data.name || "",
            phone: res.data.phone || "",
            address: res.data.address || "",
            city: res.data.city || "",
            state: res.data.state || "",
            pincode: res.data.pincode || "",
          });
        })
        .catch(() => {
          localStorage.removeItem("token");
          setUser(null);
        });
    }
  }, [token]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSave = async () => {
    setSaving(true);
    setSaveMsg("");
    try {
      const res = await API.put("/profile", form);
      setUser(res.data);
      setEditing(false);
      setSaveMsg("Profile updated successfully! ✅");
      setTimeout(() => setSaveMsg(""), 3000);
    } catch (err) {
      setSaveMsg("Failed to update profile ❌");
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <>
      <Navbar />
      <section className="profile">
        {/* HEADER */}
        <div className="profile-header">
          <div className="profile-avatar">
            {user?.name ? user.name.charAt(0).toUpperCase() : "?"}
          </div>
          {token && user ? (
            <>
              <h2>{user.name}</h2>
              <p>{user.email}</p>
            </>
          ) : (
            <>
              <h2>Guest User</h2>
              <p>Please login to view your profile</p>
              <button className="login-btn" onClick={() => navigate("/login")}>
                Login / Signup
              </button>
            </>
          )}
        </div>

        {/* TABS */}
        {token && user && (
          <>
            <div className="profile-tabs">
              {["overview", "orders", "wishlist", "settings"].map((tab) => (
                <button
                  key={tab}
                  className={activeTab === tab ? "active" : ""}
                  onClick={() => setActiveTab(tab)}
                >
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                </button>
              ))}
            </div>

            <div className="profile-content">
              {/* OVERVIEW */}
              {activeTab === "overview" && (
                <div className="tab-card">
                  <div className="tab-card-header">
                    <h3>Account Info</h3>
                    <button
                      className="edit-btn"
                      onClick={() => setEditing(!editing)}
                    >
                      {editing ? "Cancel" : "Edit Profile"}
                    </button>
                  </div>

                  {saveMsg && (
                    <p
                      className={
                        saveMsg.includes("✅") ? "save-success" : "save-error"
                      }
                    >
                      {saveMsg}
                    </p>
                  )}

                  {editing ? (
                    <div className="profile-form">
                      <div className="form-row">
                        <label>Name</label>
                        <input
                          name="name"
                          value={form.name}
                          onChange={handleChange}
                          placeholder="Full Name"
                        />
                      </div>
                      <div className="form-row">
                        <label>Phone</label>
                        <input
                          name="phone"
                          value={form.phone}
                          onChange={handleChange}
                          placeholder="Phone Number"
                        />
                      </div>
                      <div className="form-row">
                        <label>Address</label>
                        <textarea
                          name="address"
                          value={form.address}
                          onChange={handleChange}
                          placeholder="Street Address"
                          rows="2"
                        />
                      </div>
                      <div className="form-row-group">
                        <div className="form-row">
                          <label>City</label>
                          <input
                            name="city"
                            value={form.city}
                            onChange={handleChange}
                            placeholder="City"
                          />
                        </div>
                        <div className="form-row">
                          <label>State</label>
                          <input
                            name="state"
                            value={form.state}
                            onChange={handleChange}
                            placeholder="State"
                          />
                        </div>
                        <div className="form-row">
                          <label>Pincode</label>
                          <input
                            name="pincode"
                            value={form.pincode}
                            onChange={handleChange}
                            placeholder="Pincode"
                          />
                        </div>
                      </div>
                      <button
                        className="save-btn"
                        onClick={handleSave}
                        disabled={saving}
                      >
                        {saving ? "Saving..." : "Save Changes"}
                      </button>
                    </div>
                  ) : (
                    <>
                      <div className="profile-row">
                        <span>Name</span>
                        <span>{user.name}</span>
                      </div>
                      <div className="profile-row">
                        <span>Email</span>
                        <span>{user.email}</span>
                      </div>
                      <div className="profile-row">
                        <span>Phone</span>
                        <span>{user.phone || "—"}</span>
                      </div>
                      <div className="profile-row">
                        <span>Address</span>
                        <span>{user.address || "—"}</span>
                      </div>
                      <div className="profile-row">
                        <span>City</span>
                        <span>{user.city || "—"}</span>
                      </div>
                      <div className="profile-row">
                        <span>State</span>
                        <span>{user.state || "—"}</span>
                      </div>
                      <div className="profile-row">
                        <span>Pincode</span>
                        <span>{user.pincode || "—"}</span>
                      </div>
                      <div className="profile-row">
                        <span>Status</span>
                        <span
                          className={
                            user.is_verified ? "verified" : "not-verified"
                          }
                        >
                          {user.is_verified ? "Verified ✅" : "Not Verified ⚠️"}
                        </span>
                      </div>
                    </>
                  )}
                </div>
              )}

              {/* ORDERS */}
              {activeTab === "orders" && (
                <div className="tab-card">
                  <h3>My Orders</h3>
                  {ordersLoading ? (
                    <p>Loading...</p>
                  ) : orders.length === 0 ? (
                    <p className="empty-msg">No orders yet 🛒</p>
                  ) : (
                    <div className="orders-list">
                      {orders.map((order) => (
                        <div className="order-card" key={order.id}>
                          <div className="order-card-header">
                            <div>
                              <span className="order-id">
                                Order #{order.id}
                              </span>
                              <span
                                className={`order-status status-${order.status}`}
                              >
                                {order.status}
                              </span>
                            </div>
                            <span className="order-date">
                              {new Date(order.created_at).toLocaleDateString()}
                            </span>
                          </div>
                          <div className="order-items-list">
                            {order.items.map((item) => (
                              <div className="order-item-row" key={item.id}>
                                <img
                                  src={`/products/${item.image}`}
                                  alt={item.name}
                                />
                                <div>
                                  <p>{item.name}</p>
                                  <span>
                                    ₹{item.price} × {item.quantity}
                                  </span>
                                </div>
                                <span className="order-item-total">
                                  ₹{(item.price * item.quantity).toFixed(2)}
                                </span>
                              </div>
                            ))}
                          </div>
                          <div className="order-card-footer">
                            <span>
                              Payment: {order.payment_method.toUpperCase()}
                            </span>
                            <span className="order-total">
                              Total: ₹{order.grand_total.toFixed(2)}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* WISHLIST */}
              {activeTab === "wishlist" && (
                <div className="tab-card">
                  <div className="wishlist-header-mini">
                    <h3>My Wishlist ❤️</h3>
                    <button onClick={() => navigate("/wishlist")}>
                      View All
                    </button>
                  </div>
                  {wishlistLoading ? (
                    <p>Loading...</p>
                  ) : wishlistProducts.length === 0 ? (
                    <p className="empty-msg">No items in wishlist</p>
                  ) : (
                    <div className="wishlist-mini-grid">
                      {wishlistProducts.slice(0, 4).map((product) => (
                        <div
                          key={product.id}
                          className="wishlist-mini-card"
                          onClick={() => navigate(`/product/${product.id}`)}
                        >
                          <img
                            src={`/products/${product.image}`}
                            alt={product.name}
                          />
                          <p>{product.name}</p>
                          <span>₹{product.price}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* SETTINGS */}
              {activeTab === "settings" && (
                <div className="tab-card">
                  <h3>Account Settings</h3>
                  <div className="settings-actions">
                    <button
                      className="help-btn"
                      onClick={() => navigate("/contact")}
                    >
                      Help Center
                    </button>
                    <button className="logout-btn" onClick={handleLogout}>
                      Logout
                    </button>
                  </div>
                </div>
              )}
            </div>
          </>
        )}
      </section>
      <Footer />
    </>
  );
}

export default Profile;
