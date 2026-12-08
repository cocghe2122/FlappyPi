import { NextResponse } from 'next/server';
import admin from 'firebase-admin';

if (!admin.apps.length) {
  const serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT || '{}');
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
  });
}

const db = admin.firestore();

// Hàm tính danh sách huy hiệu đạt được dựa trên kỷ lục cao nhất
function getUnlockedBadges(bestScore: number): string[] {
  const badges: string[] = [];
  if (bestScore >= 10) badges.push('pioneer');   // 10đ: Tân binh Pi
  if (bestScore >= 30) badges.push('pilot');     // 30đ: Phi công Pi
  if (bestScore >= 50) badges.push('master');    // 50đ: Bậc thầy Pi
  if (bestScore >= 100) badges.push('legend');   // 100đ: Huyền thoại Pi
  if (bestScore >= 200) badges.push('mythic');   // 200đ: Thần thoại Pi
  return badges;
}

// 1. LẤY TOP 10 + KỶ LỤC & HUY HIỆU CỦA NGƯỜI CHƠI (GET)
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const uid = searchParams.get('uid');

    const snapshot = await db
      .collection('flappy_pi_scores')
      .orderBy('score', 'desc')
      .limit(10)
      .get();

    const top10 = snapshot.docs.map((doc) => {
      const d = doc.data();
      return {
        username: d.username,
        score: d.score,
        badges: getUnlockedBadges(d.score || 0),
      };
    });

    let userBest = 0;
    let userBadges: string[] = [];

    if (uid) {
      const userDoc = await db.collection('flappy_pi_scores').doc(uid).get();
      if (userDoc.exists) {
        userBest = userDoc.data()?.score || 0;
        userBadges = getUnlockedBadges(userBest);
      }
    }

    return NextResponse.json({ top10, userBest, userBadges });
  } catch (error) {
    return NextResponse.json({ error: 'Lỗi tải dữ liệu bảng xếp hạng' }, { status: 500 });
  }
}

// 2. XÁC THỰC CHỐNG CHEAT, LƯU ĐIỂM & CẬP NHẬT HUY HIỆU (POST)
export async function POST(request: Request) {
  try {
    const { uid, username, score, durationMs } = await request.json();

    if (!uid || !username || typeof score !== 'number' || score < 0) {
      return NextResponse.json({ error: 'Dữ liệu không hợp lệ' }, { status: 400 });
    }

    // LỚP BẢO MẬT CHỐNG HACK ĐIỂM:
    // Tốc độ tối đa của game là 2.6px/frame (60fps), khoảng cách ống 200px => tối thiểu ~1.25 giây/ống.
    // Nếu điểm > 0 mà thời gian chơi quá ngắn hoặc điểm phi thực tế (> 1000) -> chặn ngay lập tức.
    if (score > 0) {
      const minRequiredMs = score * 1050; // Tối thiểu 1.05 giây cho mỗi điểm
      if (typeof durationMs !== 'number' || durationMs < minRequiredMs || score > 1000) {
        return NextResponse.json({ error: 'Phát hiện dữ liệu bất thường' }, { status: 403 });
      }
    }

    const userRef = db.collection('flappy_pi_scores').doc(uid);
    const docSnap = await userRef.get();
    const currentBest = docSnap.exists ? docSnap.data()?.score || 0 : 0;

    // Chỉ cập nhật Firestore khi đạt kỷ lục mới cao hơn điểm cũ
    const finalBest = score > currentBest ? score : currentBest;
    const unlockedBadges = getUnlockedBadges(finalBest);

    if (score > currentBest || !docSnap.exists) {
      await userRef.set({
        uid,
        username,
        score: finalBest,
        badges: unlockedBadges,
        updatedAt: admin.firestore.FieldValue.serverTimestamp(),
      });
    }

    // Lấy lại danh sách Top 10 mới nhất
    const snapshot = await db
      .collection('flappy_pi_scores')
      .orderBy('score', 'desc')
      .limit(10)
      .get();

    const top10 = snapshot.docs.map((doc) => {
      const d = doc.data();
      return {
        username: d.username,
        score: d.score,
        badges: getUnlockedBadges(d.score || 0),
      };
    });

    return NextResponse.json({
      top10,
      userBest: finalBest,
      userBadges: unlockedBadges,
    });
  } catch (error) {
    return NextResponse.json({ error: 'Lỗi lưu điểm' }, { status: 500 });
  }
}
