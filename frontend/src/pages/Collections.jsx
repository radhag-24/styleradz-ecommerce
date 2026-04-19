import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";
import Navbar from "../components/Navbar";
import "./Collections.css";

const collectionBanners = {
  "T-Shirts": {
    tagline: "Express Yourself",
    desc: "Bold prints, premium cotton, made for the streets.",
    color: "#ff2e63",
  },
  Hoodies: {
    tagline: "Stay Cozy, Stay Cool",
    desc: "Oversized comfort meets urban style.",
    color: "#08d9d6",
  },
  Joggers: {
    tagline: "Move in Style",
    desc: "Performance meets fashion — all day comfort.",
    color: "#a855f7",
  },
  Jackets: {
    tagline: "Layer Up",
    desc: "From minimal to bold — jackets for every mood.",
    color: "#f59e0b",
  },
  Footwear: {
    tagline: "Layer Up",
    desc: "From minimal to bold — jackets for every mood.",
    color: "#22c55e",
  },
  Accessories: {
    tagline: "Layer Up",
    desc: "From minimal to bold — jackets for every mood.",
    color: "#3b82f6",
  },
};

function Collections() {
  const [collections, setCollections] = useState({});
  const [loading, setLoading] = useState(true);
  const [activeCollection, setActiveCollection] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    API.get("/products")
      .then((res) => {
        // Group products by category
        const grouped = res.data.reduce((acc, product) => {
          if (!acc[product.category]) acc[product.category] = [];
          acc[product.category].push(product);
          return acc;
        }, {});
        setCollections(grouped);
        setActiveCollection(Object.keys(grouped)[0]);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const addToCart = (productId, e) => {
    e.stopPropagation();
    const saved = localStorage.getItem("cart");
    const cart = saved ? JSON.parse(saved) : [];
    const existing = cart.find((item) => item.id === productId);
    const updated = existing
      ? cart.map((item) =>
          item.id === productId
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        )
      : [...cart, { id: productId, quantity: 1 }];
    localStorage.setItem("cart", JSON.stringify(updated));
    window.dispatchEvent(new Event("cartUpdated"));
    alert("Added to cart! ✅");
  };

  return (
    <div className="collections-page">
      <Navbar />

      {/* Hero */}
      <div className="collections-hero">
        <p className="collections-tag">✦ Explore Our World</p>
        <h1>
          Our <span>Collections</span>
        </h1>
        <p className="collections-subtitle">
          Curated styles for every mood and moment
        </p>
      </div>

      {loading ? (
        <div className="collections-loading">
          <div className="collections-spinner"></div>
          <p>Loading collections...</p>
        </div>
      ) : (
        <div className="collections-container">
          {/* Collection Tabs */}
          <div className="collections-tabs">
            {Object.keys(collections).map((category) => (
              <button
                key={category}
                className={`collection-tab ${activeCollection === category ? "active" : ""}`}
                onClick={() => setActiveCollection(category)}
                style={
                  activeCollection === category
                    ? {
                        borderColor:
                          collectionBanners[category]?.color || "#ff2e63",
                        color: collectionBanners[category]?.color || "#ff2e63",
                      }
                    : {}
                }
              >
                {category}
                <span className="tab-count">
                  {collections[category].length}
                </span>
              </button>
            ))}
          </div>

          {/* Active Collection */}
          {activeCollection && collections[activeCollection] && (
            <div className="collection-section">
              {/* Collection Banner */}
              <div
                className="collection-banner"
                style={{
                  background: `linear-gradient(135deg,
                    rgba(0,0,0,0.8),
                    ${collectionBanners[activeCollection]?.color || "#ff2e63"}22)`,
                  borderColor: `${collectionBanners[activeCollection]?.color || "#ff2e63"}44`,
                }}
              >
                <div className="banner-content">
                  <p
                    className="banner-tag"
                    style={{
                      color:
                        collectionBanners[activeCollection]?.color || "#ff2e63",
                    }}
                  >
                    {activeCollection} Collection
                  </p>
                  <h2>
                    {collectionBanners[activeCollection]?.tagline ||
                      activeCollection}
                  </h2>
                  <p className="banner-desc">
                    {collectionBanners[activeCollection]?.desc ||
                      "Premium quality clothing"}
                  </p>
                  <button
                    className="banner-btn"
                    style={{
                      background:
                        collectionBanners[activeCollection]?.color || "#ff2e63",
                    }}
                    onClick={() =>
                      navigate(`/shop?category=${activeCollection}`)
                    }
                  >
                    View All {activeCollection}
                  </button>
                </div>
                <div
                  className="banner-glow"
                  style={{
                    background:
                      collectionBanners[activeCollection]?.color || "#ff2e63",
                  }}
                ></div>
              </div>

              {/* Products Grid */}
              <div className="collection-grid">
                {collections[activeCollection].map((product) => {
                  const discount = product.original_price
                    ? Math.round(
                        ((product.original_price - product.price) /
                          product.original_price) *
                          100,
                      )
                    : null;

                  return (
                    <div
                      className="collection-card"
                      key={product.id}
                      onClick={() => navigate(`/product/${product.id}`)}
                    >
                      <div className="collection-img-wrapper">
                        <img
                          src={`/products/${product.image}`}
                          alt={product.name}
                          className="collection-img"
                        />
                        {product.tag && (
                          <span className="collection-tag">{product.tag}</span>
                        )}
                        {discount && (
                          <span className="collection-discount">
                            {discount}% OFF
                          </span>
                        )}
                      </div>
                      <div className="collection-info">
                        <h3>{product.name}</h3>
                        <div className="collection-price-row">
                          <span className="collection-price">
                            ₹{product.price}
                          </span>
                          {product.original_price && (
                            <span className="collection-original">
                              ₹{product.original_price}
                            </span>
                          )}
                        </div>
                        <button
                          className="collection-cart-btn"
                          onClick={(e) => addToCart(product.id, e)}
                        >
                          Add to Cart
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}
      <div className="mini-footer">© 2026 Radha. All rights reserved.</div>
    </div>
  );
}

export default Collections;
