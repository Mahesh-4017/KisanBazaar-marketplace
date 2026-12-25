export type PartType =
  | 'Filters'
  | 'Hydraulics'
  | 'Clutch & Brake'
  | 'Electrical'
  | 'Tyres & Tubes'
  | 'Oils & Fluids'
  | 'Accessories';

export interface PartProduct {
  id: string;
  name: string;
  nameHindi: string;
  partNumber: string;
  brand: string;
  partType: PartType;
  price: number;
  stock: number;
  image: string;
  description: string;
  compatibleModels: string[];
  specs: { label: string; value: string }[];
  isSample: true;
}

export const PART_TYPES: PartType[] = [
  'Filters',
  'Hydraulics',
  'Clutch & Brake',
  'Electrical',
  'Tyres & Tubes',
  'Oils & Fluids',
  'Accessories',
];

/**
 * Sample spare parts & farm accessories catalog.
 * Clearly marked with `isSample: true`. Replace with live inventory API/DB data before production.
 */
export const spareParts: PartProduct[] = [
  {
    id: 'p-oil-filter-kit',
    name: 'Heavy-Duty Oil & Fuel Filter Kit',
    nameHindi: 'ऑयल और फ्यूल फ़िल्टर किट',
    partNumber: 'KB-FLT-204',
    brand: 'Mahindra',
    partType: 'Filters',
    price: 1290,
    stock: 28,
    image: '/Images/part-filter-kit.png',
    description:
      'Complete engine service filter set including primary fuel, secondary fuel, and spin-on lube oil filter element.',
    compatibleModels: ['Mahindra 575 DI', 'Mahindra 475 DI', 'Arjun Novo 605 DI-i', 'Swaraj 744 FE'],
    specs: [
      { label: 'Kit Contents', value: '3 Filter Elements' },
      { label: 'Micron Rating', value: '10 Micron' },
      { label: 'Service Interval', value: '250 – 300 hrs' },
      { label: 'Grade', value: 'OEM Spec (Sample)' },
    ],
    isSample: true,
  },
  {
    id: 'p-clutch-plate',
    name: 'Dual-Clutch Plate Assembly 11"',
    nameHindi: 'ड्यूल क्लच प्लेट असेंबली',
    partNumber: 'KB-CLT-118',
    brand: 'Swaraj',
    partType: 'Clutch & Brake',
    price: 4850,
    stock: 11,
    image: '/Images/part-clutch-plate.png',
    description:
      'High-friction sintered copper clutch plate built for rotavator loads, puddling, and heavy trolley haulage.',
    compatibleModels: ['Swaraj 744 FE', 'Swaraj 735 FE', 'Swaraj 855 FE'],
    specs: [
      { label: 'Diameter', value: '280 mm (11 inch)' },
      { label: 'Material', value: 'Ceramic / Copper Pad' },
      { label: 'Spline Count', value: '10 Splines' },
      { label: 'Clutch Type', value: 'Dual Clutch' },
    ],
    isSample: true,
  },
  {
    id: 'p-hydraulic-pump',
    name: 'Tandem Hydraulic Gear Pump',
    nameHindi: 'हाइड्रोलिक गियर पंप',
    partNumber: 'KB-HYD-310',
    brand: 'John Deere',
    partType: 'Hydraulics',
    price: 8900,
    stock: 7,
    image: '/Images/part-hydraulic-pump.png',
    description:
      'Precision-machined aluminum body hydraulic pump engineered for consistent rear hitch lift and power steering pressure.',
    compatibleModels: ['John Deere 5310 GearPro', 'John Deere 5050D', 'John Deere 5105'],
    specs: [
      { label: 'Flow Rate', value: '32 L/min @ 2200 RPM' },
      { label: 'Max Pressure', value: '210 bar' },
      { label: 'Body Material', value: 'Die-Cast Aluminum' },
      { label: 'Rotation', value: 'Clockwise' },
    ],
    isSample: true,
  },
  {
    id: 'p-led-work-light',
    name: 'Night-Field LED Work Light Pair (48W)',
    nameHindi: 'एलईडी फील्ड वर्क लाइट जोड़ी',
    partNumber: 'KB-ELC-089',
    brand: 'Universal',
    partType: 'Electrical',
    price: 1650,
    stock: 42,
    image: '/Images/part-led-headlight.png',
    description:
      'Dust-proof, waterproof IP67 flood lamps for late-evening ploughing and harvesting visibility.',
    compatibleModels: ['Universal 12V / 24V Tractors', 'All Harvesters', 'Mahindra Arjun', 'Sonalika Tiger'],
    specs: [
      { label: 'Power', value: '48W × 2 Lamps' },
      { label: 'Voltage', value: '12V – 24V DC' },
      { label: 'Protection', value: 'IP67 Waterproof' },
      { label: 'Mounting', value: 'Stainless Bracket Included' },
    ],
    isSample: true,
  },
  {
    id: 'p-rear-tyre',
    name: 'Heavy Lug Rear Tractor Tyre 14.9-28',
    nameHindi: 'पिछला ट्रैक्टर टायर 14.9-28',
    partNumber: 'KB-TYR-149',
    brand: 'Sonalika',
    partType: 'Tyres & Tubes',
    price: 18400,
    stock: 6,
    image: '/Images/hp-commercial-4wd.png',
    description:
      'Deep-lug 12-PR agricultural rear tyre designed for superior mud traction, low soil compaction, and longer road life.',
    compatibleModels: ['Sonalika DI 750', 'Farmtrac 60 Powermaxx', 'New Holland 3630 TX', 'Swaraj 744 FE'],
    specs: [
      { label: 'Size', value: '14.9 – 28' },
      { label: 'Ply Rating', value: '12 PR' },
      { label: 'Type', value: 'Tube-Type Rear' },
      { label: 'Pattern', value: 'Deep R-1 Agri Lug' },
    ],
    isSample: true,
  },
  {
    id: 'p-engine-oil',
    name: 'Diesel Tractor Engine Oil 15W-40 (7.5L)',
    nameHindi: 'डीज़ल ट्रैक्टर इंजन ऑयल 7.5L',
    partNumber: 'KB-OIL-154',
    brand: 'Universal',
    partType: 'Oils & Fluids',
    price: 2450,
    stock: 36,
    image: '/Images/hp-mid-utility.png',
    description:
      'High-viscosity API CI-4 multi-grade diesel oil protecting tractor engines under high ambient Indian summer loads.',
    compatibleModels: ['All 30–75 HP Diesel Tractors', 'Mahindra', 'John Deere', 'Swaraj', 'Kubota'],
    specs: [
      { label: 'Volume', value: '7.5 Litres' },
      { label: 'Viscosity', value: '15W-40' },
      { label: 'API Spec', value: 'CI-4 / SL' },
      { label: 'Pack Type', value: 'Sealed Bucket' },
    ],
    isSample: true,
  },
  {
    id: 'p-canopy-kit',
    name: 'All-Weather Steel Sun Canopy Frame',
    nameHindi: 'स्टील सन कैनोपी छतरी किट',
    partNumber: 'KB-ACC-501',
    brand: 'Universal',
    partType: 'Accessories',
    price: 6200,
    stock: 14,
    image: '/Images/hero-red-utility.png',
    description:
      'Powder-coated tubular canopy with UV-stabilized fiber roof to protect operators during peak summer field shifts.',
    compatibleModels: ['Mahindra 575 / Novo', 'John Deere 5050D / 5310', 'New Holland 3630', 'Eicher 557'],
    specs: [
      { label: 'Frame', value: 'Powder-Coated Steel' },
      { label: 'Roof', value: 'UV-Stabilized Fiber' },
      { label: 'Fittings', value: 'Bolt-On Mounting Kit' },
      { label: 'Color', value: 'Field Green / Neutral' },
    ],
    isSample: true,
  },
  {
    id: 'p-disc-brake-kit',
    name: 'Oil-Immersed Disc Brake Kit',
    nameHindi: 'ऑयल-इमर्स्ड डिस्क ब्रेक किट',
    partNumber: 'KB-BRK-221',
    brand: 'New Holland',
    partType: 'Clutch & Brake',
    price: 3450,
    stock: 19,
    image: '/Images/hp-mini-orchard.png',
    description:
      'Matched friction discs and pressure plates providing smooth, fade-free braking on slopes and loaded trailers.',
    compatibleModels: ['New Holland 3630 TX', 'New Holland 3230', 'Farmtrac 60 Powermaxx'],
    specs: [
      { label: 'Brake Type', value: 'Multi-Disc Oil-Immersed' },
      { label: 'Set Includes', value: 'Friction Discs & Springs' },
      { label: 'Finish', value: 'Heat-Treated Steel' },
      { label: 'Origin', value: 'Sample Spec Data' },
    ],
    isSample: true,
  },
];
