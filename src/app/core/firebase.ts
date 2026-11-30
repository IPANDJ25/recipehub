import { getFirestore } from 'firebase/firestore';
import { initializeApp } from "firebase/app"
import { getAuth } from 'firebase/auth';
const firebaseConfig = {
  apiKey: "AIzaSyCir3n_eMriyP-YpBhEJweN2kJU2L0uXbQ",
  authDomain: "recipehub-35e95.firebaseapp.com",
  projectId: "recipehub-35e95",
  storageBucket: "recipehub-35e95.firebasestorage.app",
  messagingSenderId: "706130526992",
  appId: "1:706130526992:web:786dd16818228961ef5b95"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);