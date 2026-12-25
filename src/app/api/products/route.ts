import { NextResponse } from 'next/server';
import { fsListCollection, getFirebaseServerConfig } from '@/lib/firebase/server';
import { DbProduct } from '@/lib/firebase/types';

interface SellerListingDoc {
  id: string;
  status?: string;
  category?: string;
  brand?: string;
  title?: string;
  year?: number | null;
  hours?: number | null;
  description?: string;
  price?: number;
  location?: string;
  image?: string;
  photos?: string[];
  created_at?: string;
  updated_at?: string;
}

function mapSellerListingToProduct(l: SellerListingDoc): DbProduct {
  const rawCat = (l.category ?? 'tractor').toLowerCase();
  const category: DbProduct['category'] =
    rawCat.includes('part')
      ? 'part'
      : rawCat.includes('accessor') || rawCat.includes('tyre') || rawCat.includes('irrigation')
        ? 'accessory'
        : 'tractor';

  const photoList =
    Array.isArray(l.photos) && l.photos.length > 0
      ? l.photos.filter(Boolean)
      : l.image
        ? [l.image]
        : [];

  return {
    id: l.id,
    name: l.title || 'Equipment Listing',
    category,
    brand: l.brand || 'Seller Listing',
    price: Number(l.price) || 0,
    stock: 1,
    horsepower: null,
    condition: 'Used',
    part_type: category === 'part' ? l.category || null : null,
    part_number: null,
    location: l.location || 'India',
    year: l.year ?? new Date().getFullYear(),
    hours_used: l.hours ?? 0,
    description: l.description || '',
    compatible_models: [],
    photos: photoList,
    published: true,
    is_sample: false,
    created_at: l.created_at || new Date().toISOString(),
    updated_at: l.updated_at || new Date().toISOString(),
  };
}

export async function GET(req: Request) {
  const { configured } = getFirebaseServerConfig();
  if (!configured) {
    return NextResponse.json({ configured: false, products: [] as DbProduct[] });
  }

  try {
    const { searchParams } = new URL(req.url);
    const category = searchParams.get('category');

    const [allProducts, allListings] = await Promise.all([
      fsListCollection<DbProduct>('products').catch(() => [] as DbProduct[]),
      fsListCollection<SellerListingDoc>('listings').catch(() => [] as SellerListingDoc[]),
    ]);

    const publishedProducts = allProducts.filter((p) => p.published === true);
    const activeListings = allListings
      .filter((l) => (l.status ?? 'active') === 'active')
      .map(mapSellerListingToProduct);

    // Combine without exposing any seller phone numbers
    const combined = [...activeListings, ...publishedProducts].filter(
      (p) =>
        !category ||
        !['tractor', 'part', 'accessory'].includes(category) ||
        p.category === category
    );

    combined.sort((a, b) => (b.created_at ?? '').localeCompare(a.created_at ?? ''));

    return NextResponse.json({ configured: true, products: combined });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to load products.';
    return NextResponse.json({ configured: true, products: [], error: message }, { status: 500 });
  }
}
