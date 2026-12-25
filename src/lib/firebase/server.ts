import { cookies } from 'next/headers';

export const ADMIN_COOKIE_NAME = 'kb_admin_token';

export function getFirebaseServerConfig() {
  const apiKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY ?? '';
  const projectId = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID ?? '';
  const storageBucket = process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET ?? '';
  const adminEmail = (process.env.ADMIN_EMAIL ?? '').trim().toLowerCase();
  const adminUid = (process.env.ADMIN_UID ?? '').trim();

  return {
    apiKey,
    projectId,
    storageBucket,
    adminEmail,
    adminUid,
    configured: Boolean(apiKey && projectId),
  };
}

export interface FirebaseAuthUser {
  localId: string;
  email?: string;
}

/* ─── Firebase Auth REST Helpers ──────────────────────────── */
export async function firebaseSignInWithPassword(email: string, password: string) {
  const { apiKey } = getFirebaseServerConfig();
  if (!apiKey) {
    throw new Error('Firebase is not configured. Check NEXT_PUBLIC_FIREBASE_API_KEY in .env.local.');
  }

  const res = await fetch(
    `https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=${encodeURIComponent(apiKey)}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password, returnSecureToken: true }),
      cache: 'no-store',
    }
  );

  const data = (await res.json()) as {
    idToken?: string;
    expiresIn?: string;
    localId?: string;
    email?: string;
    error?: { message?: string };
  };

  if (!res.ok || !data.idToken || !data.localId) {
    const code = data.error?.message || 'INVALID_LOGIN_CREDENTIALS';
    if (code.includes('INVALID_LOGIN_CREDENTIALS') || code.includes('INVALID_PASSWORD') || code.includes('EMAIL_NOT_FOUND')) {
      throw new Error('Invalid email or password.');
    }
    throw new Error(`Sign-in failed (${code}).`);
  }

  return {
    idToken: data.idToken,
    expiresIn: Number(data.expiresIn) || 3600,
    user: { localId: data.localId, email: data.email },
  };
}

export async function verifyFirebaseIdToken(idToken: string): Promise<FirebaseAuthUser | null> {
  const { apiKey } = getFirebaseServerConfig();
  if (!apiKey || !idToken) return null;

  try {
    const res = await fetch(
      `https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${encodeURIComponent(apiKey)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ idToken }),
        cache: 'no-store',
      }
    );

    if (!res.ok) return null;
    const data = (await res.json()) as { users?: FirebaseAuthUser[] };
    return data.users?.[0]?.localId ? data.users[0] : null;
  } catch {
    return null;
  }
}

export function isAllowedAdminUser(user: FirebaseAuthUser): boolean {
  const { adminEmail, adminUid } = getFirebaseServerConfig();
  // If ADMIN_UID is set, require exact UID match
  if (adminUid) return user.localId === adminUid;
  // If ADMIN_EMAIL is set, require exact email match
  if (adminEmail) return (user.email ?? '').toLowerCase() === adminEmail;
  // If neither restriction env var is set, reject to stay fail-closed until admin sets one
  return false;
}

export async function getVerifiedAdminSession(): Promise<{
  token: string;
  user: FirebaseAuthUser;
} | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  if (!token) return null;

  const user = await verifyFirebaseIdToken(token);
  if (!user || !isAllowedAdminUser(user)) return null;

  return { token, user };
}

/* ─── Firestore REST Codec Helpers ────────────────────────── */
type FsValue =
  | { stringValue: string }
  | { integerValue: string }
  | { doubleValue: number }
  | { booleanValue: boolean }
  | { nullValue: null }
  | { arrayValue: { values?: FsValue[] } }
  | { mapValue: { fields?: Record<string, FsValue> } };

interface FsDocument {
  name: string;
  fields?: Record<string, FsValue>;
  createTime?: string;
  updateTime?: string;
}

export function toFsValue(val: unknown): FsValue {
  if (val === null || val === undefined) return { nullValue: null };
  if (typeof val === 'boolean') return { booleanValue: val };
  if (typeof val === 'number') {
    if (Number.isInteger(val)) return { integerValue: String(val) };
    return { doubleValue: val };
  }
  if (typeof val === 'string') return { stringValue: val };
  if (Array.isArray(val)) {
    return { arrayValue: { values: val.map((item) => toFsValue(item)) } };
  }
  if (typeof val === 'object') {
    const fields: Record<string, FsValue> = {};
    for (const [k, v] of Object.entries(val as Record<string, unknown>)) {
      if (v !== undefined) fields[k] = toFsValue(v);
    }
    return { mapValue: { fields } };
  }
  return { stringValue: String(val) };
}

