import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { registerUser } from "../services/api";

const Register = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    studentClass: "",
    division: "",
    rollNumber: "",
    address: ""
  });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        name: formData.name,
        email: formData.email,
        password: formData.password,
        profile: {
          studentClass: formData.studentClass,
          division: formData.division,
          rollNumber: formData.rollNumber,
          address: formData.address
        }
      };
      
      await registerUser(payload);
      alert("Registration Successful!");
      navigate("/"); 
    } catch (error) {
      alert(error.response?.data?.message || "Registration Failed");
    }
  };

  return (
    <div className="register-container">
      <div className="register-card">
        <h2 className="auth-title">Student Registration</h2>
        <p className="auth-subtitle">Create your account to join the platform</p>
        
        <form onSubmit={handleSubmit}>
          <div className="register-grid">
            <div className="input-group">
              <label className="input-label">Full Name</label>
              <input 
                className="input-field" 
                type="text" 
                placeholder="Enter your full name"
                required 
                onChange={(e) => setFormData({ ...formData, name: e.target.value })} 
              />
            </div>

            <div className="input-group">
              <label className="input-label">Email</label>
              <input 
                className="input-field" 
                type="email" 
                placeholder="Enter your email"
                required 
                onChange={(e) => setFormData({ ...formData, email: e.target.value })} 
              />
            </div>

            <div className="input-group full-width">
              <label className="input-label">Password</label>
              <input 
                className="input-field" 
                type="password" 
                placeholder="Create a password"
                required 
                onChange={(e) => setFormData({ ...formData, password: e.target.value })} 
              />
            </div>

            <div className="input-group">
              <label className="input-label">Class</label>
              <input 
                className="input-field" 
                type="text" 
                placeholder="e.g. 10th"
                required 
                onChange={(e) => setFormData({ ...formData, studentClass: e.target.value })} 
              />
            </div>

            <div className="input-group">
              <label className="input-label">Roll Number</label>
              <input 
                className="input-field" 
                type="text" 
                placeholder="Enter roll number"
                required 
                onChange={(e) => setFormData({ ...formData, rollNumber: e.target.value })} 
              />
            </div>

            <div className="input-group full-width">
              <label className="input-label">Division</label>
              <input 
                className="input-field" 
                type="text" 
                placeholder="e.g. A"
                required 
                onChange={(e) => setFormData({ ...formData, division: e.target.value })} 
              />
            </div>

            <div className="input-group full-width">
              <label className="input-label">Full Address</label>
              <textarea 
                className="input-field" 
                placeholder="Enter your complete address"
                style={{ height: '80px', resize: 'none' }}
                required 
                onChange={(e) => setFormData({ ...formData, address: e.target.value })} 
              />
            </div>
          </div>

          <button className="btn-primary" type="submit">Create Account</button>
          
          <div className="register-footer">
            Already have an account? 
            <span className="register-link" onClick={() => navigate("/")}> Login</span>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Register;