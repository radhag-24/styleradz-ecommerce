import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";
import Navbar from "../components/Navbar";
import "./Cart.css";

function Cart() {
  const [cartItems, setCartItems] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const saved = localStorage.getItem("cart");
    const cart = saved ? JSON.parse(saved) : [];
    setCartItems(cart);

    if (cart.length === 0) {
      setLoading(false);
      return;
    }

    const ids = cart.map((item) => item.id);

    API.post("/products/by-ids", ids)
      .then((res) => {
        setProducts(res.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const getQuantity = (productId) => {
    const item = cartItems.find((i) => i.id === productId);
    return item ? item.quantity : 0;
  };

  const updateQuantity = (productId, change) => {
    const updated = cartItems
      .map((item) =>
        item.id === productId
          ? { ...item, quantity: item.quantity + change }
          : item,
      )
      .filter((item) => item.quantity > 0);

    setCartItems(updated);
    localStorage.setItem("cart", JSON.stringify(updated));

    if (change < 0) {
      const item = cartItems.find((i) => i.id === productId);
      if (item && item.quantity === 1) {
        setProducts(products.filter((p) => p.id !== productId));
      }
    }
  };

  const removeItem = (productId) => {
    const updated = cartItems.filter((item) => item.id !== productId);
    setCartItems(updated);
    localStorage.setItem("cart", JSON.stringify(updated));
    setProducts(products.filter((p) => p.id !== productId));
  };

  const getTotal = () => {
    return products.reduce((total, product) => {
      const qty = getQuantity(product.id);
      return total + product.price * qty;
    }, 0);
  };

  const getOriginalTotal = () => {
    return products.reduce((total, product) => {
      const qty = getQuantity(product.id);
      const original = product.original_price || product.price;
      return total + original * qty;
    }, 0);
  };

  const handleCheckout = () => {
    const token = localStorage.getItem("token");
    if (!token) {
      sessionStorage.setItem("redirect_after_login", "/cart");
      navigate("/login");
      return;
    }
    navigate("/checkout");
  };

  return (
    <div className="cart-page">
      <Navbar />

      <div className="cart-container">
        <div className="cart-header">
          <h1>
            My <span>Cart</span>
          </h1>
          <p>{cartItems.length} items</p>
        </div>

        {loading ? (
          <div className="cart-loading">
            <div className="cart-spinner"></div>
            <p>Loading cart...</p>
          </div>
        ) : products.length === 0 ? (
          <div className="cart-empty">
            <span className="cart-empty-icon">🛍️</span>
            <h3>Your cart is empty</h3>
            <p>Add items to your cart to checkout</p>
            <button onClick={() => navigate("/shop")}>Browse Products</button>
          </div>
        ) : (
          <div className="cart-layout">
            {/* Cart Items */}
            <div className="cart-items">
              {products.map((product) => {
                const qty = getQuantity(product.id);
                const discount = product.original_price
                  ? Math.round(
                      ((product.original_price - product.price) /
                        product.original_price) *
                        100,
                    )
                  : null;

                return (
                  <div className="cart-card" key={product.id}>
                    <div
                      className="cart-img-wrapper"
                      onClick={() => navigate(`/product/${product.id}`)}
                    >
                      <img
                        src={`/products/${product.image}`}
                        alt={product.name}
                        className="cart-img"
                      />
                    </div>

                    <div className="cart-info">
                      <div className="cart-info-top">
                        <span className="cart-category">
                          {product.category}
                        </span>
                        <button
                          className="cart-remove"
                          onClick={() => removeItem(product.id)}
                          title="Remove"
                        >
                          ✕
                        </button>
                      </div>
                      <h3 onClick={() => navigate(`/product/${product.id}`)}>
                        {product.name}
                      </h3>
                      <div className="cart-price-row">
                        <span className="cart-price">₹{product.price}</span>
                        {product.original_price && (
                          <span className="cart-original">
                            ₹{product.original_price}
                          </span>
                        )}
                        {discount && (
                          <span className="cart-discount">{discount}% OFF</span>
                        )}
                      </div>

                      {/* Quantity */}
                      <div className="cart-qty-row">
                        <span className="cart-qty-label">Quantity:</span>
                        <div className="cart-qty-controls">
                          <button
                            className="cart-qty-btn"
                            onClick={() => updateQuantity(product.id, -1)}
                          >
                            −
                          </button>
                          <span className="cart-qty-value">{qty}</span>
                          <button
                            className="cart-qty-btn"
                            onClick={() => updateQuantity(product.id, 1)}
                          >
                            +
                          </button>
                        </div>
                      </div>

                      <p className="cart-subtotal">
                        Subtotal:{" "}
                        <strong>₹{(product.price * qty).toFixed(2)}</strong>
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Order Summary */}
            <div className="cart-summary">
              <h3 className="summary-title">Order Summary</h3>

              <div className="summary-row">
                <span>Original Price</span>
                <span>₹{getOriginalTotal().toFixed(2)}</span>
              </div>
              <div className="summary-row">
                <span>Discount</span>
                <span className="summary-discount">
                  - ₹{(getOriginalTotal() - getTotal()).toFixed(2)}
                </span>
              </div>
              <div className="summary-row">
                <span>Shipping</span>
                <span className="summary-free">
                  {getTotal() >= 999 ? "FREE" : "₹99"}
                </span>
              </div>

              <div className="summary-divider"></div>

              <div className="summary-total">
                <span>Total</span>
                <span>
                  ₹{(getTotal() + (getTotal() >= 999 ? 0 : 99)).toFixed(2)}
                </span>
              </div>

              {getTotal() < 999 && (
                <p className="summary-shipping-note">
                  Add ₹{(999 - getTotal()).toFixed(2)} more for FREE shipping!
                </p>
              )}

              <button className="checkout-btn" onClick={handleCheckout}>
                Proceed to Checkout
              </button>

              <button
                className="continue-btn"
                onClick={() => navigate("/shop")}
              >
                Continue Shopping
              </button>
            </div>
          </div>
        )}
      </div>
      <div className="mini-footer">© 2026 Radha. All rights reserved.</div>
    </div>
  );
}

export default Cart;
