import { initializeApp } from 'firebase/app';
import {
  getAuth,
  signInWithEmailAndPassword,
  signOut,
  type Auth,
  type UserCredential,
} from 'firebase/auth';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

const hasFirebaseConfig = Object.values(firebaseConfig).every(Boolean);

let auth: Auth | null = null;

if (hasFirebaseConfig) {
  const app = initializeApp(firebaseConfig);
  auth = getAuth(app);
}

export const firebaseEnabled = hasFirebaseConfig;

export async function loginWithFirebase(
  email: string,
  password: string,
): Promise<UserCredential | null> {
  if (!auth) return null;
  return signInWithEmailAndPassword(auth, email, password);
}

export async function logoutFirebase(): Promise<void> {
  if (!auth) return;
  await signOut(auth);
}
