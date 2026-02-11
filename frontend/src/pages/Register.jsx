import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { registerUser } from "../services/api";

const Register = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    // NEW student-specific fields
    studentClass: "",
    division: "",
    rollNumber: "",
    address: ""
  });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Sending all data to the backend
      // Note: Backend profile object will be constructed from these fields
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
    <div className="auth-container">
      <form onSubmit={handleSubmit} className="auth-form">
        <h2>Student Registration</h2>
        <input type="text" placeholder="Full Name" required 
          onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
        
        <input type="email" placeholder="Email" required 
          onChange={(e) => setFormData({ ...formData, email: e.target.value })} />
        
        <input type="password" placeholder="Password" required 
          onChange={(e) => setFormData({ ...formData, password: e.target.value })} />

        {/* Student Specific Fields */}
        <div className="extra-fields">
          <input type="text" placeholder="Class (e.g. 10th)" required 
            onChange={(e) => setFormData({ ...formData, studentClass: e.target.value })} />
          
          <input type="text" placeholder="Division (e.g. A)" required 
            onChange={(e) => setFormData({ ...formData, division: e.target.value })} />
          
          <input type="text" placeholder="Roll Number" required 
            onChange={(e) => setFormData({ ...formData, rollNumber: e.target.value })} />
          
          <textarea placeholder="Full Address" required 
            onChange={(e) => setFormData({ ...formData, address: e.target.value })} />
        </div>

        <button type="submit">Register</button>
        <p onClick={() => navigate("/")}>Already have an account? Login</p>
      </form>
    </div>
  );
};

export default Register;