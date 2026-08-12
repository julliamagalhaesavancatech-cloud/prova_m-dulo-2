// Importe os SDKs necessários do Firebase via CDN (ou use conforme sua integração)
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyCOHd0nUYeA2zqTC8Lcg74hPBc2QyMBQas",
    authDomain: "prova-modulo-2.firebaseapp.com",
    projectId: "prova-modulo-2",
    storageBucket: "prova-modulo-2.firebasestorage.app",
    messagingSenderId: "815115945581",
    appId: "1:815115945581:web:0ce8707b182850ef0de164"
  };

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);