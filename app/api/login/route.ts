import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const { pi_auth_token } = await request.json();

    if (!pi_auth_token) {
      return NextResponse.json({ error: 'Thiếu token' }, { status: 400 });
    }

    // Gọi trực tiếp lên máy chủ Pi Network để lấy thông tin Pioneer thật
    const response = await fetch('https://api.minepi.com/v2/me', {
      headers: {
        Authorization: `Bearer ${pi_auth_token}`,
      },
    });

    if (!response.ok) {
      return NextResponse.json({ error: 'Token không hợp lệ' }, { status: 401 });
    }

    const piUser = await response.json();

    // Trả về đúng định dạng LoginDTO mà file pi-auth-context.tsx đang cần
    return NextResponse.json({
      id: piUser.uid,
      username: piUser.username,
      credits_balance: 1000,
      terms_accepted: true,
    });
  } catch (error) {
    return NextResponse.json({ error: 'Lỗi máy chủ' }, { status: 500 });
  }
}
