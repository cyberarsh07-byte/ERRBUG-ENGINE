import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore, collection, addDoc, getDocs, query, orderBy, limit, serverTimestamp } from "firebase/firestore";

// User provided Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyD8QIvNkt70DQYJvvlYpeAhaT_Z-vzjRBY",
  authDomain: "my-fix-engine.firebaseapp.com",
  projectId: "my-fix-engine",
  storageBucket: "my-fix-engine.firebasestorage.app",
  messagingSenderId: "390407872375",
  appId: "1:390407872375:web:7889f1f643a6365ffd0b72"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
export const db = getFirestore(app);

export interface UserLoginRecord {
  id?: string;
  userName: string;
  loginDate: string;
  loginTime: string;
  loginTimestamp: string;
}

/**
 * Record user login date, time, and name into Firestore 'user_logins' collection
 */
export async function recordUserLogin(userName: string): Promise<boolean> {
  try {
    const now = new Date();
    const loginRecord = {
      userName: userName,
      loginDate: now.toLocaleDateString(),
      loginTime: now.toLocaleTimeString(),
      loginTimestamp: now.toISOString(),
      createdAt: serverTimestamp()
    };

    const docRef = await addDoc(collection(db, "user_logins"), loginRecord);
    console.log("Recorded login log to Firestore with ID:", docRef.id);
    return true;
  } catch (error) {
    console.error("Error saving user login to Firestore:", error);
    return false;
  }
}

/**
 * Fetch recent user login records saved in Firestore
 */
export async function getRecentLoginLogs(): Promise<UserLoginRecord[]> {
  try {
    const q = query(collection(db, "user_logins"), orderBy("createdAt", "desc"), limit(20));
    const querySnapshot = await getDocs(q);
    const logs: UserLoginRecord[] = [];
    querySnapshot.forEach((doc) => {
      const data = doc.data();
      logs.push({
        id: doc.id,
        userName: data.userName || 'Anonymous',
        loginDate: data.loginDate || '',
        loginTime: data.loginTime || '',
        loginTimestamp: data.loginTimestamp || '',
      });
    });
    return logs;
  } catch (error) {
    console.error("Error fetching login logs from Firestore:", error);
    return [];
  }
}
