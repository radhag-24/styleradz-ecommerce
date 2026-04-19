import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { AiOutlineHeart, AiFillHeart } from "react-icons/ai";
import { AiFillStar, AiOutlineStar } from "react-icons/ai";
import API from "../api/axios";
import Navbar from "../components/Navbar";
import "./ProductDetail.css";

function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activeImage, setActiveImage] = useState(0);
  const [wishlist, setWishlist] = useState(() => {
    const saved = localStorage.getItem("wishlist");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    API.get(`/products/${id}`)
      .then((res) => {
        setProduct(res.data);
        setLoading(false);
      })
      .catch(() => {
        setError("Product not found");
        setLoading(false);
      });
  }, [id]);

  const toggleWishlist = () => {
    const key = `product_${id}`;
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

  // if (product.stock <= 0) {
  //   alert("Product is out of stock ❌");
  //   return;
  // }

  const handleBuyNow = () => {
    const token = localStorage.getItem("token");

    if (!token) {
      sessionStorage.setItem("redirect_after_login", `/product/${id}`);
      navigate("/login");
      return;
    }

    const productId = product.id; // ← use product.id directly from DB

    const saved = localStorage.getItem("cart");
    const cart = saved ? JSON.parse(saved) : [];

    // ← Fix comparison — convert both to number
    const existing = cart.find((item) => Number(item.id) === Number(productId));
    let updated;

    if (existing) {
      updated = cart.map((item) =>
        Number(item.id) === Number(productId)
          ? { ...item, quantity: item.quantity + 1 }
          : item,
      );
    } else {
      updated = [...cart, { id: productId, quantity: 1 }];
    }

    localStorage.setItem("cart", JSON.stringify(updated));
    window.dispatchEvent(new Event("cartUpdated"));
    navigate("/cart");
  };

  if (loading)
    return (
      <div className="pd-page">
        <Navbar />
        <div className="pd-loading">
          <div className="pd-spinner"></div>
          <p>Loading product...</p>
        </div>
      </div>
    );

  if (error)
    return (
      <div className="pd-page">
        <Navbar />
        <div className="pd-error">
          <p>{error}</p>
          <button onClick={() => navigate("/shop")}>Back to Shop</button>
        </div>
      </div>
    );

  const discount = product.original_price
    ? Math.round(
        ((product.original_price - product.price) / product.original_price) *
          100,
      )
    : null;

  const isWishlisted = wishlist.includes(`product_${id}`);

  const images = [
    `/products/${product.image}`,
    `/products/${product.image}`,
    `/products/${product.image}`,
    `/products/${product.image}`,
    `/products/${product.image}`,
    `/products/${product.image}`,
  ];

  return (
    <div className="pd-page">
      <Navbar />

      <div className="pd-container">
        {/* Back button */}
        <button className="pd-back-btn" onClick={() => navigate("/shop")}>
          ← Back to Shop
        </button>

        <div className="pd-layout">
          {/* LEFT — Image Gallery */}
          <div className="pd-image-section">
            {/* Main Image */}
            <div className="pd-image-wrapper">
              <img
                src={images[activeImage]}
                alt={product.name}
                className="pd-image"
              />
              {product.tag && <span className="pd-tag">{product.tag}</span>}
              {/* Wishlist on image */}
              <button
                className={`pd-wishlist-img ${isWishlisted ? "wishlisted" : ""}`}
                onClick={toggleWishlist}
              >
                {isWishlisted ? (
                  <AiFillHeart size={20} color="#ff2e63" />
                ) : (
                  <AiOutlineHeart size={20} color="#fff" />
                )}
              </button>
            </div>

            {/* Thumbnails below */}
            <div className="pd-thumbnails">
              {images.map((img, index) => (
                <div
                  key={index}
                  className={`pd-thumb ${activeImage === index ? "active" : ""}`}
                  onClick={() => setActiveImage(index)}
                >
                  <img src={img} alt={`view ${index + 1}`} />
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT — Product Info */}
          <div className="pd-info-section">
            <span className="pd-category">{product.category}</span>
            <h1 className="pd-title">{product.name}</h1>

            {/* Rating — dummy for now */}
            <div className="pd-rating">
              <AiFillStar color="#f59e0b" size={18} />
              <AiFillStar color="#f59e0b" size={18} />
              <AiFillStar color="#f59e0b" size={18} />
              <AiFillStar color="#f59e0b" size={18} />
              <AiOutlineStar color="#f59e0b" size={18} />
              <span className="pd-rating-count">(124 reviews)</span>
            </div>

            {/* Divider */}
            <div className="pd-divider"></div>

            {/* Price */}
            <div className="pd-price-row">
              <span className="pd-price">₹{product.price}</span>
              {product.original_price && (
                <>
                  <span className="pd-original">₹{product.original_price}</span>
                  <span className="pd-discount">{discount}% OFF</span>
                </>
              )}
            </div>
            <p className="pd-tax">Inclusive of all taxes</p>

            {/* Divider */}
            <div className="pd-divider"></div>

            {/* Product Details */}
            <div className="pd-details-section">
              <h4 className="pd-details-title">PRODUCT DETAILS</h4>
              <p className="pd-description">{product.description}</p>
            </div>

            {/* Stock */}
            <p className="pd-stock">
              {product.stock > 0 ? (
                <span className="in-stock">
                  ✓ In Stock ({product.stock} items left)
                </span>
              ) : (
                <span className="out-stock">✗ Out of Stock</span>
              )}
            </p>

            {/* Actions */}
            <div className="pd-actions">
              <button
                className="product-btn"
                onClick={(e) => addToCart(product.id, e)}
              >
                Add to Cart
              </button>
              <button className="pd-buy-btn" onClick={handleBuyNow}>
                Buy Now
              </button>
            </div>
          </div>
        </div>
        <div className="mini-footer">© 2026 Radha. All rights reserved.</div>
      </div>
    </div>
  );
}

export default ProductDetail;
