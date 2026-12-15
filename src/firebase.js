
import { initializeApp, getApps, getApp } from "firebase/app";

import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from "firebase/auth";

import {
  getFirestore,
  getDoc,
  getDocs,
  collection,
  addDoc,
  serverTimestamp,
  onSnapshot,
  query,
  where,
  orderBy,
  limit,
  updateDoc,
  setDoc,
  doc
} from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBVCsm5FVWJyvWv2w9oEbTa1DvjUdRnfwA",
  authDomain: "momin-gaming-bd-2770b.firebaseapp.com",
  projectId: "momin-gaming-bd-2770b",
  storageBucket: "momin-gaming-bd-2770b.firebasestorage.app",
  messagingSenderId: "576985253503",
  appId: "1:576985253503:web:10e4f0348caa5f304ba14a"
};

const app = getApps().length
  ? getApp()
  : initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);

export {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  getDoc,
  getDocs,
  collection,
  addDoc,
  serverTimestamp,
  onSnapshot,
  query,
  where,
  orderBy,
  limit,
  updateDoc,
  setDoc,
  doc
};
