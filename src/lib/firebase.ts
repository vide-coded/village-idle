import { initializeApp } from 'firebase/app';
import { getAuth, signInAnonymously } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getFunctions } from 'firebase/functions';

// RG-001: Offline First - Track connection status
export let isFirebaseConnected = false;
export let firebaseError: Error | null = null;

// TODO: Replace with actual Firebase configuration from the Firebase Console
const firebaseConfig = {
    apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "mock-api-key",
    authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "mock-project.firebaseapp.com",
    projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "mock-project",
    storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "mock-project.appspot.com",
    messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "123456789",
    appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:123456789:web:abcdef",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const functions = getFunctions(app);

/**
 * Initialize Firebase Auth with anonymous sign-in
 * Implements silent authentication for new users
 */
export async function initializeFirebaseAuth() {
    try {
        // Check if user is already signed in
        if (!auth.currentUser) {
            await signInAnonymously(auth);
        }
        isFirebaseConnected = true;
        firebaseError = null;
        return { success: true };
    } catch (error) {
        isFirebaseConnected = false;
        firebaseError = error as Error;
        console.warn('Firebase connection failed, running in offline mode:', error);
        return { success: false, error: error as Error };
    }
}

/**
 * Check if Firebase is available
 */
export function isFirebaseAvailable(): boolean {
    return isFirebaseConnected;
}

export default app;
