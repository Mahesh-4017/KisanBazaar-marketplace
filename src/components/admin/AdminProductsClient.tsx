'use client';

import React, { useState } from 'react';
import {
  Plus,
  Pencil,
  Trash2,
  Upload,
  Eye,
  EyeOff,
  X,
  AlertTriangle,
} from 'lucide-react';
import { DbProduct, ProductCategory } from '@/lib/firebase/types';
import { formatPrice, cn } from '@/lib/utils';
import { compressImageToDataUrl } from '@/lib/imageUpload';

type FormState = {
  id?: string;
  name: string;
  category: ProductCategory;
  brand: string;
  price: string;
  stock: string;
  horsepower: string;
  condition: 'New' | 'Used';
  part_type: string;
  part_number: string;
  description: string;
  compatible_models: string;
  photos: string[];
  published: boolean;
  is_sample: boolean;
};

const EMPTY_FORM: FormState = {
  name: '',
  category: 'tractor',
  brand: '',
  price: '',
  stock: '1',
  horsepower: '',
  condition: 'New',
  part_type: '',
  part_number: '',
  description: '',
  compatible_models: '',
  photos: [],
  published: true,
  is_sample: false,
};

export default function AdminProductsClient({
  initialProducts,
}: {
  initialProducts: DbProduct[];
}) {
  const [products, setProducts] = useState<DbProduct[]>(initialProducts);
  const [formOpen, setFormOpen] = useState(false);
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [photoUrlInput, setPhotoUrlInput] = useState('');
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const [deleteTarget, setDeleteTarget] = useState<DbProduct | null>(null);
  const [deleting, setDeleting] = useState(false);

  const openAdd = () => {
    setForm(EMPTY_FORM);
    setPhotoUrlInput('');
    setError('');
    setFormOpen(true);
  };

  const openEdit = (p: DbProduct) => {
    setForm({
      id: p.id,
      name: p.name,
      category: p.category,
      brand: p.brand,
      price: String(p.price),
      stock: String(p.stock),
      horsepower: p.horsepower ? String(p.horsepower) : '',
      condition: p.condition,
      part_type: p.part_type ?? '',
      part_number: p.part_number ?? '',
      description: p.description,
      compatible_models: (p.compatible_models ?? []).join(', '),
      photos: p.photos ?? [],
      published: p.published,
      is_sample: p.is_sample,
    });
    setPhotoUrlInput('');
    setError('');
    setFormOpen(true);
  };

  const handleUploadPhoto = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    setUploading(true);
    setError('');

    try {
      const nextUrls: string[] = [];
      for (const file of Array.from(files).slice(0, Math.max(1, 4 - form.photos.length))) {
        let uploadedUrl: string | null = null;
        try {
          const fd = new FormData();
          fd.append('file', file);
          const res = await fetch('/api/admin/upload', { method: 'POST', body: fd });
          const data = (await res.json().catch(() => ({}))) as { url?: string };
          if (res.ok && data.url) {
            uploadedUrl = data.url;
          }
        } catch {
          // Fall back to compressed inline image below
        }

        if (!uploadedUrl) {
          uploadedUrl = await compressImageToDataUrl(file, 900, 0.78);
        }
        nextUrls.push(uploadedUrl);
      }

      if (nextUrls.length > 0) {
        setForm((prev) => ({ ...prev, photos: [...prev.photos, ...nextUrls].slice(0, 4) }));
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Image upload failed.');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const addPhotoUrl = () => {
    const trimmed = photoUrlInput.trim();
    if (!trimmed) return;
    setForm((prev) => ({ ...prev, photos: [...prev.photos, trimmed] }));
    setPhotoUrlInput('');
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError('');

    const payload = {
      name: form.name,
      category: form.category,
      brand: form.brand,
      price: Number(form.price) || 0,
      stock: Number(form.stock) || 0,
      horsepower: form.horsepower ? Number(form.horsepower) : null,
      condition: form.condition,
      part_type: form.part_type || null,
      part_number: form.part_number || null,
      description: form.description,
      compatible_models: form.compatible_models
        .split(',')
        .map((m) => m.trim())
        .filter(Boolean),
      photos: form.photos,
      published: form.published,
      is_sample: form.is_sample,
    };

    try {
      const res = await fetch(
        form.id ? `/api/admin/products/${form.id}` : '/api/admin/products',
        {
          method: form.id ? 'PATCH' : 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        }
      );
      const data = (await res.json()) as { product?: DbProduct; error?: string };
      if (!res.ok || !data.product) {
        setError(data.error || 'Could not save product.');
        setSaving(false);
        return;
      }

      if (form.id) {
        setProducts((prev) => prev.map((p) => (p.id === form.id ? data.product! : p)));
      } else {
        setProducts((prev) => [data.product!, ...prev]);
      }

      setFormOpen(false);
    } catch {
      setError('Network error while saving.');
    } finally {
      setSaving(false);
    }
  };

  const togglePublished = async (p: DbProduct) => {
    try {
      const res = await fetch(`/api/admin/products/${p.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ published: !p.published }),
      });
      const data = (await res.json()) as { product?: DbProduct };
      if (res.ok && data.product) {
        setProducts((prev) => prev.map((item) => (item.id === p.id ? data.product! : item)));
      }
    } catch {
      // ignore
    }
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      const res = await fetch(`/api/admin/products/${deleteTarget.id}`, {
        method: 'DELETE',
      });
      if (res.ok) {
        setProducts((prev) => prev.filter((p) => p.id !== deleteTarget.id));
        setDeleteTarget(null);
      }
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="max-w-6xl space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#1F5C3A] mb-1">
            Database Inventory
          </p>
          <h1 className="font-display font-extrabold text-4xl uppercase text-[#1C1F1A]">
            Manage Products
          </h1>
          <p className="text-sm text-[#4B5247] mt-1">
            Changes save straight to Firebase Firestore and update the live website automatically.
          </p>
        </div>

        <button
          type="button"
          onClick={openAdd}
          className="h-14 px-6 rounded-md bg-[#1F5C3A] hover:bg-[#16442A] text-white font-bold text-sm uppercase tracking-[0.08em] inline-flex items-center justify-center gap-2 shrink-0"
        >
          <Plus className="w-5 h-5" /> Add Product
        </button>
      </div>

      {/* Empty State */}
      {products.length === 0 ? (
        <div className="bg-white border border-[#C8C1B1] rounded-lg p-14 text-center">
          <h2 className="font-display font-bold text-3xl uppercase text-[#1C1F1A] mb-2">
            No Products Yet
          </h2>
          <p className="text-sm text-[#4B5247] mb-6">
            Add your first tractor, spare part, or accessory to show it on the website.
          </p>
          <button
            type="button"
            onClick={openAdd}
            className="h-12 px-6 rounded-md bg-[#1F5C3A] text-white font-bold text-xs uppercase tracking-wider"
          >
            + Add First Product
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {products.map((p) => (
            <div
              key={p.id}
              className="bg-white border border-[#C8C1B1] rounded-lg p-4 sm:p-5 flex flex-col gap-4"
            >
              <div className="flex gap-4">
                <div className="w-24 h-20 rounded-md overflow-hidden bg-[#ECE8DC] border border-[#DFDACE] shrink-0">
                  {p.photos?.[0] ? (
                    <img src={p.photos[0]} alt={p.name} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-[10px] text-[#6A7066]">
                      No photo
                    </div>
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-1.5 mb-1">
                    <span className="font-mono-tech text-[10px] uppercase font-bold text-[#1F5C3A] bg-[#F7F5EF] border border-[#DFDACE] px-2 py-0.5 rounded-[3px]">
                      {p.category}
                    </span>
                    {p.is_sample && (
                      <span className="font-mono-tech text-[10px] uppercase font-bold bg-[#1F5C3A] text-white px-2 py-0.5 rounded-[3px]">
                        SAMPLE
                      </span>
                    )}
                    <span
                      className={cn(
                        'font-mono-tech text-[10px] uppercase font-bold px-2 py-0.5 rounded-[3px]',
                        p.published ? 'bg-[#1F5C3A] text-white' : 'bg-[#ECE8DC] text-[#4B5247]'
                      )}
                    >
                      {p.published ? 'Published' : 'Hidden'}
                    </span>
                  </div>

                  <h3 className="font-bold text-base text-[#1C1F1A] truncate">{p.name}</h3>
                  <p className="font-mono-tech text-sm font-bold text-[#1C1F1A] mt-0.5">
                    {formatPrice(Number(p.price))} · Stock: {p.stock}
                    {p.horsepower ? ` · ${p.horsepower} HP` : ''}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 pt-3 border-t border-[#DFDACE]">
                <button
                  type="button"
                  onClick={() => togglePublished(p)}
                  className="h-11 rounded-md border border-[#C8C1B1] hover:border-[#1F5C3A] text-xs font-bold flex items-center justify-center gap-1.5"
                >
                  {p.published ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  {p.published ? 'Hide' : 'Publish'}
                </button>
                <button
                  type="button"
                  onClick={() => openEdit(p)}
                  className="h-11 rounded-md bg-[#F7F5EF] border border-[#C8C1B1] hover:border-[#1F5C3A] text-xs font-bold flex items-center justify-center gap-1.5"
                >
                  <Pencil className="w-4 h-4" /> Edit
                </button>
                <button
                  type="button"
                  onClick={() => setDeleteTarget(p)}
                  className="h-11 rounded-md bg-red-50 border border-red-200 text-red-700 hover:bg-red-100 text-xs font-bold flex items-center justify-center gap-1.5"
                >
                  <Trash2 className="w-4 h-4" /> Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add / Edit Modal */}
      {formOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white border border-[#C8C1B1] rounded-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 sm:p-8">
            <div className="flex items-center justify-between pb-4 mb-6 border-b border-[#DFDACE]">
              <h2 className="font-display font-extrabold text-3xl uppercase text-[#1C1F1A]">
                {form.id ? 'Edit Product' : 'Add Product'}
              </h2>
              <button
                type="button"
                onClick={() => setFormOpen(false)}
                className="p-2 rounded-md hover:bg-[#F7F5EF]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {error && (
              <div className="mb-4 p-3 rounded-md bg-red-50 border border-red-200 text-red-800 text-xs font-medium">
                {error}
              </div>
            )}

            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="block font-mono-tech text-[10px] uppercase text-[#4B5247] mb-1">
                  Product Name *
                </label>
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Ex: Mahindra 575 DI XP Plus"
                  className="w-full h-12 px-4 bg-[#F7F5EF] border border-[#C8C1B1] rounded-md text-sm"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block font-mono-tech text-[10px] uppercase text-[#4B5247] mb-1">
                    Category
                  </label>
                  <select
                    value={form.category}
                    onChange={(e) =>
                      setForm({ ...form, category: e.target.value as ProductCategory })
                    }
                    className="w-full h-12 px-3 bg-[#F7F5EF] border border-[#C8C1B1] rounded-md text-sm font-semibold"
                  >
                    <option value="tractor">Tractor</option>
                    <option value="part">Spare Part</option>
                    <option value="accessory">Accessory</option>
                  </select>
                </div>
                <div>
                  <label className="block font-mono-tech text-[10px] uppercase text-[#4B5247] mb-1">
                    Brand
                  </label>
                  <input
                    value={form.brand}
                    onChange={(e) => setForm({ ...form, brand: e.target.value })}
                    placeholder="Mahindra"
                    className="w-full h-12 px-4 bg-[#F7F5EF] border border-[#C8C1B1] rounded-md text-sm"
                  />
                </div>
                <div>
                  <label className="block font-mono-tech text-[10px] uppercase text-[#4B5247] mb-1">
                    Condition
                  </label>
                  <select
                    value={form.condition}
                    onChange={(e) =>
                      setForm({ ...form, condition: e.target.value as 'New' | 'Used' })
                    }
                    className="w-full h-12 px-3 bg-[#F7F5EF] border border-[#C8C1B1] rounded-md text-sm font-semibold"
                  >
                    <option value="New">New</option>
                    <option value="Used">Used</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block font-mono-tech text-[10px] uppercase text-[#4B5247] mb-1">
                    Price (₹) *
                  </label>
                  <input
                    required
                    type="number"
                    min="0"
                    value={form.price}
                    onChange={(e) => setForm({ ...form, price: e.target.value })}
                    className="w-full h-12 px-3 bg-[#F7F5EF] border border-[#C8C1B1] rounded-md text-sm font-mono-tech"
                  />
                </div>
                <div>
                  <label className="block font-mono-tech text-[10px] uppercase text-[#4B5247] mb-1">
                    Stock *
                  </label>
                  <input
                    required
                    type="number"
                    min="0"
                    value={form.stock}
                    onChange={(e) => setForm({ ...form, stock: e.target.value })}
                    className="w-full h-12 px-3 bg-[#F7F5EF] border border-[#C8C1B1] rounded-md text-sm font-mono-tech"
                  />
                </div>
                <div>
                  <label className="block font-mono-tech text-[10px] uppercase text-[#4B5247] mb-1">
                    Horsepower
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={form.horsepower}
                    onChange={(e) => setForm({ ...form, horsepower: e.target.value })}
                    placeholder="50"
                    className="w-full h-12 px-3 bg-[#F7F5EF] border border-[#C8C1B1] rounded-md text-sm font-mono-tech"
                  />
                </div>
              </div>

              <div>
                <label className="block font-mono-tech text-[10px] uppercase text-[#4B5247] mb-1">
                  Compatible Models (comma separated)
                </label>
                <input
                  value={form.compatible_models}
                  onChange={(e) => setForm({ ...form, compatible_models: e.target.value })}
                  placeholder="Mahindra 575, Swaraj 744 FE, John Deere 5310"
                  className="w-full h-12 px-4 bg-[#F7F5EF] border border-[#C8C1B1] rounded-md text-sm"
                />
              </div>

              <div>
                <label className="block font-mono-tech text-[10px] uppercase text-[#4B5247] mb-1">
                  Description
                </label>
                <textarea
                  rows={3}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  placeholder="Specs, condition details, warranty notes..."
                  className="w-full p-3 bg-[#F7F5EF] border border-[#C8C1B1] rounded-md text-sm"
                />
              </div>

              {/* Photos */}
              <div className="space-y-2">
                <label className="block font-mono-tech text-[10px] uppercase text-[#4B5247]">
                  Photos (Upload to Firebase Storage or paste URL)
                </label>
                <div className="flex flex-col sm:flex-row gap-2">
                  <label className="h-12 px-4 rounded-md border border-[#1F5C3A] text-[#1F5C3A] font-bold text-xs uppercase flex items-center justify-center gap-2 cursor-pointer hover:bg-[#1F5C3A] hover:text-white transition-colors shrink-0">
                    <Upload className="w-4 h-4" />
                    {uploading ? 'Uploading...' : 'Upload Photo'}
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      className="hidden"
                      onChange={handleUploadPhoto}
                      disabled={uploading}
                    />
                  </label>
                  <input
                    value={photoUrlInput}
                    onChange={(e) => setPhotoUrlInput(e.target.value)}
                    placeholder="Or paste image URL..."
                    className="flex-1 h-12 px-3 bg-[#F7F5EF] border border-[#C8C1B1] rounded-md text-sm"
                  />
                  <button
                    type="button"
                    onClick={addPhotoUrl}
                    className="h-12 px-4 rounded-md bg-[#ECE8DC] text-xs font-bold uppercase"
                  >
                    Add URL
                  </button>
                </div>

                {form.photos.length > 0 && (
                  <div className="flex flex-wrap gap-2 pt-2">
                    {form.photos.map((url, idx) => (
                      <div key={`${url}-${idx}`} className="relative w-20 h-16 rounded border overflow-hidden">
                        <img src={url} alt="" className="w-full h-full object-cover" />
                        <button
                          type="button"
                          onClick={() =>
                            setForm((prev) => ({
                              ...prev,
                              photos: prev.photos.filter((_, i) => i !== idx),
                            }))
                          }
                          className="absolute top-0.5 right-0.5 w-5 h-5 bg-black/70 text-white rounded flex items-center justify-center"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Published Toggle */}
              <div className="flex items-center gap-6 pt-2">
                <label className="inline-flex items-center gap-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.published}
                    onChange={(e) => setForm({ ...form, published: e.target.checked })}
                    className="w-5 h-5 accent-[#1F5C3A]"
                  />
                  <span className="text-sm font-bold text-[#1C1F1A]">Published (visible on website)</span>
                </label>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-[#DFDACE]">
                <button
                  type="button"
                  onClick={() => setFormOpen(false)}
                  className="h-12 px-5 rounded-md border border-[#C8C1B1] text-xs font-bold uppercase"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="h-12 px-7 rounded-md bg-[#1F5C3A] hover:bg-[#16442A] text-white text-xs font-bold uppercase tracking-wider disabled:opacity-60"
                >
                  {saving ? 'Saving...' : form.id ? 'Save Changes' : 'Create Product'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Are You Sure? Delete Dialog */}
      {deleteTarget && (
        <div className="fixed inset-0 z-50 bg-black/55 flex items-center justify-center p-4">
          <div className="bg-white border border-[#C8C1B1] rounded-lg max-w-md w-full p-6 sm:p-7 space-y-4">
            <div className="flex items-center gap-3 text-red-700">
              <AlertTriangle className="w-6 h-6 shrink-0" />
              <h3 className="font-display font-extrabold text-2xl uppercase">Are you sure?</h3>
            </div>
            <p className="text-sm text-[#4B5247]">
              This will permanently delete <strong>{deleteTarget.name}</strong> from your Firebase Firestore database. It will not come back.
            </p>
            <div className="grid grid-cols-2 gap-3 pt-2">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                className="h-12 rounded-md border border-[#C8C1B1] font-bold text-xs uppercase"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={deleting}
                onClick={confirmDelete}
                className="h-12 rounded-md bg-red-600 hover:bg-red-700 text-white font-bold text-xs uppercase disabled:opacity-60"
              >
                {deleting ? 'Deleting...' : 'Yes, Delete'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
