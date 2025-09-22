
'use client';

import { initializeApp, getApp, getApps } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  projectId: "studio-2423375124-ab49e",
  appId: "1:549108627724:web:66afcb25bcb8e10321b129",
  apiKey: "AIzaSyCDmO3tdgj5sQJkpElvHA_my70JGBOnKZk",
  authDomain: "studio-2423375124-ab49e.firebaseapp.com",
  measurementId: "",
  messagingSenderId: "549108627724"
};

// Initialize Firebase
const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export { app, auth, db };
