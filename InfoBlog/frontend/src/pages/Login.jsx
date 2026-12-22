import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("author");
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    login({
      id: role === "author" ? 101 : 201,
      name: email.split("@")[0] || "User",
      email,
      role,
    });
    navigate("/");
  };

  return (
    <div className="container py-5" style={{ maxWidth: "420px" }}>
      <div className="card shadow-sm border-0 p-4">
        <h3 className="fw-bold mb-3 text-center">Login to InfoBlog</h3>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Email</label>
            <input
              type="email"
              className="form-control"
              required
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Password</label>
            <input type="password" className="form-control" required placeholder="Enter your password" />
          </div>
          <div className="mb-3">
            <label className="form-label">Test as Role (mock mode)</label>
            <select
              className="form-select"
              value={role}
              onChange={(e) => setRole(e.target.value)}
            >
              <option value="author">Author (can write & comment)</option>
              <option value="reader">Reader (read, search & comment)</option>
            </select>
          </div>
          <button type="submit" className="btn btn-primary w-100">Login</button>
        </form>
        <p className="text-center mt-3 mb-0 small">
          Don't have an account? <Link to="/register">Register</Link>
        </p>
      </div>
    </div>
  );
}