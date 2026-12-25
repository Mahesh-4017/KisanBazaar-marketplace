'use client';

import { useEffect, useState } from 'react';
import { DbProduct } from '@/lib/firebase/types';
import { Listing } from '@/types';
import { PartProduct, PartType } from '@/data/parts';

export function dbProductToListing(p: DbProduct): Listing {
  return {
    id: p.id,
    title: p.name,
    titleHindi: p.is_sample ? 'सैंपल उत्पाद' : '',
    price: Number(p.price),
    category: 'Tractors',
    location: p.location || 'India',
    image: p.photos?.[0] || '/Images/about-open-field.jpg',
    year: p.year || new Date().getFullYear(),
    hoursUsed: p.hours_used ?? 0,
    condition: p.condition === 'Used' ? 'Good' : 'New',
    brand: p.brand,
    horsepower: p.horsepower ?? undefined,
  };
}

export function dbProductToPart(p: DbProduct): PartProduct {
  const validPartType = (
    ['Filters', 'Hydraulics', 'Clutch & Brake', 'Electrical', 'Tyres & Tubes', 'Oils & Fluids', 'Accessories'].includes(
      p.part_type ?? ''
    )
      ? p.part_type
      : p.category === 'accessory'
        ? 'Accessories'
        : 'Filters'
  ) as PartType;

  return {
    id: p.id,
    name: p.name,
    nameHindi: p.is_sample ? 'सैंपल' : '',
    partNumber: p.part_number || 'DB-SKU',
    brand: p.brand || 'Universal',
    partType: validPartType,
    price: Number(p.price),
    stock: p.stock,
    image: p.photos?.[0] || '/Images/part-filter-kit.png',
    description: p.description || '',
    compatibleModels: p.compatible_models ?? [],
    specs: [
      { label: 'Category', value: p.category === 'accessory' ? 'Accessory' : 'Spare Part' },
      { label: 'Condition', value: p.condition },
      { label: 'Stock', value: `${p.stock} available` },
    ],
    isSample: true,
  };
}

export function useStoreProducts() {
  const [products, setProducts] = useState<DbProduct[] | null>(null);
  const [configured, setConfigured] = useState<boolean>(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    fetch('/api/products', { cache: 'no-store' })
      .then((res) => res.json())
      .then((data: { configured?: boolean; products?: DbProduct[] }) => {
        if (!active) return;
        setConfigured(Boolean(data.configured));
        setProducts(Array.isArray(data.products) ? data.products : []);
      })
      .catch(() => {
        if (!active) return;
        setConfigured(false);
        setProducts([]);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  return { products, configured, loading };
}
