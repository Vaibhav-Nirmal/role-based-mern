import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { loginUser } from "../services/api";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  
  // login function from Context to save user data and token
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(""); // Reset error message

    try {
      // Call the login API from your services/api.js
      const res = await loginUser({ email, password });

      if (res.data.token) {
        /* The backend now returns:
           res.data.user = { id, name, email, role, profile }
        */
        login(res.data.user, res.data.token);
        
        // Redirect to dashboard (Dashboard.jsx will decide which view to show)
        navigate("/dashboard");
      }
    } catch (err) {
      // Handle invalid credentials or server errors
      setError(err.response?.data?.message || "Invalid email or password");
    }
  };

  return (
    <div style={styles.container}>
      <form onSubmit={handleSubmit} style={styles.form}>
        <h2 style={styles.title}>Login</h2>
        
        {error && <p style={styles.error}>{error}</p>}

        <div style={styles.inputGroup}>
          <label>Email Address</label>
          <input
            type="email"
            placeholder="enter your email"
            value={email}
            required
            onChange={(e) => setEmail(e.target.value)}
            style={styles.input}
          />
        </div>

        <div style={styles.inputGroup}>
          <label>Password</label>
          <input
            type="password"
            placeholder="enter your password"
            value={password}
            required
            onChange={(e) => setPassword(e.target.value)}
            style={styles.input}
          />
        </div>

        <button type="submit" style={styles.button}>
          Login
        </button>

        <p style={styles.footerText}>
          New Student?{" "}
          <span style={styles.link} onClick={() => navigate("/register")}>
            Register here
          </span>
        </p>
      </form>
    </div>
  );
};

/* --- STYLES --- */
const styles = {
  container: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: "100vh",
    background: "linear-gradient(135deg, #f1f5f9 0%, #e2e8f0 100%)",
  },
  form: {
    width: "100%",
    maxWidth: "420px",
    padding: "40px",
    backgroundColor: "var(--card-bg)",
    borderRadius: "16px",
    boxShadow: "var(--shadow)",
  },
  title: {
    fontSize: "28px",
    fontWeight: "700",
    textAlign: "center",
    marginBottom: "8px",
    color: "var(--text-dark)",
  },
  subtitle: {
    textAlign: "center",
    color: "var(--text-muted)",
    marginBottom: "32px",
  },
  inputGroup: { marginBottom: "20px" },
  label: { display: "block", marginBottom: "8px", fontWeight: "500", fontSize: "14px" },
  input: {
    width: "100%",
    padding: "12px 16px",
    borderRadius: "8px",
    border: "1px solid var(--border-color)",
    fontSize: "16px",
    outline: "none",
    transition: "border 0.2s",
  },
  button: {
    width: "100%",
    padding: "14px",
    backgroundColor: "var(--primary)",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "16px",
    fontWeight: "600",
    marginTop: "12px",
    transition: "background 0.2s",
  }
};
export default Login;