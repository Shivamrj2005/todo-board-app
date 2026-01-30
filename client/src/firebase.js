// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAETGUd7D4mmJzDc_7lwz5yn-kElw2PhjQ",
  authDomain: "todo-board-app-2a556.firebaseapp.com",
  projectId: "todo-board-app-2a556",
  storageBucket: "todo-board-app-2a556.firebasestorage.app",
  messagingSenderId: "346280302824",
  appId: "1:346280302824:web:bd6691972bcaeb1473515d"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);