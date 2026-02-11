import { initializeApp } from "https://www.gstatic.com/firebasejs/11.1.0/firebase-app.js";
import { getFirestore, collection, addDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/11.1.0/firebase-firestore.js";

const firebaseConfig = { 
  apiKey: "AIzaSyBmwthr2P1NvN0AV64Rq5y-dso4U0zGrZQ", 
  authDomain: "hozaifa-telecom.firebaseapp.com", 
  projectId: "hozaifa-telecom", 
  storageBucket: "hozaifa-telecom.firebasestorage.app", 
  messagingSenderId: "4871688088", 
  appId: "1:4871688088:web:f8132b0f2f2385539125ed", 
  measurementId: "G-133P44FZB2" 
};

const app = initializeApp(firebaseConfig); 
const db = getFirestore(app); 

// making it globally accessible for the form as requested
(window as any).db = db;

export { db, collection, addDoc, serverTimestamp };