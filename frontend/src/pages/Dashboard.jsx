import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { fetchStudents, updateStudentProfile } from "../services/api";

const Dashboard = () => {
  const { user, logout, updateUserState } = useContext(AuthContext);

  // Switch between Educator and Student views based on the user role
  if (user?.role === "educator") {
    return <EducatorDashboard user={user} logout={logout} />;
  }

  return <StudentDashboard user={user} logout={logout} updateUserState={updateUserState} />;
};

/* --- EDUCATOR VIEW --- */
const EducatorDashboard = ({ user, logout }) => {
  const [students, setStudents] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState(null);

  useEffect(() => {
    const getStudents = async () => {
      try {
        const { data } = await fetchStudents();
        setStudents(data);
      } catch (err) {
        console.error("Failed to fetch students");
      }
    };
    getStudents();
  }, []);

  return (
    <div style={{ display: "flex", height: "100vh" }}>
      {/* Sidebar List */}
      <aside style={{ width: "350px", borderRight: "1px solid #e2e8f0", backgroundColor: "#fff", display: "flex", flexDirection: "column" }}>
        <div style={{ padding: "24px", borderBottom: "1px solid #e2e8f0" }}>
          <h2 style={{ margin: 0, fontSize: "20px" }}>Students List</h2>
          <p style={{ color: "#64748b", fontSize: "14px" }}>{students.length} Total Registered</p>
        </div>
        <div style={{ overflowY: "auto", flex: 1 }}>
          {students.map(s => (
            <div 
              key={s._id} 
              onClick={() => setSelectedStudent(s)}
              style={{
                padding: "16px 24px",
                cursor: "pointer",
                borderBottom: "1px solid #f1f5f9",
                backgroundColor: selectedStudent?._id === s._id ? "#eff6ff" : "transparent",
                borderLeft: selectedStudent?._id === s._id ? "4px solid #2563eb" : "4px solid transparent"
              }}
            >
              <div style={{ fontWeight: "600" }}>{s.name}</div>
              <div style={{ fontSize: "13px", color: "#64748b" }}>Roll: {s.profile?.rollNumber || "N/A"}</div>
            </div>
          ))}
        </div>
      </aside>

      {/* Main Detail Area */}
      <main style={{ flex: 1, padding: "40px", backgroundColor: "#f8fafc", overflowY: "auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "32px" }}>
          <h1>Educator Portal</h1>
          <button onClick={logout} style={styles.logoutBtn}>Logout</button>
        </div>

        {selectedStudent ? (
          <div style={styles.card}>
            <h2 style={{ marginTop: 0 }}>{selectedStudent.name}'s Profile</h2>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px", marginTop: "24px" }}>
              <div><strong>Email:</strong> <p>{selectedStudent.email}</p></div>
              <div><strong>Class:</strong> <p>{selectedStudent.profile?.studentClass || "N/A"}</p></div>
              <div><strong>Roll Number:</strong> <p>{selectedStudent.profile?.rollNumber || "N/A"}</p></div>
              <div><strong>Division:</strong> <p>{selectedStudent.profile?.division || "N/A"}</p></div>
            </div>
            <div style={{ marginTop: "20px" }}>
              <strong>Address:</strong>
              <p style={styles.addressBox}>{selectedStudent.profile?.address || "No address provided"}</p>
            </div>
          </div>
        ) : (
          <div style={{ textAlign: "center", marginTop: "100px", color: "#64748b" }}>
            <p>Select a student from the sidebar to view their full information.</p>
          </div>
        )}
      </main>
    </div>
  );
};

/* --- STUDENT VIEW --- */
const StudentDashboard = ({ user, logout, updateUserState }) => {
  const [formData, setFormData] = useState({
    name: user.name || "",
    studentClass: user.profile?.studentClass || "",
    rollNumber: user.profile?.rollNumber || "",
    division: user.profile?.division || "",
    address: user.profile?.address || "",
    phone: user.profile?.phone || ""
  });

  const handleUpdate = async () => {
    try {
      const { data } = await updateStudentProfile(formData);
      updateUserState(data); 
      alert("Profile updated successfully!");
    } catch (err) {
      alert("Update failed");
    }
  };

  return (
    <div style={{ maxWidth: "800px", margin: "40px auto", padding: "0 20px" }}>
      <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "32px" }}>
        <div>
          <h1 style={{ margin: 0 }}>My Profile</h1>
          <p style={{ color: "#64748b" }}>Welcome back, {user.name}</p>
        </div>
        <button onClick={logout} style={styles.studentLogout}>Logout</button>
      </header>

      <div style={styles.card}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
           <div style={styles.inputGroup}>
             <label style={styles.label}>Full Name</label>
             <input style={styles.input} value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} />
           </div>
           <div style={styles.inputGroup}>
             <label style={styles.label}>Class</label>
             <input style={styles.input} value={formData.studentClass} onChange={(e) => setFormData({...formData, studentClass: e.target.value})} />
           </div>
           <div style={styles.inputGroup}>
             <label style={styles.label}>Roll Number</label>
             <input style={styles.input} value={formData.rollNumber} onChange={(e) => setFormData({...formData, rollNumber: e.target.value})} />
           </div>
           <div style={styles.inputGroup}>
             <label style={styles.label}>Division</label>
             <input style={styles.input} value={formData.division} onChange={(e) => setFormData({...formData, division: e.target.value})} />
           </div>
        </div>
        
        <div style={{ marginTop: "24px" }}>
          <label style={styles.label}>Address</label>
          <textarea style={{ ...styles.input, height: "100px" }} value={formData.address} onChange={(e) => setFormData({...formData, address: e.target.value})} />
        </div>

        <button onClick={handleUpdate} style={styles.primaryBtn}>Update My Details</button>
      </div>
    </div>
  );
};

/* --- SHARED STYLES --- */
const styles = {
  card: {
    backgroundColor: "#fff",
    padding: "32px",
    borderRadius: "16px",
    boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
  },
  label: {
    display: "block",
    marginBottom: "8px",
    fontWeight: "600",
    fontSize: "14px",
    color: "#0f172a"
  },
  input: {
    width: "100%",
    padding: "12px 16px",
    borderRadius: "8px",
    border: "1px solid #e2e8f0",
    fontSize: "16px",
    outline: "none"
  },
  primaryBtn: {
    width: "100%",
    padding: "14px",
    backgroundColor: "#2563eb",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "16px",
    fontWeight: "600",
    marginTop: "24px"
  },
  logoutBtn: {
    padding: "8px 16px",
    borderRadius: "6px",
    border: "1px solid #cbd5e1",
    backgroundColor: "#fff",
    cursor: "pointer"
  },
  studentLogout: {
    color: "#ef4444",
    background: "none",
    border: "none",
    cursor: "pointer",
    fontWeight: "600"
  },
  addressBox: {
    backgroundColor: "#f8fafc",
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #e2e8f0"
  },
  inputGroup: {
    display: "flex",
    flexDirection: "column"
  }
};

export default Dashboard;