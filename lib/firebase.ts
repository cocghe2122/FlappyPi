import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { saveScore } from "@/lib/firebase";
const firebaseConfig = {
  apiKey: "AIzaSyDngPHnMyYNDnzrKNbPpUW0T9JBhhY-UHU",
  authDomain: "flappypi-app.firebaseapp.com",
  projectId: "flappypi-app",
  storageBucket: "flappypi-app.firebasestorage.app",
  messagingSenderId: "426467841463",
  appId: "1:426467841463:web:306ccfc4b060b2ce5a4432"
};
const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
import { collection, addDoc, query, orderBy, limit, getDocs } from "firebase/firestore";
import { db } from "./lib/firebase";
export const saveScore = async (username: string, score: number) => {
  try {
    await addDoc(collection(db, "leaderboard"), {
      username: username,
      score: score,
      createdAt: new Date()
    });
  } catch (e) { console.error("Lỗi lưu điểm:", e); }
};
export const getTopScores = async () => {
  const q = query(collection(db, "leaderboard"), orderBy("score", "desc"), limit(10));
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => doc.data());
};
