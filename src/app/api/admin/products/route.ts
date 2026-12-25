import { NextResponse } from 'next/server';
import {
  fsCreateDoc,
  fsListCollection,
  getVerifiedAdminSession,
} from '@/lib/firebase/server';
import { DbProduct } from '@/lib/firebase/types';

export async function GET() {
  const session = await getVerifiedAdminSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const products = await fsListCollection<DbProduct>('products', session.token);
    return NextResponse.json({ products });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to load products.';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  const session = await getVerifiedAdminSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = (await req.json()) as Partial<DbProduct>;
    if (!body.name?.trim()) {
      return NextResponse.json({ error: 'Product name is required.' }, { status: 400 });
    }

    const now = new Date().toISOString();
    const payload = {
      name: body.name.trim(),
      category: ['tractor', 'part', 'accessory'].includes(body.category ?? '')
        ? body.category
        : 'tractor',
      brand: (body.brand ?? '').trim(),
      price: Math.max(0, Number(body.price) || 0),
      stock: Math.max(0, Math.round(Number(body.stock) || 0)),
      horsepower: body.horsepower ? Number(body.horsepower) : null,
      condition: body.condition === 'Used' ? 'Used' : 'New',
      part_type: body.part_type?.trim() || null,
      part_number: body.part_number?.trim() || null,
      location: body.location?.trim() || null,
      year: body.year ? Number(body.year) : null,
      hours_used: body.hours_used !== undefined && body.hours_used !== null ? Number(body.hours_used) : null,
      description: (body.description ?? '').trim(),
      compatible_models: Array.isArray(body.compatible_models)
        ? body.compatible_models.filter(Boolean)
        : [],
      photos: Array.isArray(body.photos) ? body.photos.filter(Boolean) : [],
      published: body.published !== false,
      is_sample: Boolean(body.is_sample),
      created_at: now,
      updated_at: now,
    };

    const product = await fsCreateDoc<DbProduct>('products', payload, session.token);
    return NextResponse.json({ product }, { status: 201 });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to create product.';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
