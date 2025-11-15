import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCfuwDnfefLSRCMSf1lEVAgo6Z2L6iHNRg",
  authDomain: "tuwaiq-eye.firebaseapp.com",
  projectId: "tuwaiq-eye",
  storageBucket: "tuwaiq-eye.firebasestorage.app",
  messagingSenderId: "172545961706",
  appId: "1:172545961706:web:ac6c0558208128122fb193",
  measurementId: "G-SJGLD3V1M0"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export Auth + Firestore
export const auth = getAuth(app);
export const db = getFirestore(app);
