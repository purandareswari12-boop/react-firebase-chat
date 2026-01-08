// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import {getFirestore} from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCPiUqEJbUISF7XICG4cDKquECtl0eMEAM",
  authDomain: "react-chat-app-26e14.firebaseapp.com",
  projectId: "react-chat-app-26e14",
  storageBucket: "react-chat-app-26e14.firebasestorage.app",
  messagingSenderId: "833200273330",
  appId: "1:833200273330:web:6aee304327f8bfbacf56ab"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);