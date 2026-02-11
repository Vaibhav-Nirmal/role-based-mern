import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div style={styles.app}>
      {/* NAVBAR */}
      <nav style={styles.navbar}>
        <div style={styles.logo}>MyWebsite</div>

        <div
          style={{
            ...styles.navLinks,
            ...(menuOpen ? styles.mobileMenu : {}),
          }}
        >
          <span style={styles.link}>Home</span>
          <span style={styles.link}>About Us</span>
          <span style={styles.link}>Contact Us</span>
          <span style={styles.link}>Pages</span>

          {user ? (
            <button style={styles.logoutBtn} onClick={handleLogout}>
              Logout
            </button>
          ) : (
            <button
              style={styles.loginBtn}
              onClick={() => navigate("/")}
            >
              Login
            </button>
          )}
        </div>

        {/* Mobile Toggle */}
        <div
          style={styles.menuIcon}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </div>
      </nav>

      {/* MAIN CONTENT */}
      <main style={styles.main}>
        <h1 style={styles.heading}>
          Welcome {user ? user.name : "Guest"}
        </h1>
        <p style={styles.text}>
          This is a fully responsive, dynamic MERN website UI with
          authentication.
        </p>
      </main>
    </div>
  );
};

export default Dashboard;

/* ====================== STYLES ====================== */

const styles = {
  app: {
    minHeight: "100vh",
    width: "100%",
    backgroundColor: "#f8fafc",
  },

  navbar: {
    width: "100%",
    height: "64px",
    backgroundColor: "#0f172a",
    color: "#fff",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "0 24px",
    position: "relative",
  },

  logo: {
    fontSize: "22px",
    fontWeight: "bold",
  },

  navLinks: {
    display: "flex",
    alignItems: "center",
    gap: "20px",
  },

  link: {
    cursor: "pointer",
    fontSize: "16px",
  },

  loginBtn: {
    padding: "8px 16px",
    borderRadius: "6px",
    border: "none",
    backgroundColor: "#2563eb",
    color: "#fff",
    cursor: "pointer",
  },

  logoutBtn: {
    padding: "8px 16px",
    borderRadius: "6px",
    border: "none",
    backgroundColor: "#dc2626",
    color: "#fff",
    cursor: "pointer",
  },

  menuIcon: {
    display: "none",
    fontSize: "26px",
    cursor: "pointer",
  },

  main: {
    width: "100%",
    padding: "60px 24px",
  },

  heading: {
    fontSize: "36px",
    marginBottom: "12px",
  },

  text: {
    fontSize: "18px",
    color: "#475569",
    maxWidth: "700px",
  },

  /* MOBILE */
  mobileMenu: {
    position: "absolute",
    top: "64px",
    left: 0,
    width: "100%",
    backgroundColor: "#0f172a",
    flexDirection: "column",
    padding: "20px",
  },

  /* RESPONSIVE */
  "@media (max-width: 768px)": {
    navLinks: {
      display: "none",
    },
    menuIcon: {
      display: "block",
    },
  },
};
