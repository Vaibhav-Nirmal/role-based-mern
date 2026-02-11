import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyD4XkWKZdQkhcMeOZcJsog49eZ9wKcANmY",
  authDomain: "step-by-step-plan.firebaseapp.com",
  projectId: "step-by-step-plan",
  storageBucket: "step-by-step-plan.firebasestorage.app",
  messagingSenderId: "443874823974",
  appId: "1:443874823974:web:9108d1c4350341a4f57be7",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// ✅ THESE EXPORTS FIX YOUR ERROR
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
