import { useState } from "react";
import API from "../api/axios";
import { Link, useLocation } from "react-router-dom";
import "./ForgotPassword.css";

function ForgotPassword() {
  const location = useLocation();
  const [email, setEmail] = useState(location.state?.email || "");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);
    try {
      const res = await API.post("/forgot-password", { email });
      setMessage(res.data.message);
      setSubmitted(true);
    } catch (err) {
      setError(err.response?.data?.detail || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="forgot-container">
      <div className="forgot-card">
        <h2 className="forgot-title">Forgot Password</h2>

        {submitted ? (
          // Show only success state after submission
          <div className="forgot-success-box">
            <p className="forgot-success">✅ Reset link sent!</p>
            <p className="forgot-hint">
              Check your inbox at <strong>{email}</strong> and click the reset link.
            </p>
            <Link to="/login" className="forgot-back-btn">
              Back to Login
            </Link>
          </div>
        ) : (
          <>
            {error && <p className="forgot-error">{error}</p>}
            <p className="forgot-subtitle">
              Enter your email and we'll send you a reset link.
            </p>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <input
                  className="form-input"
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <button
                className={`forgot-btn ${loading ? "loading" : ""}`}
                type="submit"
                disabled={loading}
              >
                {loading ? "Sending..." : "Send Reset Link"}
              </button>
            </form>
            <p className="forgot-link">
              <Link to="/login">Back to Login</Link>
            </p>
          </>
        )}
      </div>
    </div>
  );
}

export default ForgotPassword;