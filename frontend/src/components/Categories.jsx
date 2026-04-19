import "./Categories.css";
import { useNavigate } from "react-router-dom";
import { GiConverseShoe } from "react-icons/gi";
import { IoWatchOutline } from "react-icons/io5";
import { GiSleevelessJacket } from "react-icons/gi";
import { PiPants } from "react-icons/pi";
import { GiHoodie } from "react-icons/gi";
import { PiTShirtFill } from "react-icons/pi";

const categories = [
  { id: 1, name: "T-Shirts",    count: "120+ styles", icon: <PiTShirtFill size={36} />,    shopCategory: "T-Shirts" },
  { id: 2, name: "Hoodies",     count: "80+ styles",  icon: <GiHoodie size={36} />,         shopCategory: "Hoodies" },
  { id: 3, name: "Joggers",     count: "60+ styles",  icon: <PiPants size={36} />,           shopCategory: "Joggers" },
  { id: 4, name: "Jackets",     count: "45+ styles",  icon: <GiSleevelessJacket size={36} />, shopCategory: "Jackets" },
  { id: 5, name: "Accessories", count: "200+ items",  icon: <IoWatchOutline size={36} />,   shopCategory: "Accessories" },
  { id: 6, name: "Footwear",    count: "90+ styles",  icon: <GiConverseShoe size={36} />,   shopCategory: "Footwear" },
];

function Categories() {
  const navigate = useNavigate();

  return (
    <section className="categories-section">
      <div className="section-header">
        <h2>Shop by <span>Category</span></h2>
        <p>Find exactly what you're looking for</p>
      </div>
      <div className="categories-grid">
        {categories.map((cat) => (
          <div
            className="category-card"
            key={cat.id}
            onClick={() => navigate(`/shop?category=${cat.shopCategory}`)}
          >
            <div className="category-icon">{cat.icon}</div>
            <h3>{cat.name}</h3>
            <p>{cat.count}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Categories;