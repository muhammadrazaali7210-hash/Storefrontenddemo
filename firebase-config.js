import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyBKPbg0Mcf8OJuSgOuhcpQ1ZvRz0yAfU64",
  authDomain: "online-store-2f97a.firebaseapp.com",
  projectId: "online-store-2f97a",
  storageBucket: "online-store-2f97a.firebasestorage.app",
  messagingSenderId: "909275146485",
  appId: "1:909275146485:web:5e15968787dafbee7ffdbc",
  measurementId: "G-FJX9389BXD"
};

// Initialize Firebase & Firestore
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
