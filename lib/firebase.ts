import { initializeApp } from "firebase/app";

import {
  getFirestore,
} from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBmuz0RqXRWQnvC-loVlbZ4ceeBaiJgoJI",
  authDomain: "rifa-solidaria-50b32.firebaseapp.com",
  projectId: "rifa-solidaria-50b32",
  storageBucket: "rifa-solidaria-50b32.firebasestorage.app",
  messagingSenderId: "51239878256",
  appId: "1:512398782562:web:2fbae284861d19040ca13b",
};

const app =
  initializeApp(firebaseConfig);

export const db =
  getFirestore(app);