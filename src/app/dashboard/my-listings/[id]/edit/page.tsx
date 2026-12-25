'use client';

import React, { useEffect, useState, use } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Save, AlertCircle, Upload, X } from 'lucide-react';
import { doc, getDoc, updateDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { compressImageToDataUrl } from '@/lib/imageUpload';

export default function EditListingPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const [photos, setPhotos] = useState<string[]>([]);
  const [form, setForm] = useState({
    title: '',
    price: '',
    location: '',
    status: 'active',
    description: '',
  });

  useEffect(() => {
    getDoc(doc(db, 'listings', id))
      .then((snap) => {
        if (!snap.exists()) {
          setError('Listing not found.');
          return;
        }
        const d = snap.data();
        setForm({
          title: d.title ?? '',
          price: d.price ? String(d.price) : '',
          location: d.location ?? '',
          status: d.status ?? 'active',
          description: d.description ?? '',
        });
        const existingPhotos = Array.isArray(d.photos) && d.photos.length > 0
          ? d.photos.filter(Boolean)
          : d.image
            ? [d.image]
            : [];
        setPhotos(existingPhotos);
      })
      .catch(() => setError('Could not load listing.'))
      .finally(() => setLoading(false));
  }, [id]);

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    setUploading(true);
    setError('');
    try {
      const next: string[] = [];
      for (const file of Array.from(files).slice(0, Math.max(0, 4 - photos.length))) {
        next.push(await compressImageToDataUrl(file, 900, 0.78));
      }
      if (next.length > 0) setPhotos((prev) => [...prev, ...next].slice(0, 4));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not process image.');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      await updateDoc(doc(db, 'listings', id), {
        title: form.title.trim(),
        price: Number(form.price) || 0,
        location: form.location.trim(),
        status: form.status,
        description: form.description.trim(),
        image: photos[0] || '',
        photos,
      });
      router.push('/dashboard/my-listings');
    } catch {
      setError('Failed to save changes.');
      setSaving(false);
    }
  };

  const labelCls = 'block font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--kb-ink-subtle)] mb-1.5';
  const inputCls = 'w-full h-12 px-4 rounded-md border border-[var(--kb-line-strong)] bg-[#F7F5EF] focus:bg-white focus:border-[#1F5C3A] text-sm font-medium outline-none';

  return (
    <div className="max-w-2xl space-y-6">
      <Link
        href="/dashboard/my-listings"
        className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#1F5C3A] hover:underline"
      >
        <ArrowLeft className="w-3.5 h-3.5" /> Back to My Listings
      </Link>

      <h1 className="font-display font-extrabold text-4xl uppercase text-[#1C1F1A]">
        Edit Listing
      </h1>

      {loading ? (
        <div className="bg-white border border-[var(--kb-line-strong)] rounded-lg p-10 text-sm text-[var(--kb-ink-muted)]">
          Loading listing details...
        </div>
      ) : (
        <form
          onSubmit={handleSave}
          className="bg-white border border-[var(--kb-line-strong)] rounded-lg p-6 sm:p-8 space-y-5"
        >
          {error && (
            <div className="p-3 rounded-md bg-red-50 border border-red-200 text-red-800 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4" /> {error}
            </div>
          )}

          <div>
            <label className={labelCls}>Title</label>
            <input
              required
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className={inputCls}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className={labelCls}>Price (₹)</label>
              <input
                type="number"
                required
                value={form.price}
                onChange={(e) => setForm({ ...form, price: e.target.value })}
                className={`${inputCls} font-mono-tech`}
              />
            </div>
            <div>
              <label className={labelCls}>Status</label>
              <select
                value={form.status}
                onChange={(e) => setForm({ ...form, status: e.target.value })}
                className={inputCls}
              >
                <option value="active">Active</option>
                <option value="pending">Pending</option>
                <option value="sold">Sold</option>
              </select>
            </div>
          </div>

          <div>
            <label className={labelCls}>Location</label>
            <input
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
              className={inputCls}
            />
          </div>

          <div>
            <label className={labelCls}>Description</label>
            <textarea
              rows={4}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="w-full p-4 rounded-md border border-[var(--kb-line-strong)] bg-[#F7F5EF] focus:bg-white focus:border-[#1F5C3A] text-sm outline-none resize-none"
            />
          </div>

          <div className="space-y-2.5">
            <label className={labelCls}>Photos (up to 4)</label>
            <label className="h-11 px-4 rounded-md border border-[#1F5C3A] text-[#1F5C3A] hover:bg-[#1F5C3A] hover:text-white text-xs font-bold uppercase inline-flex items-center gap-2 cursor-pointer transition-colors">
              <Upload className="w-4 h-4" />
              {uploading ? 'Processing...' : 'Upload Photo'}
              <input
                type="file"
                accept="image/*"
                multiple
                className="hidden"
                onChange={handlePhotoUpload}
                disabled={uploading || photos.length >= 4}
              />
            </label>
            {photos.length > 0 && (
              <div className="flex flex-wrap gap-2.5 pt-1">
                {photos.map((src, idx) => (
                  <div
                    key={`${idx}-${src.slice(0, 20)}`}
                    className="relative w-24 h-20 rounded-md overflow-hidden border border-[var(--kb-line-strong)] bg-[#ECE8DC]"
                  >
                    <img src={src} alt={`Listing photo ${idx + 1}`} className="w-full h-full object-cover" />
                    <button
                      type="button"
                      onClick={() => setPhotos((prev) => prev.filter((_, i) => i !== idx))}
                      aria-label="Remove photo"
                      className="absolute top-1 right-1 w-5 h-5 rounded bg-black/75 text-white flex items-center justify-center"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <Link
              href="/dashboard/my-listings"
              className="h-12 px-5 rounded-md border border-[var(--kb-line-strong)] text-xs font-bold uppercase flex items-center"
            >
              Cancel
            </Link>
            <button
              type="submit"
              disabled={saving}
              className="h-12 px-7 rounded-md bg-[#1F5C3A] hover:bg-[#16442A] text-white text-xs font-bold uppercase tracking-wider inline-flex items-center gap-2 disabled:opacity-60"
            >
              <Save className="w-4 h-4" />
              {saving ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
