import { initializeApp } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";

const firebaseConfig = {
    apiKey: "AIzaSyAYlVxH7HAhgLKgnNIB1JuUhYAhZeJmBC0",
    authDomain: "mudasir-protfolio.firebaseapp.com",
    projectId: "mudasir-protfolio",
    storageBucket: "mudasir-protfolio.firebasestorage.app",
    messagingSenderId: "613352396296",
    appId: "1:613352396296:web:ab7be25a21a2c2713b23bd"
};

export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);