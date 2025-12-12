import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getAnalytics } from "firebase/analytics";
import { getStorage } from "firebase/storage";
import { getFunctions } from "firebase/functions";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyCXudhS_hHijxGvoWlUm2zNWluQ2cpQMw4",
    authDomain: "numerano-c5bdd.firebaseapp.com",
    projectId: "numerano-c5bdd",
    storageBucket: "numerano-c5bdd.firebasestorage.app",
    messagingSenderId: "421495590742",
    appId: "1:421495590742:web:5498e14cf0aed0cedcd0f7",
    measurementId: "G-V8H7P3Y3ZT"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const storage = getStorage(app);
export const functions = getFunctions(app);
export const db = getFirestore(app);
export const auth = getAuth(app);