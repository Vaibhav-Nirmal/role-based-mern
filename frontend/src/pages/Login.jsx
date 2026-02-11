import { useContext, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../services/api";
import { AuthContext } from "../context/AuthContext";
import { signInWithPopup } from "firebase/auth";
import { auth, googleProvider } from "../firebase/firebase";
import "../styles/auth.css";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  // 🔐 BLOCK LOGIN PAGE IF USER IS ALREADY LOGGED IN
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      navigate("/dashboard");
    }
  }, [navigate]);

  // 🔹 Email + Password Login
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post("/auth/login", { email, password });
      login(res.data);
      navigate("/dashboard");
    } catch (err) {
      alert(err.response?.data?.message || "Login failed");
    }
  };

  // 🔹 Google Login
  const handleGoogleLogin = async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider);

      const userData = {
        name: result.user.displayName,
        email: result.user.email,
      };

      const res = await API.post("/auth/google-login", userData);

      login(res.data);
      navigate("/dashboard");
    } catch (error) {
      console.error(error);
      alert("Google login failed");
    }
  };

  return (
    <div className="auth-box">
      <h2>Login</h2>

      {/* Email / Password Login */}
      <form onSubmit={handleSubmit}>
        <input
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button type="submit">Login</button>
      </form>

      {/* Google Login Button */}
      <button
        onClick={handleGoogleLogin}
        style={{
          marginTop: "12px",
          backgroundColor: "#db4437",
          color: "#fff",
          border: "none",
          padding: "10px",
          width: "100%",
          borderRadius: "6px",
          cursor: "pointer",
        }}
      >
        Login with Google
      </button>

      <p style={{ marginTop: "10px" }}>
        No account? <Link to="/register">Register</Link>
      </p>
    </div>
  );
};

export default Login;
