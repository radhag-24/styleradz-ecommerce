import { useState } from "react";
import "./Contact.css";
import Navbar from "../components/Navbar";
import API from "../api/axios";
import {
  FaInstagram,
  FaTwitter,
  FaFacebookF,
  FaYoutube,
  FaWhatsapp,
} from "react-icons/fa";

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");
    try {
      await API.post("/contact", form);
      setSuccess("Message sent successfully! We'll get back to you soon. ✅");
      setForm({ name: "", email: "", message: "" });
    } catch (err) {
      setError("Failed to send message. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const message = "Hello, I want to know more about your products";
  const phone = import.meta.env.VITE_WHATSAPP_NUMBER;

  return (
    <>
      <Navbar />
      <section className="contact-section">
        <div className="contact-header">
          <h1>
            Contact <span>Us</span>
          </h1>
          <p>Got ideas, feedback or issues? We'd love to hear from you ✨</p>
        </div>

        <div className="contact-container">
          <div className="contact-form">
            <h2>Send Message</h2>
            {success && <p className="contact-success">{success}</p>}
            {error && <p className="contact-error">{error}</p>}
            <form onSubmit={handleSubmit}>
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={form.name}
                onChange={handleChange}
                required
              />
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={form.email}
                onChange={handleChange}
                required
              />
              <textarea
                name="message"
                placeholder="Your Message..."
                rows="5"
                value={form.message}
                onChange={handleChange}
                required
              ></textarea>
              <button type="submit" disabled={loading}>
                {loading ? "Sending..." : "Send Message 🚀"}
              </button>
            </form>
          </div>

          <div className="contact-info">
            <h2>Reach Us</h2>
            <p>📍 Bangalore, India</p>
            <p>📧 support@StyleRadz.com</p>
            <p>📞 +91 98765 43210</p>
            <div className="contact-socials">
              <a href="#" className="contact-icon instagram">
                <FaInstagram size={18} />
              </a>
              <a href="#" className="contact-icon twitter">
                <FaTwitter size={18} />
              </a>
              <a href="#" className="contact-icon facebook">
                <FaFacebookF size={18} />
              </a>
              <a href="#" className="contact-icon youtube">
                <FaYoutube size={18} />
              </a>
            <a
              href={`https://wa.me/${phone}?text=${encodeURIComponent(message)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon whatsapp"
            >
              <FaWhatsapp size={18} />
            </a>
            </div>
          </div>
        </div>
      </section>
      <div className="mini-footer">© 2026 StyleRadz. All rights reserved.</div>
    </>
  );
}

export default Contact;
