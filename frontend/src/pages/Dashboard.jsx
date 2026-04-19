// import { useEffect, useState } from "react";
// import API from "../api/axios";
// import { useNavigate } from "react-router-dom";
// import "./Dashboard.css";

// function Dashboard() {
//   const [user, setUser] = useState(null);
//   const [error, setError] = useState("");
//   const navigate = useNavigate();

//   useEffect(() => {
//     const token = localStorage.getItem("token");
//     if (!token) {
//       navigate("/login");
//       return;
//     }

//     const fetchUser = async () => {
//       try {
//         const res = await API.get("/me");
//         setUser(res.data);
//       } catch (err) {
//         setError("Session expired. Please login again.");
//         localStorage.removeItem("token");
//         setTimeout(() => navigate("/login"), 2000);
//       }
//     };
//     fetchUser();
//   }, []);

//   const handleLogout = () => {
//     localStorage.removeItem("token");
//     navigate("/login");
//   };

//   return (
//     <div className="dashboard-container">
//       <div className="dashboard-card">
//         <h2 className="dashboard-title">Dashboard</h2>
//         {error && <p className="dashboard-error">{error}</p>}
//         {!error && !user && <p className="dashboard-loading">Loading...</p>}
//         {user && (
//           <>
//             <div className="dashboard-info">
//               <div className="dashboard-row">
//                 <span className="dashboard-label">Name</span>
//                 <span className="dashboard-value">{user.name}</span>
//               </div>
//               <div className="dashboard-row">
//                 <span className="dashboard-label">Email</span>
//                 <span className="dashboard-value">{user.email}</span>
//               </div>
//               <div className="dashboard-row">
//                 <span className="dashboard-label">Verified</span>
//                 <span className={`dashboard-badge ${user.is_verified ? "badge-success" : "badge-warning"}`}>
//                   {user.is_verified ? "Verified" : "Not Verified"}
//                 </span>
//               </div>
//               <div className="dashboard-row">
//                 <span className="dashboard-label">Joined</span>
//                 <span className="dashboard-value">{new Date(user.created_at).toLocaleDateString()}</span>
//               </div>
//             </div>
//             <button className="dashboard-logout-btn" onClick={handleLogout}>
//               Logout
//             </button>
//           </>
//         )}
//       </div>
//     </div>
//   );
// }

// export default Dashboard;