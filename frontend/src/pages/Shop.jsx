import { useState, useEffect } from "react";
import { AiOutlineHeart, AiFillHeart } from "react-icons/ai";
import { useNavigate, useLocation } from "react-router-dom";
import API from "../api/axios";
import Navbar from "../components/Navbar";
import "./Shop.css";

function Shop() {
  const navigate = useNavigate();
  const location = useLocation();

  const queryParams = new URLSearchParams(location.search);
  const urlCategory = queryParams.get("category");

  const [products, setProducts] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [categories, setCategories] = useState(["All"]);
  const [activeCategory, setActiveCategory] = useState(urlCategory || "All");
  const [sortBy, setSortBy] = useState("newest");
  const [wishlist, setWishlist] = useState(() => {
    const saved = localStorage.getItem("wishlist");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    API.get("/products")
      .then((res) => {
        setProducts(res.data);
        setFiltered(res.data);
        // ← Dynamically build categories from DB
        const cats = [...new Set(res.data.map((p) => p.category))];
        setCategories(["All", ...cats]);
      })
      .catch((err) => console.error("Failed to fetch products", err));
  }, []);

  useEffect(() => {
    let result = [...products];
    if (activeCategory !== "All") {
      result = result.filter((p) => p.category === activeCategory);
    }
    if (sortBy === "newest") {
      result.sort((a, b) => b.id - a.id);
    } else if (sortBy === "price_low") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price_high") {
      result.sort((a, b) => b.price - a.price);
    }
    setFiltered(result);
  }, [activeCategory, sortBy, products]);

  useEffect(() => {
    if (urlCategory) {
      setActiveCategory(urlCategory);
    }
  }, [urlCategory]);

  const toggleWishlist = (id) => {
    const key = `shop_${id}`;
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
    const updated = existing
      ? cart.map((item) =>
          item.id === productId ? { ...item, quantity: item.quantity + 1 } : item
        )
      : [...cart, { id: productId, quantity: 1 }];
    localStorage.setItem("cart", JSON.stringify(updated));
    window.dispatchEvent(new Event("cartUpdated"));
    alert("Added to cart! ✅");
  };

  return (
    <div className="shop-page">
      <Navbar />

      <div className="shop-header">
        <h1>Shop <span>All Products</span></h1>
        <p>{filtered.length} products found</p>
      </div>

      <div className="shop-layout">
        <aside className="shop-sidebar">
          <div className="sidebar-section">
            <h3>Categories</h3>
            <ul className="category-list">
              {categories.map((cat) => (
                <li
                  key={cat}
                  className={`category-item ${activeCategory === cat ? "active" : ""}`}
                  onClick={() => setActiveCategory(cat)}
                >
                  {cat}
                  <span className="category-count">
                    {cat === "All"
                      ? products.length
                      : products.filter((p) => p.category === cat).length}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        <main className="shop-main">
          <div className="shop-toolbar">
            <p className="toolbar-result">
              Showing <strong>{filtered.length}</strong> results
              {activeCategory !== "All" && ` in ${activeCategory}`}
            </p>
            <select
              className="sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="newest">Newest First</option>
              <option value="price_low">Price: Low to High</option>
              <option value="price_high">Price: High to Low</option>
            </select>
          </div>

          {filtered.length === 0 ? (
            <div className="shop-empty">
              <p>No products found in this category.</p>
            </div>
          ) : (
            <div className="shop-grid">
              {filtered.map((product) => (
                <div
                  className="shop-card"
                  key={product.id}
                  onClick={() => navigate(`/product/${product.id}`)}
                >
                  <div className="shop-card-image">
                    <img
                      src={`/products/${product.image}`}
                      alt={product.name}
                      className="shop-img"
                    />
                    {product.tag && (
                      <span className="shop-tag">{product.tag}</span>
                    )}
                    <button
                      className="shop-wishlist"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleWishlist(product.id);
                      }}
                    >
                      {wishlist.includes(`shop_${product.id}`) ? (
                        <AiFillHeart size={18} color="#ff2e63" />
                      ) : (
                        <AiOutlineHeart size={18} color="#fff" />
                      )}
                    </button>
                  </div>
                  <div className="shop-card-info">
                    <span className="shop-category">{product.category}</span>
                    <h3>{product.name}</h3>
                    <p className="shop-description">{product.description}</p>
                    <div className="shop-card-footer">
                      <div className="shop-prices">
                        <span className="shop-price">₹{product.price}</span>
                        {product.original_price && (
                          <span className="shop-original">₹{product.original_price}</span>
                        )}
                        {product.original_price && (
                          <span className="shop-discount">
                            {Math.round(((product.original_price - product.price) / product.original_price) * 100)}% OFF
                          </span>
                        )}
                      </div>
                      <button
                        className="product-btn"
                        onClick={(e) => addToCart(product.id, e)}
                      >
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </main>
      </div>
      <div className="mini-footer">© 2026 StyleCo. All rights reserved.</div>
    </div>
  );
}

export default Shop;