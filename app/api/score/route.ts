import { NextResponse } from 'next/server';
import admin from 'firebase-admin';

if (!admin.apps.length) {
  const serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT || '{}');
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
  });
}

const db = admin.firestore();

// Lấy danh sách Top 10 (GET)
export async function GET() {
  try {
    const snapshot = await db
      .collection('flappy_pi_scores')
      .orderBy('score', 'desc')
      .limit(10)
      .get();

    const top10 = snapshot.docs.map((doc) => ({
      username: doc.data().username,
      score: doc.data().score,
    }));

    return NextResponse.json({ top10 });
  } catch (error) {
    return NextResponse.json({ error: 'Lỗi tải bảng xếp hạng' }, { status: 500 });
  }
}

// Lưu điểm mới và trả về Top 10 cập nhật (POST)
export async function POST(request: Request) {
  try {
    const { uid, username, score } = await request.json();

    if (!uid || !username || typeof score !== 'number') {
      return NextResponse.json({ error: 'Dữ liệu không hợp lệ' }, { status: 400 });
    }

    const userRef = db.collection('flappy_pi_scores').doc(uid);
    const docSnap = await userRef.get();

    // Chỉ ghi đè nếu là người chơi mới hoặc điểm lần này cao hơn kỷ lục cũ
    if (!docSnap.exists || score > docSnap.data()?.score) {
      await userRef.set({
        uid,
        username,
        score,
        updatedAt: admin.firestore.FieldValue.serverTimestamp(),
      });
    }

    // Trả về danh sách Top 10 mới nhất
    const snapshot = await db
      .collection('flappy_pi_scores')
      .orderBy('score', 'desc')
      .limit(10)
      .get();

    const top10 = snapshot.docs.map((doc) => ({
      username: doc.data().username,
      score: doc.data().score,
    }));

    return NextResponse.json({ top10 });
  } catch (error) {
    return NextResponse.json({ error: 'Lỗi lưu điểm' }, { status: 500 });
  }
      }
