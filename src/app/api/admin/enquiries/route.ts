import { NextResponse } from 'next/server';
import {
  fsDeleteDoc,
  fsListCollection,
  fsPatchDoc,
  getVerifiedAdminSession,
} from '@/lib/firebase/server';
import { DbEnquiry } from '@/lib/firebase/types';

export async function GET() {
  const session = await getVerifiedAdminSession();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  try {
    const enquiries = await fsListCollection<DbEnquiry>('enquiries', session.token);
    return NextResponse.json({ enquiries });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Failed to load enquiries.' },
      { status: 500 }
    );
  }
}

export async function PATCH(req: Request) {
  const session = await getVerifiedAdminSession();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  try {
    const { id, status } = (await req.json()) as { id?: string; status?: string };
    if (!id || !['new', 'contacted', 'closed'].includes(status ?? '')) {
      return NextResponse.json({ error: 'Invalid enquiry update.' }, { status: 400 });
    }
    await fsPatchDoc('enquiries', id, { status }, session.token);
    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Update failed.' },
      { status: 500 }
    );
  }
}

export async function DELETE(req: Request) {
  const session = await getVerifiedAdminSession();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');
    if (!id) return NextResponse.json({ error: 'Missing enquiry ID.' }, { status: 400 });

    await fsDeleteDoc('enquiries', id, session.token);
    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Delete failed.' },
      { status: 500 }
    );
  }
}
