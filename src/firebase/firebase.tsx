import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAOSfTw1bmGNoIb25qDqL0OE_c-EGT4iIE",
  authDomain: "artesaniasjp-4aa5a.firebaseapp.com",
  projectId: "artesaniasjp-4aa5a",
  storageBucket: "artesaniasjp-4aa5a.firebasestorage.app",
  messagingSenderId: "320462769626",
  appId: "1:320462769626:web:e95932284e7f123d2544e3",
  measurementId: "G-Z4PN6TW9XP",
};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);
const db = getFirestore(app);

export { auth, db };

