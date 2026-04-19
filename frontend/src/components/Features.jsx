import "./Features.css";
import { FaTruckFast } from "react-icons/fa6";
import { TbTruckReturn } from "react-icons/tb";
import { LuShieldCheck } from "react-icons/lu";
import { BsDiamond } from "react-icons/bs";
const features = [
  {
    icon: <FaTruckFast size={32} />,
    title: "Free Shipping",
    desc: "On all orders above ₹999",
  },
  {
    icon: <TbTruckReturn size={32} />,
    title: "Easy Returns",
    desc: "30 day return policy",
  },
  {
    icon: <LuShieldCheck size={32} />,
    title: "Secure Payment",
    desc: "100% secure transactions",
  },
  {
    icon: <BsDiamond size={32} />,
    title: "Premium Quality",
    desc: "Handpicked fabrics only",
  },
];

function Features() {
  return (
    <section className="features-section">
      <div className="features-grid">
        {features.map((f, i) => (
          <div className="features-card" key={i}>
            <div className="features-icon">{f.icon}</div>
            <h3>{f.title}</h3>
            <p>{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Features;
