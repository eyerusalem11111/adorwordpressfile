import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getAnalytics, isSupported } from 'firebase/analytics';

export const firebaseConfig = {
  apiKey: (import.meta as any).env?.VITE_FIREBASE_API_KEY || "AIzaSyAhH1Li2J4qW2v_f0NKJ7ArgAhhU-P7NSg",
  authDomain: (import.meta as any).env?.VITE_FIREBASE_AUTH_DOMAIN || "ador-tutorial-center.firebaseapp.com",
  projectId: (import.meta as any).env?.VITE_FIREBASE_PROJECT_ID || "ador-tutorial-center",
  storageBucket: (import.meta as any).env?.VITE_FIREBASE_STORAGE_BUCKET || "ador-tutorial-center.firebasestorage.app",
  messagingSenderId: (import.meta as any).env?.VITE_FIREBASE_MESSAGING_SENDER_ID || "1086989598145",
  appId: (import.meta as any).env?.VITE_FIREBASE_APP_ID || "1:1086989598145:web:8e7f00ed48990d41030340",
  measurementId: (import.meta as any).env?.VITE_FIREBASE_MEASUREMENT_ID || "G-NFGQB1FMB3"
};

// Initialize or reuse Firebase App instance
export const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
export const auth = getAuth(app);

// Initialize analytics safely in supported browser contexts
export const initAnalytics = async () => {
  if (typeof window !== 'undefined') {
    try {
      const supported = await isSupported();
      if (supported) {
        return getAnalytics(app);
      }
    } catch (e) {
      console.warn('Firebase Analytics not supported in this environment', e);
    }
  }
  return null;
};
