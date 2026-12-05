import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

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
