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
      reference?: string;
      customer_name?: string;
      phone?: string;
      address?: string;
      city?: string;
      pincode?: string;
      payment_method?: string;
      items?: unknown[];
      subtotal?: number;
      shipping?: number;
      total?: number;
    };

    if (!body.customer_name?.trim() || !body.phone?.trim() || !body.address?.trim()) {
      return NextResponse.json(
        { error: 'Customer name, phone, and address are required.' },
        { status: 400 }
      );
    }

    await fsCreateDoc('orders', {
      reference: body.reference || `KB-TEST-${Date.now().toString().slice(-6)}`,
      customer_name: body.customer_name.trim(),
      phone: body.phone.trim(),
      address: body.address.trim(),
      city: (body.city ?? '').trim(),
      pincode: (body.pincode ?? '').trim(),
      payment_method: body.payment_method || 'upi',
      items: Array.isArray(body.items) ? body.items : [],
      subtotal: Number(body.subtotal) || 0,
      shipping: Number(body.shipping) || 0,
      total: Number(body.total) || 0,
      status: 'test_order',
      created_at: new Date().toISOString(),
    });

    return NextResponse.json({ ok: true, saved: true }, { status: 201 });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to save order.';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
