import { NextResponse } from 'next/server';
import { fsCreateDoc, getFirebaseServerConfig } from '@/lib/firebase/server';

export async function POST(req: Request) {
  const { configured } = getFirebaseServerConfig();
  if (!configured) {
    return NextResponse.json(
      { ok: true, saved: false, note: 'Demo mode: Firebase not configured.' },
      { status: 201 }
    );
  }

  try {
    const body = (await req.json()) as {
      type?: 'quote' | 'test_drive';
      product_id?: string | null;
      product_name?: string;
      customer_name?: string;
      phone?: string;
      preferred_date?: string | null;
      message?: string;
    };

    if (!body.customer_name?.trim() || !body.phone?.trim() || !body.product_name?.trim()) {
      return NextResponse.json(
        { error: 'Name, phone number, and product are required.' },
        { status: 400 }
      );
    }

    await fsCreateDoc('enquiries', {
      type: body.type === 'test_drive' ? 'test_drive' : 'quote',
      product_id: body.product_id || null,
      product_name: body.product_name.trim(),
      customer_name: body.customer_name.trim(),
      phone: body.phone.trim(),
      preferred_date: body.preferred_date?.trim() || null,
      message: body.message?.trim() || '',
      status: 'new',
      created_at: new Date().toISOString(),
    });

    return NextResponse.json({ ok: true, saved: true }, { status: 201 });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to save enquiry.';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
