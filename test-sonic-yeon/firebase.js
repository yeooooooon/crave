// firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCXY_Qy55p7XmbDG3I_0mMwE-SNKdM5nkQ",
  authDomain: "myappyeon.firebaseapp.com",
  projectId: "myappyeon",
  storageBucket: "myappyeon.firebasestorage.app",
  messagingSenderId: "1035331144727",
  appId: "1:1035331144727:web:ae27c904a377972c822052"
};

// Firebase 초기화
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export { auth, db };
