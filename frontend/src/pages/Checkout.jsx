import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";
import Navbar from "../components/Navbar";
import "./Checkout.css";

function Checkout() {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [payment, setPayment] = useState("cod");

  const [address, setAddress] = useState({
    name: "",
    phone: "",
    city: "",
    state: "",
    pincode: "",
    addressLine: "",
  });

  useEffect(() => {
    // Redirect if not logged in
    const token = localStorage.getItem("token");
    if (!token) {
      sessionStorage.setItem("redirect_after_login", "/checkout");
      navigate("/login");
      return;
    }

    // Fetch user profile to pre-fill address
    API.get("/me")
      .then((res) => {
        const user = res.data;
        setAddress({
          name: user.name || "",
          phone: user.phone || "",
          city: user.city || "",
          state: user.state || "",
          pincode: user.pincode || "",
          addressLine: user.address || "",
        });
      })
      .catch(() => {});

    // Fetch cart products
    const savedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCartItems(savedCart);

    if (savedCart.length === 0) {
      setLoading(false);
      return;
    }

    API.post(
      "/products/by-ids",
      savedCart.map((i) => i.id),
    )
      .then((res) => {
        setProducts(res.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const getQty = (id) => cartItems.find((i) => i.id === id)?.quantity || 0;

  const getTotal = () =>
    products.reduce((t, p) => t + p.price * getQty(p.id), 0);

  const shipping = getTotal() >= 999 ? 0 : 99;
  const grandTotal = getTotal() + shipping;

  const handlePlaceOrder = async () => {
    if (!address.name || !address.phone || !address.addressLine) {
      alert("Please fill all required address fields ❗");
      return;
    }

    // Build order items from cart
    const items = cartItems.map((item) => ({
      product_id: item.id,
      quantity: item.quantity,
    }));

    try {
      await API.post("/orders", {
        items,
        payment_method: payment,
        address: address.addressLine,
        city: address.city,
        state: address.state,
        pincode: address.pincode,
        phone: address.phone,
      });

      setOrderPlaced(true);
      localStorage.removeItem("cart");
      window.dispatchEvent(new Event("cartUpdated"));
    } catch (err) {
      const msg = err.response?.data?.detail || "Failed to place order";
      alert(msg);
    }
  };

  if (orderPlaced) {
    return (
      <div className="checkout-page">
        <Navbar />
        <div className="checkout-success">
          <div className="success-icon">🎉</div>
          <h2>Order Placed Successfully!</h2>
          <p>Thank you for shopping with StyleRadz.</p>
          <p>
            Your order will be delivered to <strong>{address.city}</strong>.
          </p>
          <button onClick={() => navigate("/")}>Continue Shopping</button>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <Navbar />
      <div className="checkout-container">
        <h1 className="checkout-title">Checkout</h1>

        {loading ? (
          <div className="checkout-loading">
            <div className="checkout-spinner"></div>
            <p>Loading...</p>
          </div>
        ) : (
          <div className="checkout-grid">
            {/* ADDRESS */}
            <div className="checkout-section">
              <div className="checkout-card">
                <h3>Delivery Address</h3>
                <p className="checkout-hint">
                  Pre-filled from your profile.
                  <span onClick={() => navigate("/profile")}>
                    {" "}
                    Edit in Profile →
                  </span>
                </p>
                <div className="checkout-form">
                  <div className="checkout-form-row">
                    <div className="checkout-field">
                      <label>Full Name *</label>
                      <input
                        placeholder="Full Name"
                        value={address.name}
                        onChange={(e) =>
                          setAddress({ ...address, name: e.target.value })
                        }
                      />
                    </div>
                    <div className="checkout-field">
                      <label>Phone *</label>
                      <input
                        placeholder="Phone Number"
                        value={address.phone}
                        onChange={(e) =>
                          setAddress({ ...address, phone: e.target.value })
                        }
                      />
                    </div>
                  </div>
                  <div className="checkout-field">
                    <label>Street Address *</label>
                    <textarea
                      placeholder="House No, Street, Area"
                      rows="2"
                      value={address.addressLine}
                      onChange={(e) =>
                        setAddress({ ...address, addressLine: e.target.value })
                      }
                    />
                  </div>
                  <div className="checkout-form-row">
                    <div className="checkout-field">
                      <label>City</label>
                      <input
                        placeholder="City"
                        value={address.city}
                        onChange={(e) =>
                          setAddress({ ...address, city: e.target.value })
                        }
                      />
                    </div>
                    <div className="checkout-field">
                      <label>State</label>
                      <input
                        placeholder="State"
                        value={address.state}
                        onChange={(e) =>
                          setAddress({ ...address, state: e.target.value })
                        }
                      />
                    </div>
                    <div className="checkout-field">
                      <label>Pincode</label>
                      <input
                        placeholder="Pincode"
                        value={address.pincode}
                        onChange={(e) =>
                          setAddress({ ...address, pincode: e.target.value })
                        }
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* PAYMENT */}
              <div className="checkout-card">
                <h3>Payment Method</h3>
                <div className="payment-options">
                  {[
                    { value: "cod", label: "Cash on Delivery", icon: "💵" },
                    { value: "upi", label: "UPI", icon: "📱" },
                    { value: "card", label: "Credit / Debit Card", icon: "💳" },
                  ].map((opt) => (
                    <div
                      key={opt.value}
                      className={`payment-option ${payment === opt.value ? "active" : ""}`}
                      onClick={() => setPayment(opt.value)}
                    >
                      <span className="payment-icon">{opt.icon}</span>
                      <span>{opt.label}</span>
                      <div
                        className={`payment-radio ${payment === opt.value ? "selected" : ""}`}
                      ></div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* RIGHT SIDE */}
            <div className="checkout-section">
              {/* ORDER ITEMS */}
              <div className="checkout-card">
                <h3>Order Items ({products.length})</h3>
                <div className="checkout-items">
                  {products.map((p) => (
                    <div key={p.id} className="checkout-item">
                      <img src={`/products/${p.image}`} alt={p.name} />
                      <div className="checkout-item-info">
                        <p className="checkout-item-name">{p.name}</p>
                        <span className="checkout-item-category">
                          {p.category}
                        </span>
                        <span className="checkout-item-price">
                          ₹{p.price} × {getQty(p.id)} = ₹
                          {(p.price * getQty(p.id)).toFixed(2)}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* SUMMARY */}
              <div className="checkout-card checkout-summary-card">
                <h3>Price Summary</h3>
                <div className="summary-row">
                  <span>Subtotal</span>
                  <span>₹{getTotal().toFixed(2)}</span>
                </div>
                <div className="summary-row">
                  <span>Shipping</span>
                  <span className={shipping === 0 ? "summary-free" : ""}>
                    {shipping === 0 ? "FREE" : `₹${shipping}`}
                  </span>
                </div>
                {shipping > 0 && (
                  <p className="summary-shipping-note">
                    Add ₹{(999 - getTotal()).toFixed(2)} more for FREE shipping!
                  </p>
                )}
                <div className="summary-divider"></div>
                <div className="summary-total-row">
                  <span>Total</span>
                  <span>₹{grandTotal.toFixed(2)}</span>
                </div>
                <button className="place-order-btn" onClick={handlePlaceOrder}>
                  Place Order
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Checkout;
