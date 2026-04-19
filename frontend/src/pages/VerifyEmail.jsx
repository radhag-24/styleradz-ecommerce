import { useEffect, useState, useRef } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import API from "../api/axios";
import "./VerifyEmail.css";

function VerifyEmail() {
  const [searchParams] = useSearchParams();
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const called = useRef(false); // ← prevents double call

  useEffect(() => {
    if (called.current) return; // ← skip second call
    called.current = true;

    const token = searchParams.get("token");
    if (token) {
      API.get(`/verify-email?token=${token}`)
        .then((res) => {
          setMessage(res.data.message);
          setLoading(false);
          setTimeout(() => navigate("/login"), 3000);
        })
        .catch((err) => {
          setError(err.response?.data?.detail || "Verification failed");
          setLoading(false);
        });
    } else {
      setError("No token provided");
      setLoading(false);
    }
  }, []);

  return (
    <div className="verify-container">
      <div className="verify-card">
        <h2 className="verify-title">Email Verification</h2>

        {loading && (
          <div className="verify-loading">
            <div className="spinner"></div>
            <p>Verifying your email...</p>
          </div>
        )}

        {!loading && message && (
          <div className="verify-success-box">
            <p className="verify-success">✅ {message}</p>
            <p className="verify-hint">Redirecting to login in 3 seconds...</p>
            <button className="verify-btn" onClick={() => navigate("/login")}>
              Go to Login
            </button>
          </div>
        )}

        {!loading && error && (
          <div className="verify-error-box">
            <p className="verify-error">❌ {error}</p>
            <div className="verify-actions">
              <button className="verify-btn" onClick={() => navigate("/register")}>
                Register Again
              </button>
              <button className="verify-btn-outline" onClick={() => navigate("/login")}>
                Go to Login
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default VerifyEmail;
