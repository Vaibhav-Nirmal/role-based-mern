import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { fetchStudents, updateStudentProfile } from "../services/api";

const Dashboard = () => {
  const { user, logout, updateUserState } = useContext(AuthContext);

  // If user role is educator, show Student List
  if (user?.role === "educator") {
    return <EducatorDashboard user={user} logout={logout} />;
  }

  // Otherwise, show Student Profile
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
    <div style={{ padding: "20px" }}>
      <h2>Educator Dashboard</h2>
      <p>Welcome, Professor {user.name}</p>
      <button onClick={logout}>Logout</button>
      <hr />
      <div style={{ display: "flex", gap: "20px" }}>
        <div style={{ flex: 1 }}>
          <h3>All Registered Students</h3>
          {students.map((s) => (
            <div 
              key={s._id} 
              onClick={() => setSelectedStudent(s)}
              style={{ padding: "10px", border: "1px solid #ddd", cursor: "pointer", marginBottom: "5px" }}
            >
              {s.name} ({s.email})
            </div>
          ))}
        </div>
        <div style={{ flex: 1, border: "1px solid #333", padding: "10px" }}>
          {selectedStudent ? (
            <div>
              <h3>Student Details</h3>
              <p><strong>Name:</strong> {selectedStudent.name}</p>
              <p><strong>Email:</strong> {selectedStudent.email}</p>
              <p><strong>Phone:</strong> {selectedStudent.profile?.phone || "N/A"}</p>
              <p><strong>Bio:</strong> {selectedStudent.profile?.bio || "No bio added"}</p>
            </div>
          ) : <p>Select a student to see their full profile</p>}
        </div>
      </div>
    </div>
  );
};

/* --- STUDENT VIEW --- */
const StudentDashboard = ({ user, logout, updateUserState }) => {
  const [formData, setFormData] = useState({
    name: user.name,
    phone: user.profile?.phone || "",
    address: user.profile?.address || "",
    bio: user.profile?.bio || ""
  });

  const handleUpdate = async () => {
    try {
      const { data } = await updateStudentProfile(formData);
      updateUserState(data); // Update local state so UI refreshes
      alert("Profile updated successfully!");
    } catch (err) {
      alert("Update failed");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Student Dashboard</h2>
      <p>Welcome, {user.name}</p>
      <button onClick={logout}>Logout</button>
      <hr />
      <div style={{ maxWidth: "400px" }}>
        <h3>My Profile (Edit your details)</h3>
        <label>Name:</label>
        <input style={{display: 'block', marginBottom: '10px'}} value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} />
        
        <label>Phone:</label>
        <input style={{display: 'block', marginBottom: '10px'}} value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} />
        
        <label>Bio:</label>
        <textarea style={{display: 'block', marginBottom: '10px', width: '100%'}} value={formData.bio} onChange={(e) => setFormData({...formData, bio: e.target.value})} />
        
        <button onClick={handleUpdate}>Save Changes</button>
      </div>
    </div>
  );
};

export default Dashboard;