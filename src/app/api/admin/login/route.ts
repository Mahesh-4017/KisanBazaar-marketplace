import { NextResponse } from 'next/server';
import {
  ADMIN_COOKIE_NAME,
  firebaseSignInWithPassword,
  getFirebaseServerConfig,
  isAllowedAdminUser,
} from '@/lib/firebase/server';

export async function POST(req: Request) {
  try {
    const { adminEmail, adminUid } = getFirebaseServerConfig();
    if (!adminEmail && !adminUid) {
      return NextResponse.json(
        {
          error:
            'Please set ADMIN_EMAIL (or ADMIN_UID) in .env.local so only your account can access /admin.',
        },
        { status: 500 }
      );
    }

    const body = (await req.json()) as { email?: string; password?: string };
    const email = (body.email ?? '').trim();
    const password = body.password ?? '';

    if (!email || !password) {
      return NextResponse.json(
        { error: 'Please enter both email and password.' },
        { status: 400 }
      );
    }

    const session = await firebaseSignInWithPassword(email, password);

    if (!isAllowedAdminUser(session.user)) {
      return NextResponse.json(
        { error: 'Access denied. This account is not the authorized store admin.' },
        { status: 403 }
      );
    }

    const res = NextResponse.json({
      ok: true,
      email: session.user.email,
    });

    res.cookies.set(ADMIN_COOKIE_NAME, session.idToken, {
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      path: '/',
      maxAge: Math.min(session.expiresIn || 3600, 60 * 60 * 24),
    });

    return res;
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Sign-in failed.';
    return NextResponse.json({ error: message }, { status: 401 });
  }
}
