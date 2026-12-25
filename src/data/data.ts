// categories-nextjs/data.ts
export interface Category {
  id: string;
  name: string;
  icon: string;
  color: string;
  gradient: string;
  count: number;
  description: string;
}

export const categories: Category[] = [
  {
    id: 'electronics',
    name: 'Electronics',
    icon: 'Laptop',
    color: '#3B82F6',
    gradient: 'from-blue-500 to-cyan-500',
    count: 1240,
    description: 'Latest gadgets & tech'
  },
  {
    id: 'fashion',
    name: 'Fashion',
    icon: 'Shirt',
    color: '#EC4899',
    gradient: 'from-pink-500 to-rose-500',
    count: 2850,
    description: 'Trending styles & outfits'
  },
  {
    id: 'home',
    name: 'Home & Living',
    icon: 'Home',
    color: '#10B981',
    gradient: 'from-emerald-500 to-teal-500',
    count: 1680,
    description: 'Furniture & decor'
  },
  {
    id: 'beauty',
    name: 'Beauty',
    icon: 'Sparkles',
    color: '#F59E0B',
    gradient: 'from-amber-500 to-orange-500',
    count: 920,
    description: 'Cosmetics & skincare'
  },
  {
    id: 'sports',
    name: 'Sports',
    icon: 'Dumbbell',
    color: '#8B5CF6',
    gradient: 'from-purple-500 to-indigo-500',
    count: 1150,
    description: 'Fitness & equipment'
  },
  {
    id: 'books',
    name: 'Books',
    icon: 'BookOpen',
    color: '#EF4444',
    gradient: 'from-red-500 to-pink-500',
    count: 3200,
    description: 'Reading & learning'
  },
  {
    id: 'toys',
    name: 'Toys & Games',
    icon: 'Gamepad2',
    color: '#06B6D4',
    gradient: 'from-cyan-500 to-blue-500',
    count: 890,
    description: 'Fun for all ages'
  },
  {
    id: 'food',
    name: 'Food & Grocery',
    icon: 'Utensils',
    color: '#84CC16',
    gradient: 'from-lime-500 to-green-500',
    count: 1560,
    description: 'Fresh & organic'
  },
  {
    id: 'automotive',
    name: 'Automotive',
    icon: 'Car',
    color: '#6366F1',
    gradient: 'from-indigo-500 to-purple-500',
    count: 740,
    description: 'Parts & accessories'
  },
  {
    id: 'jewelry',
    name: 'Jewelry',
    icon: 'Gem',
    color: '#A855F7',
    gradient: 'from-purple-500 to-fuchsia-500',
    count: 620,
    description: 'Precious & elegant'
  },
  {
    id: 'pet',
    name: 'Pet Supplies',
    icon: 'Dog',
    color: '#F97316',
    gradient: 'from-orange-500 to-red-500',
    count: 580,
    description: 'Care for your pets'
  },
  {
    id: 'garden',
    name: 'Garden',
    icon: 'Flower2',
    color: '#22C55E',
    gradient: 'from-green-500 to-emerald-500',
    count: 450,
    description: 'Plants & outdoor'
  }
];

export interface TractorCategory {
  id: string;
  name: string;
  nameHindi: string;
  icon: string;
  color: string;
  count: number;
  description: string;
  tag?: string;
}

export const tractorCategories: TractorCategory[] = [
  {
    id: 'tractors',
    name: 'Tractors',
    nameHindi: 'ट्रैक्टर',
    icon: 'Tractor',
    color: '#16A34A',
    count: 1240,
    description: 'New & used tractors from top brands',
    tag: 'Popular',
  },
  {
    id: 'harvesters',
    name: 'Harvesters',
    nameHindi: 'हार्वेस्टर',
    icon: 'Combine',
    color: '#D97706',
    count: 450,
    description: 'Combine & self-propelled harvesters',
    tag: 'Hot',
  },
  {
    id: 'implements',
    name: 'Implements',
    nameHindi: 'कृषि उपकरण',
    icon: 'Wrench',
    color: '#2563EB',
    count: 890,
    description: 'Rotavators, ploughs, harrows & cultivators',
  },
  {
    id: 'seeds',
    name: 'Seeds',
    nameHindi: 'बीज',
    icon: 'Sprout',
    color: '#059669',
    count: 2100,
    description: 'Certified high-yield crop seeds',
  },
  {
    id: 'irrigation',
    name: 'Irrigation',
    nameHindi: 'सिंचाई',
    icon: 'Droplets',
    color: '#0284C7',
    count: 670,
    description: 'Drip systems, sprinklers & water pumps',
  },
  {
    id: 'trailers',
    name: 'Trailers & Trolleys',
    nameHindi: 'ट्रॉली और ट्रेलर',
    icon: 'Truck',
    color: '#7C3AED',
    count: 540,
    description: 'Heavy-duty hydraulic & tipping trolleys',
  },
  {
    id: 'fertilizers',
    name: 'Fertilizers',
    nameHindi: 'उर्वरक',
    icon: 'FlaskConical',
    color: '#0D9488',
    count: 1500,
    description: 'Organic & mineral crop nutrients',
  },
  {
    id: 'spare-parts',
    name: 'Spare Parts',
    nameHindi: 'स्पेयर पार्ट्स',
    icon: 'Settings',
    color: '#475569',
    count: 3200,
    description: 'Genuine engine, clutch & body parts',
  },
  {
    id: 'grain-machinery',
    name: 'Threshers',
    nameHindi: 'थ्रेशर',
    icon: 'Wheat',
    color: '#CA8A04',
    count: 380,
    description: 'Multi-crop threshers & chaff cutters',
  },
  {
    id: 'sprayers',
    name: 'Sprayers',
    nameHindi: 'स्प्रेयर',
    icon: 'Zap',
    color: '#E11D48',
    count: 420,
    description: 'Boom, battery & power sprayers',
    tag: 'New',
  },
  {
    id: 'fuels-oils',
    name: 'Oils & Lubricants',
    nameHindi: 'तेल और लुब्रिकेंट',
    icon: 'Fuel',
    color: '#EA580C',
    count: 290,
    description: 'Engine oils, greases & hydraulic fluids',
  },
  {
    id: 'safety-gear',
    name: 'Tyres & Safety',
    nameHindi: 'टायर और सुरक्षा',
    icon: 'Shield',
    color: '#4F46E5',
    count: 610,
    description: 'Tractor tyres, tubes & operator gear',
  },
];
