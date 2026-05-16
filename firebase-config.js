// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-analytics.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyCvkRUgWo7OQkqNmdmOTOOxtEMN00vj5hE",
  authDomain: "bgxadmin.firebaseapp.com",
  databaseURL: "https://bgxadmin-default-rtdb.firebaseio.com",
  projectId: "bgxadmin",
  storageBucket: "bgxadmin.firebasestorage.app",
  messagingSenderId: "210177074442",
  appId: "1:210177074442:web:740e173c855d5e53b346f3",
  measurementId: "G-QLPYK0GCV9"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getDatabase(app);

// Export the initialized services
export { app, analytics, db };rebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getDatabase(app);

// Export the initialized services
export { app, analytics, db };