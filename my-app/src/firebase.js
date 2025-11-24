// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCjpNkUOqWGFH3FpirKNnEeo3ooetjtKig",
  authDomain: "orderpage-84959.firebaseapp.com",
  projectId: "orderpage-84959",
  storageBucket: "orderpage-84959.firebasestorage.app",
  messagingSenderId: "219413982050",
  appId: "1:219413982050:web:e950ac18ea783572275a3b",
  measurementId: "G-0M52H6BGDC",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db };
