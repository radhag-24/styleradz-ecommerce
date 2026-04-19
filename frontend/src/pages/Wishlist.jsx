import { useState, useEffect } from "react";
import { AiFillHeart } from "react-icons/ai";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";
import Navbar from "../components/Navbar";
import "./Wishlist.css";

function Wishlist() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [wishlist, setWishlist] = useState(() => {
    const saved = localStorage.getItem("wishlist");
    return saved ? JSON.parse(saved) : [];
  });
  const navigate = useNavigate();

  useEffect(() => {
    // Extract product IDs from wishlist keys
    const ids = wishlist
      .map((key) => {
        const parts = key.split("_");
        return parseInt(parts[parts.length - 1]);
      })
      .filter((id) => !isNaN(id));

    // Remove duplicates
    const uniqueIds = [...new Set(ids)];

    if (uniqueIds.length === 0) {
      setLoading(false);
      return;
    }

    API.post("/products/by-ids", uniqueIds)
      .then((res) => {
        setProducts(res.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const removeFromWishlist = (productId) => {
    // Remove all keys that end with this product ID
    const updated = wishlist.filter((key) => !key.endsWith(`_${productId}`));
    setWishlist(updated);
    localStorage.setItem("wishlist", JSON.stringify(updated));
    setProducts(products.filter((p) => p.id !== productId));
  };

  const addToCart = (productId, e) => {
    e.stopPropagation();
    const saved = localStorage.getItem("cart");
    const cart = saved ? JSON.parse(saved) : [];

    const existing = cart.find((item) => item.id === productId);
    let updated;

    if (existing) {
      updated = cart.map((item) =>
        item.id === productId ? { ...item, quantity: item.quantity + 1 } : item,
      );
    } else {
      updated = [...cart, { id: productId, quantity: 1 }];
    }

    localStorage.setItem("cart", JSON.stringify(updated));

    // ✅ Notify Navbar to update count
    window.dispatchEvent(new Event("cartUpdated"));

    alert("Added to cart! ✅");
  };

  return (
    <div className="wishlist-page">
      <Navbar />

      <div className="wishlist-container">
        <div className="wishlist-header">
          <h1>
            My <span>Wishlist</span>
          </h1>
          <p>{products.length} items saved</p>
        </div>

        {loading ? (
          <div className="wishlist-loading">
            <div className="wishlist-spinner"></div>
            <p>Loading wishlist...</p>
          </div>
        ) : products.length === 0 ? (
          <div className="wishlist-empty">
            <AiFillHeart size={60} color="#333" />
            <h3>Your wishlist is empty</h3>
            <p>Save items you love by clicking the heart icon</p>
            <button onClick={() => navigate("/shop")}>Browse Products</button>
          </div>
        ) : (
          <div className="wishlist-grid">
            {products.map((product) => {
              const discount = product.original_price
                ? Math.round(
                    ((product.original_price - product.price) /
                      product.original_price) *
                      100,
                  )
                : null;

              return (
                <div
                  className="wishlist-card"
                  key={product.id}
                  onClick={() => navigate(`/product/${product.id}`)}
                >
                  <div className="wishlist-image">
                    <img
                      src={`/products/${product.image}`}
                      alt={product.name}
                      className="wishlist-img"
                    />
                    {product.tag && (
                      <span className="wishlist-tag">{product.tag}</span>
                    )}
                    <button
                      className="wishlist-remove"
                      onClick={(e) => {
                        e.stopPropagation();
                        removeFromWishlist(product.id);
                      }}
                      title="Remove from wishlist"
                    >
                      <AiFillHeart size={18} color="#ff2e63" />
                    </button>
                  </div>

                  <div className="wishlist-info">
                    <span className="wishlist-category">
                      {product.category}
                    </span>
                    <h3>{product.name}</h3>
                    <div className="wishlist-prices">
                      <span className="wishlist-price">₹{product.price}</span>
                      {product.original_price && (
                        <span className="wishlist-original">
                          ₹{product.original_price}
                        </span>
                      )}
                      {/* {discount && (
                        <span className="wishlist-discount">{discount}% OFF</span>
                      )} */}
                    </div>
                    <button
                      className="product-btn"
                      onClick={(e) => addToCart(product.id, e)}
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
      <div className="mini-footer">© 2026 Radha. All rights reserved.</div>
    </div>
  );
}

export default Wishlist;
