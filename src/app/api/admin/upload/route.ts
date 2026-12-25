import { NextResponse } from 'next/server';
import { getFirebaseServerConfig, getVerifiedAdminSession } from '@/lib/firebase/server';

const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/avif'];
const MAX_BYTES = 5 * 1024 * 1024;

export async function POST(req: Request) {
  const session = await getVerifiedAdminSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { storageBucket } = getFirebaseServerConfig();
    if (!storageBucket) {
      return NextResponse.json({ error: 'Firebase Storage bucket not configured.' }, { status: 500 });
    }

    const formData = await req.formData();
    const file = formData.get('file');

    if (!(file instanceof File)) {
      return NextResponse.json({ error: 'Please select an image file.' }, { status: 400 });
    }
    if (!ALLOWED_TYPES.includes(file.type)) {
      return NextResponse.json(
        { error: 'Only JPG, PNG, WEBP, or AVIF images are allowed.' },
        { status: 400 }
      );
    }
    if (file.size > MAX_BYTES) {
      return NextResponse.json({ error: 'Image must be 5MB or smaller.' }, { status: 400 });
    }

    const ext = file.name.split('.').pop()?.replace(/[^a-zA-Z0-9]/g, '') || 'jpg';
    const objectName = `products/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
    const bytes = await file.arrayBuffer();

    const uploadUrl = `https://firebasestorage.googleapis.com/v0/b/${encodeURIComponent(storageBucket)}/o?uploadType=media&name=${encodeURIComponent(objectName)}`;
    const uploadRes = await fetch(uploadUrl, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${session.token}`,
        'Content-Type': file.type,
      },
      body: bytes,
    });

    if (!uploadRes.ok) {
      const errText = await uploadRes.text();
      return NextResponse.json(
        { error: `Firebase Storage upload failed (${uploadRes.status}): ${errText}` },
        { status: 500 }
      );
    }

    const data = (await uploadRes.json()) as { name?: string; downloadTokens?: string };
    const encoded = encodeURIComponent(data.name || objectName);
    const tokenPart = data.downloadTokens ? `&token=${encodeURIComponent(data.downloadTokens.split(',')[0])}` : '';
    const publicUrl = `https://firebasestorage.googleapis.com/v0/b/${encodeURIComponent(storageBucket)}/o/${encoded}?alt=media${tokenPart}`;

    return NextResponse.json({ url: publicUrl }, { status: 201 });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Upload error.';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
