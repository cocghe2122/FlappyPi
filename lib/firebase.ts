import { initializeApp } from "firebase/app";
import { getFirestore, collection, addDoc, serverTimestamp } from "firebase/firestore";

// Cấu hình dùng biến môi trường (an toàn tuyệt đối)
const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: "flappypi-app.firebaseapp.com",
  projectId: "flappypi-app",
  storageBucket: "flappypi-app.firebasestorage.app",
  messagingSenderId: "426467841463",
  appId: "1:426467841463:web:306ccfc4b060b2ce5a4432"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);

// Hàm này KHÔNG ĐỢI (không dùng await), giúp game chạy mượt không bị khựng
export const saveScore = (username: string, score: number) => {
  addDoc(collection(db, "leaderboard"), {
    username: username || "Guest",
    score: score,
    createdAt: serverTimestamp()
  })
  .then(() => console.log("Gửi điểm thành công!"))
  .catch((error) => console.log("Gửi điểm không ảnh hưởng game:", error));
};