export function fromFsValue(val: FsValue | undefined): unknown {
  if (!val) return null;
  if ('nullValue' in val) return null;
  if ('booleanValue' in val) return val.booleanValue;
  if ('integerValue' in val) return Number(val.integerValue);
  if ('doubleValue' in val) return val.doubleValue;
  if ('stringValue' in val) return val.stringValue;
  if ('arrayValue' in val) return (val.arrayValue.values ?? []).map((v) => fromFsValue(v));
  if ('mapValue' in val) {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(val.mapValue.fields ?? {})) {
      out[k] = fromFsValue(v);
    }
    return out;
  }
  return null;
}

function docToRecord<T>(doc: FsDocument): T {
  const id = doc.name.split('/').pop() ?? '';
  const obj: Record<string, unknown> = { id };
  for (const [k, v] of Object.entries(doc.fields ?? {})) {
    obj[k] = fromFsValue(v);
  }
  if (!obj.created_at && doc.createTime) obj.created_at = doc.createTime;
  if (!obj.updated_at && doc.updateTime) obj.updated_at = doc.updateTime;
  return obj as T;
}

function fsBaseUrl() {
  const { projectId } = getFirebaseServerConfig();
  return `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(projectId)}/databases/(default)/documents`;
}

function fsHeaders(idToken?: string) {
  const h: Record<string, string> = { 'Content-Type': 'application/json' };
  if (idToken) h.Authorization = `Bearer ${idToken}`;
  return h;
}

export async function fsListCollection<T extends { created_at?: string }>(
  collectionName: string,
  idToken?: string
): Promise<T[]> {
  const res = await fetch(`${fsBaseUrl()}/${collectionName}?pageSize=100`, {
    headers: fsHeaders(idToken),
    cache: 'no-store',
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Firestore read error (${res.status}): ${errText}`);
  }

  const data = (await res.json()) as { documents?: FsDocument[] };
  const rows = (data.documents ?? []).map((d) => docToRecord<T>(d));
  rows.sort((a, b) => (b.created_at ?? '').localeCompare(a.created_at ?? ''));
  return rows;
}

export async function fsCreateDoc<T>(
  collectionName: string,
  payload: Record<string, unknown>,
  idToken?: string
): Promise<T> {
  const fields: Record<string, FsValue> = {};
  for (const [k, v] of Object.entries(payload)) {
    if (v !== undefined) fields[k] = toFsValue(v);
  }

  const res = await fetch(`${fsBaseUrl()}/${collectionName}`, {
    method: 'POST',
    headers: fsHeaders(idToken),
    body: JSON.stringify({ fields }),
    cache: 'no-store',
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Firestore create error (${res.status}): ${errText}`);
  }

  const doc = (await res.json()) as FsDocument;
  return docToRecord<T>(doc);
}

export async function fsPatchDoc<T>(
  collectionName: string,
  id: string,
  updates: Record<string, unknown>,
  idToken: string
): Promise<T> {
  const fields: Record<string, FsValue> = {};
  const maskParams = new URLSearchParams();
  for (const [k, v] of Object.entries(updates)) {
    if (v !== undefined) {
      fields[k] = toFsValue(v);
      maskParams.append('updateMask.fieldPaths', k);
    }
  }

  const res = await fetch(
    `${fsBaseUrl()}/${collectionName}/${encodeURIComponent(id)}?${maskParams.toString()}`,
    {
      method: 'PATCH',
      headers: fsHeaders(idToken),
      body: JSON.stringify({ fields }),
      cache: 'no-store',
    }
  );

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Firestore update error (${res.status}): ${errText}`);
  }

  const doc = (await res.json()) as FsDocument;
  return docToRecord<T>(doc);
}

export async function fsDeleteDoc(
  collectionName: string,
  id: string,
  idToken: string
): Promise<void> {
  const res = await fetch(`${fsBaseUrl()}/${collectionName}/${encodeURIComponent(id)}`, {
    method: 'DELETE',
    headers: fsHeaders(idToken),
    cache: 'no-store',
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Firestore delete error (${res.status}): ${errText}`);
  }
}
