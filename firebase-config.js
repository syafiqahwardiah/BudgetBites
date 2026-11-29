import { initializeApp } from
    "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";

import { getAuth } from
    "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";

import { getFirestore } from
    "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

// Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyDoHA30Tj2cTvkMBDDuml-G2Jdij9MUe0Y",
    authDomain: "budgetbites-v4.firebaseapp.com",
    projectId: "budgetbites-v4",
    storageBucket: "budgetbites-v4.firebasestorage.app",
    messagingSenderId: "86657950589",
    appId: "1:86657950589:web:163f583ff674a3314d6214"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
const auth = getAuth(app);
const db = getFirestore(app);

// Export Firebase services
export { app, auth, db };

console.log("BudgetBites Firebase initialized");