// admin_app/firebase.js
import { initializeApp, getApp, getApps } from "firebase/app";
import {
  initializeAuth,
  getReactNativePersistence,
  getAuth,
} from "firebase/auth";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { getFirestore } from "firebase/firestore";
import { getFunctions } from "firebase/functions";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyB9ThIDs4hNy_IUTHmIwGPYjhbS-rbmGYM",
  authDomain: "cambridge-school-e4a8f.firebaseapp.com",
  databaseURL:
    "https://cambridge-school-e4a8f-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "cambridge-school-e4a8f",
  storageBucket: "cambridge-school-e4a8f.firebasestorage.app",
  messagingSenderId: "586644599616",
  appId: "1:586644599616:web:ef120c3f3448ca65a180a5",
  measurementId: "G-L6QFTR85TC",
};

// Main app
const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

// Auth (React Native: initializeAuth bir marta!)
let auth;
try {
  auth = initializeAuth(app, {
    persistence: getReactNativePersistence(AsyncStorage),
  });
} catch {
  // Agar allaqachon init bo‘lsa
  auth = getAuth(app);
}

export { auth };
export const firestore = getFirestore(app);
export const functions = getFunctions(app); // region kerak bo‘lsa: getFunctions(app, "us-central1")
export const storage = getStorage(app);

// Secondary Auth (admin clientda yangi user yaratishi uchun)
let secondaryApp;
export const getSecondaryAuth = () => {
  if (!secondaryApp) {
    secondaryApp = initializeApp(firebaseConfig, "Secondary");
  }
  try {
    return initializeAuth(secondaryApp, {
      persistence: getReactNativePersistence(AsyncStorage),
    });
  } catch {
    return getAuth(secondaryApp);
  }
};
