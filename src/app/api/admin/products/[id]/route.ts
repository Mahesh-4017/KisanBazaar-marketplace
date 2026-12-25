import { NextResponse } from 'next/server';
import {
  fsDeleteDoc,
  fsPatchDoc,
  getVerifiedAdminSession,
} from '@/lib/firebase/server';
import { DbProduct } from '@/lib/firebase/types';

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getVerifiedAdminSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { id } = await params;
    const body = (await req.json()) as Partial<DbProduct>;

    const updates: Record<string, unknown> = {
      updated_at: new Date().toISOString(),
    };
    if (body.name !== undefined) updates.name = body.name.trim();
    if (body.category !== undefined && ['tractor', 'part', 'accessory'].includes(body.category)) {
      updates.category = body.category;
    }
    if (body.brand !== undefined) updates.brand = body.brand.trim();
    if (body.price !== undefined) updates.price = Math.max(0, Number(body.price) || 0);
    if (body.stock !== undefined) updates.stock = Math.max(0, Math.round(Number(body.stock) || 0));
    if (body.horsepower !== undefined) updates.horsepower = body.horsepower ? Number(body.horsepower) : null;
    if (body.condition !== undefined) updates.condition = body.condition === 'Used' ? 'Used' : 'New';
    if (body.part_type !== undefined) updates.part_type = body.part_type?.trim() || null;
    if (body.part_number !== undefined) updates.part_number = body.part_number?.trim() || null;
    if (body.location !== undefined) updates.location = body.location?.trim() || null;
    if (body.year !== undefined) updates.year = body.year ? Number(body.year) : null;
    if (body.hours_used !== undefined) updates.hours_used = body.hours_used !== null ? Number(body.hours_used) : null;
    if (body.description !== undefined) updates.description = body.description.trim();
    if (body.compatible_models !== undefined) {
      updates.compatible_models = Array.isArray(body.compatible_models)
        ? body.compatible_models.filter(Boolean)
        : [];
    }
    if (body.photos !== undefined) {
      updates.photos = Array.isArray(body.photos) ? body.photos.filter(Boolean) : [];
    }
    if (body.published !== undefined) updates.published = Boolean(body.published);
    if (body.is_sample !== undefined) updates.is_sample = Boolean(body.is_sample);

    const product = await fsPatchDoc<DbProduct>('products', id, updates, session.token);
    return NextResponse.json({ product });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to update product.';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function DELETE(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getVerifiedAdminSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { id } = await params;
    await fsDeleteDoc('products', id, session.token);
    return NextResponse.json({ ok: true });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to delete product.';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
