import axios from "axios";

const API = axios.create({ baseURL: "http://localhost:5000/api/auth" });

// Add token to every request automatically
API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");
  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }
  return req;
});

export const loginUser = (formData) => API.post("/login", formData);
export const registerUser = (formData) => API.post("/register", formData);
export const googleLogin = (data) => API.post("/google-login", data);

// NEW: Fetch all students (For Educator)
export const fetchStudents = () => API.get("/students");

// NEW: Update profile (For Student)
export const updateStudentProfile = (data) => API.put("/update-profile", data);