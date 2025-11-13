
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyD8zbIxU5roJatmpC8Tw1Czzknok9m6Tmg",
  authDomain: "krishilink-client.firebaseapp.com",
  projectId: "krishilink-client",
  storageBucket: "krishilink-client.firebasestorage.app",
  messagingSenderId: "825979496817",
  appId: "1:825979496817:web:6a09d13a0b78200a52aed0",
  measurementId: "G-TCYBKX102G"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth(app);

export { app, analytics, auth };
