import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, User } from 'firebase/auth';
import { doc, getDocFromServer, getFirestore } from 'firebase/firestore';
import bundledFirebaseConfig from '../../firebase-applet-config.json';

function readViteEnv(key: string, fallback: string): string {
  const val = import.meta.env?.[key];
  return typeof val === 'string' && val.trim().length > 0 ? val.trim() : fallback;
}

const resolvedFirebaseConfig = {
  apiKey: readViteEnv('VITE_FIREBASE_API_KEY', bundledFirebaseConfig.apiKey),
  authDomain: readViteEnv('VITE_FIREBASE_AUTH_DOMAIN', bundledFirebaseConfig.authDomain),
  projectId: readViteEnv('VITE_FIREBASE_PROJECT_ID', bundledFirebaseConfig.projectId),
  storageBucket: readViteEnv('VITE_FIREBASE_STORAGE_BUCKET', bundledFirebaseConfig.storageBucket),
  messagingSenderId: readViteEnv(
    'VITE_FIREBASE_MESSAGING_SENDER_ID',
    bundledFirebaseConfig.messagingSenderId
  ),
  appId: readViteEnv('VITE_FIREBASE_APP_ID', bundledFirebaseConfig.appId),
  firestoreDatabaseId: readViteEnv(
    'VITE_FIREBASE_FIRESTORE_DATABASE_ID',
    bundledFirebaseConfig.firestoreDatabaseId
  ),
};

export const OWNER_ADMIN_EMAIL = 'alihossama2013@gmail.com';
export const FIREBASE_PROJECT_ID = resolvedFirebaseConfig.projectId;
export const FIRESTORE_DATABASE_ID = resolvedFirebaseConfig.firestoreDatabaseId;
export const FIREBASE_CONSOLE_DATA_URL = `https://console.firebase.google.com/project/${resolvedFirebaseConfig.projectId}/firestore/databases/${resolvedFirebaseConfig.firestoreDatabaseId}/data`;

const app = initializeApp(resolvedFirebaseConfig);
export const db = getFirestore(app, resolvedFirebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });

export function isVerifiedOwnerAdmin(user: User | null): boolean {
  if (!user) return false;
  return Boolean(
    user.emailVerified &&
      user.email &&
      user.email.toLowerCase() === OWNER_ADMIN_EMAIL.toLowerCase()
  );
}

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

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

async function testConnection(): Promise<void> {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration.');
    }
  }
}

void testConnection();
