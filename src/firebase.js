import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyDCwjWbdYLcpA3EoKM-2qf5mCuhYea0InQ",
  authDomain: "photo-sharing-app-e5a3b.firebaseapp.com",
  projectId: "photo-sharing-app-e5a3b",
  storageBucket: "photo-sharing-app-e5a3b.firebasestorage.app",
  messagingSenderId: "424726128294",
  appId: "1:424726128294:web:de9fcf1ef4028d054e7667",
  measurementId: "G-Y7F1V67GWJ"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const analytics = getAnalytics(app);