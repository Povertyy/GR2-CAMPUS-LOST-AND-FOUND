import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyD8x3l840c9LWEYSa2bw5aEmrkExMeAEXk",
    authDomain: "web-system-abb0f.firebaseapp.com",
    projectId: "web-system-abb0f",
    storageBucket: "web-system-abb0f.firebasestorage.app",
    messagingSenderId: "401246100270",
    appId: "1:401246100270:web:1aa2c70cca99e499f1b8bf"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);