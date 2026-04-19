import { useState, useEffect } from "react";
import { AiOutlineHeart, AiFillHeart } from "react-icons/ai";
import { BsFire } from "react-icons/bs";
import API from "../api/axios";
import "./Trending.css";
import { useNavigate } from "react-router-dom"; // ← add

function Trending() {
  const navigate = useNavigate();
  const [trending, setTrending] = useState([]);
  const [wishlist, setWishlist] = useState(() => {
    const saved = localStorage.getItem("wishlist");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    API.get("/products/trending")
      .then((res) => setTrending(res.data))
      .catch((err) => console.error("Failed to fetch trending products", err));
  }, []);

  const toggleWishlist = (id) => {
    const key = `trending_${id}`;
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
    <section className="trending-section">
      <div className="section-header">
        <div className="trending-title-row">
          <BsFire
            size={28}
            color="#ff2e63"
            style={{ filter: "drop-shadow(0 0 8px #ff2e63)" }}
          />
          <h2>
            Trending <span>Now</span>
          </h2>
          <BsFire
            size={28}
            color="#ff2e63"
            style={{ filter: "drop-shadow(0 0 8px #ff2e63)" }}
          />
        </div>
        <p>What everyone is wearing this season</p>
      </div>

      <div className="trending-scroll">
        {trending.map((item, index) => (
          <div
            className="trending-card"
            key={item.id}
            onClick={() => navigate(`/product/${item.id}`)} // ← add
            style={{ cursor: "pointer" }}
          >
            <div className="trending-rank">#{index + 1}</div>
            <div className="trending-image">
              <img
                src={`/products/${item.image}`}
                alt={item.name}
                className="trending-img"
              />
              <div className="trending-overlay"></div>
              {item.tag && (
                <span
                  className={`trending-badge badge-${item.tag.toLowerCase().replace(" ", "-")}`}
                >
                  {item.tag === "Hot" && <BsFire size={12} />}
                  {item.tag}
                </span>
              )}
              <button
                className="trending-wishlist"
                onClick={() => toggleWishlist(item.id)}
              >
                {wishlist.includes(`trending_${item.id}`) ? (
                  <AiFillHeart size={18} color="#ff2e63" />
                ) : (
                  <AiOutlineHeart size={18} color="#fff" />
                )}
              </button>
            </div>
            <div className="trending-info">
              <h3>{item.name}</h3>
              <div className="trending-footer">
                <div className="price-group">
                  <span className="trending-price">₹{item.price}</span>
                  {item.original_price && (
                    <span className="trending-original-price">
                      ₹{item.original_price}
                    </span>
                  )}
                </div>
                <button
                  className="trending-btn"
                  onClick={(e) => addToCart(item.id, e)} // ← stopPropagation already inside
                >
                  Buy Now
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Trending;
