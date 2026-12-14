import { initializeApp, getApps, getApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  onAuthStateChanged,
  type User,
} from 'firebase/auth';
import { doc, getDocFromServer, getFirestore } from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';

export const AUTHORIZED_TEACHER_EMAIL = 'maulanakarim9502@gmail.com';

// Initialize Firebase App
const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);

// Initialize Auth & Firestore
export const auth = getAuth(app);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);

const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({
  prompt: 'select_account',
});

// Test connection on boot
export async function testConnection() {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.warn('Firestore offline status check:', error.message);
    }
  }
}
testConnection();

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((p) => ({
          providerId: p.providerId,
          email: p.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error:', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

export interface TeacherSessionResult {
  ok: boolean;
  token: string;
  teacher: {
    email: string;
    name: string;
    photoURL?: string;
  };
}

/**
 * Sign in using Google Popup and exchange the verified ID token with the server.
 * Strict check: Only maulanakarim9502@gmail.com is granted teacher access.
 */
export async function loginWithGoogleAsTeacher(): Promise<TeacherSessionResult> {
  const result = await signInWithPopup(auth, googleProvider);
  const user = result.user;
  const email = (user.email || '').trim().toLowerCase();

  if (email !== AUTHORIZED_TEACHER_EMAIL.toLowerCase()) {
    await signOut(auth);
    throw new Error(
      `Akses Ditolak: Akun "${user.email}" bukan akun guru terdaftar. Anda harus login menggunakan akun "${AUTHORIZED_TEACHER_EMAIL}".`
    );
  }

  const idToken = await user.getIdToken(true);
  const res = await fetch('/api/teacher/google-auth', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ idToken }),
  });

  const contentType = res.headers.get('content-type') || '';
  if (!contentType.includes('application/json')) {
    throw new Error(`Server belum merespons format JSON (kode ${res.status}).`);
  }

  const data = await res.json();
  if (!res.ok || !data.token) {
    await signOut(auth);
    throw new Error(data.error || 'Verifikasi akun Google gagal di server.');
  }

  return {
    ok: true,
    token: data.token,
    teacher: {
      email: user.email || AUTHORIZED_TEACHER_EMAIL,
      name: user.displayName || 'Guru Mau Pintar',
      photoURL: user.photoURL || undefined,
    },
  };
}

/**
 * Log out teacher from both Firebase and the server session.
 */
export async function logoutTeacher(token?: string | null): Promise<void> {
  if (token) {
    try {
      await fetch('/api/teacher/logout', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
      });
    } catch {
      // ignore server logout failure
    }
  }
  try {
    await signOut(auth);
  } catch {
    // ignore
  }
}

/**
 * Listen to Firebase Auth state for automatic session recovery.
 */
export function subscribeTeacherAuth(callback: (user: User | null) => void) {
  return onAuthStateChanged(auth, callback);
}
