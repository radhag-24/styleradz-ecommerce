import { useState, useEffect } from "react";
import { AiOutlineHeart, AiFillHeart } from "react-icons/ai";
import { useNavigate } from "react-router-dom"; // ← add this
import API from "../api/axios";
import "./FeaturedProducts.css";

function FeaturedProducts() {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate(); // ← add this
  const [wishlist, setWishlist] = useState(() => {
    const saved = localStorage.getItem("wishlist");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    API.get("/products/featured")
      .then((res) => setProducts(res.data))
      .catch((err) => console.error(err));
  }, []);

  const toggleWishlist = (id) => {
    const key = `featured_${id}`;
    const updated = wishlist.includes(key)
      ? wishlist.filter((item) => item !== key)
      : [...wishlist, key];

    setWishlist(updated);
    localStorage.setItem("wishlist", JSON.stringify(updated));
  };

  const addToCart = (productId, e) => {
    e.stopPropagation();

    const saved = localStorage.getItem("cart");
    const cart = saved ? JSON.parse(saved) : [];

    const existing = cart.find((item) => item.id === productId);

    let updated;
    if (existing) {
      updated = cart.map((item) =>
        item.id === productId
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
    } else {
      updated = [...cart, { id: productId, quantity: 1 }];
    }

    localStorage.setItem("cart", JSON.stringify(updated));
    window.dispatchEvent(new Event("cartUpdated"));

    alert("Added to cart ✅");
  };

  return (
    <section className="featured-section">
      <div className="section-header">
        <h2>Featured <span>Products</span></h2>
        <p>Handpicked just for you</p>
      </div>
      <div className="products-grid">
        {products.slice(0, 4).map((product) => (
          <div
            className="product-card"
            key={product.id}
            onClick={() => navigate(`/product/${product.id}`)} // ← add this
            style={{ cursor: "pointer" }}
          >
            <div className="product-image">
              <img
                src={`/products/${product.image}`}
                alt={product.name}
                className="product-img"
              />
              {product.tag && (
                <span className="product-tag">{product.tag}</span>
              )}
              <button
                className="wishlist-btn"
                onClick={(e) => {
                  e.stopPropagation(); // ← prevent card click
                  toggleWishlist(product.id);
                }}
              >
                {wishlist.includes(`featured_${product.id}`) ? (
                  <AiFillHeart size={20} color="#ff2e63" />
                ) : (
                  <AiOutlineHeart size={20} color="#fff" />
                )}
              </button>
            </div>
            <div className="product-info">
              <h3>{product.name}</h3>
              <div className="product-footer">
                <div className="price-group">
                  <span className="product-price">₹{product.price}</span>
                  {product.original_price && (
                    <span className="product-original-price">₹{product.original_price}</span>
                  )}
                </div>
                <button
                  className="product-btn"
                  onClick={(e) => addToCart(product.id, e)} // ← e.stopPropagation() already inside addToCart
                >
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default FeaturedProducts;