"use client";

import React, { useRef, useState, useMemo, useEffect } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useInView,
} from "framer-motion";
import {
  Search,
  SlidersHorizontal,
  Flame,
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  Wrench,
  BadgePercent,
  Truck,
  Headset,
  Star,
  X,
  ChevronDown,
  MapPin,
  Calendar,
  Gauge,
  Phone,
  Mail,
  Camera,
  MessageCircle,
  Globe,
  Play,
  Heart,
  Share2,
  Eye,
  Tractor,
  Leaf,
  Sun,
  Wind,
} from "lucide-react";

// ─── Firebase imports ─────────────────────────────────────────────────────────
// Install: npm install firebase
// Create /lib/firebase.ts with your config and export db from it
//
// import { db } from '@/lib/firebase';
// import { collection, getDocs, query, where, orderBy } from 'firebase/firestore';

// ─── Firebase setup template ──────────────────────────────────────────────────
// /lib/firebase.ts:
//
// import { initializeApp } from 'firebase/app';
// import { getFirestore } from 'firebase/firestore';
//
// const firebaseConfig = {
//   apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
//   authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
//   projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
//   storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
//   messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
//   appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
// };
//
// const app = initializeApp(firebaseConfig);
// export const db = getFirestore(app);

// ─── Firestore data shape (your collection: "tractors") ──────────────────────
// Each doc should have:
// { name, category, hp, price, year, hours, condition, tags[], badge,
//   brand, location, fuelType, images[], description, rating, reviewCount,
//   sellerName, sellerPhone, isFeatured }

/* ─────────────────────────────────────────
   TYPES
───────────────────────────────────────── */
interface Tractor {
  id: string;
  name: string;
  category: string;
  hp: number;
  price: number;
  year: number;
  hours: number;
  condition: "New" | "Used";
  tags: string[];
  badge: string | null;
  brand: string;
  location: string;
  fuelType: string;
  images: string[];
  description: string;
  rating: number;
  reviewCount: number;
  sellerName: string;
  sellerPhone: string;
  isFeatured: boolean;
}

interface Review {
  id: string;
  author: string;
  rating: number;
  comment: string;
  date: string;
  avatar: string;
}

/* ─────────────────────────────────────────
   FALLBACK DATA (used until Firestore loads)
───────────────────────────────────────── */
const MOCK_TRACTORS: Tractor[] = [
  {
    id: "1",
    name: "Mahindra 475 DI",
    category: "Utility",
    hp: 42,
    price: 485000,
    year: 2024,
    hours: 0,
    condition: "New",
    tags: ["4WD", "Loader Ready", "Power Steering"],
    badge: "Best Seller",
    brand: "Mahindra",
    location: "Ludhiana, Punjab",
    fuelType: "Diesel",
    images: [],
    description:
      "India's most trusted utility tractor. Perfect for wheat, rice and sugarcane farming. Equipped with advanced hydraulics and fuel-efficient engine.",
    rating: 4.8,
    reviewCount: 124,
    sellerName: "Harinder Singh",
    sellerPhone: "+91-98765-43210",
    isFeatured: true,
  },
  {
    id: "2",
    name: "Swaraj 744 FE",
    category: "Row Crop",
    hp: 48,
    price: 620000,
    year: 2023,
    hours: 340,
    condition: "Used",
    tags: ["GPS Ready", "AutoSteer", "Turbo"],
    badge: null,
    brand: "Swaraj",
    location: "Karnal, Haryana",
    fuelType: "Diesel",
    images: [],
    description:
      "High-performance row crop tractor with GPS guidance system. Excellent for precision farming in large fields.",
    rating: 4.5,
    reviewCount: 67,
    sellerName: "Ranjit Dhaliwal",
    sellerPhone: "+91-98123-45678",
    isFeatured: true,
  },
  {
    id: "3",
    name: "John Deere 5050D",
    category: "Compact",
    hp: 50,
    price: 780000,
    year: 2024,
    hours: 0,
    condition: "New",
    tags: ["Hydrostatic", "Backhoe", "AC Cabin"],
    badge: "Featured",
    brand: "John Deere",
    location: "Pune, Maharashtra",
    fuelType: "Diesel",
    images: [],
    description:
      "Premium compact tractor with best-in-class cab comfort. Ideal for orchards, vineyards and mixed farming operations.",
    rating: 4.9,
    reviewCount: 89,
    sellerName: "Suresh Patil",
    sellerPhone: "+91-97654-32109",
    isFeatured: true,
  },
  {
    id: "4",
    name: "Sonalika 750 DI Sikander",
    category: "Row Crop",
    hp: 75,
    price: 920000,
    year: 2022,
    hours: 1200,
    condition: "Used",
    tags: ["Turbo", "Duals", "High Torque"],
    badge: null,
    brand: "Sonalika",
    location: "Hoshiarpur, Punjab",
    fuelType: "Diesel",
    images: [],
    description:
      "Heavy-duty row crop tractor for large farms. Powerful 75HP turbo engine handles the toughest soil conditions.",
    rating: 4.3,
    reviewCount: 45,
    sellerName: "Kulwant Singh",
    sellerPhone: "+91-96543-21098",
    isFeatured: false,
  },
  {
    id: "5",
    name: "New Holland 3630 TX Super",
    category: "Utility",
    hp: 55,
    price: 710000,
    year: 2024,
    hours: 0,
    condition: "New",
    tags: ["Synchro", "Live PTO", "Euro Engine"],
    badge: "New Arrival",
    brand: "New Holland",
    location: "Jaipur, Rajasthan",
    fuelType: "Diesel",
    images: [],
    description:
      "European engineering meets Indian farming needs. Superior fuel efficiency and ergonomic design for all-day comfort.",
    rating: 4.6,
    reviewCount: 38,
    sellerName: "Mohan Lal Sharma",
    sellerPhone: "+91-95432-10987",
    isFeatured: false,
  },
  {
    id: "6",
    name: "TAFE 45 DI Challenger",
    category: "Mini",
    hp: 45,
    price: 540000,
    year: 2023,
    hours: 580,
    condition: "Used",
    tags: ["CVT", "Comfort Cab", "Low Emission"],
    badge: null,
    brand: "TAFE",
    location: "Coimbatore, Tamil Nadu",
    fuelType: "Diesel",
    images: [],
    description:
      "Versatile mini tractor with CVT transmission. Perfect for horticulture, vegetable farming and small landholdings.",
    rating: 4.4,
    reviewCount: 52,
    sellerName: "Arjun Krishnamurthy",
    sellerPhone: "+91-94321-09876",
    isFeatured: false,
  },
  {
    id: "7",
    name: "Eicher 380 Super Plus",
    category: "Mini",
    hp: 38,
    price: 420000,
    year: 2024,
    hours: 0,
    condition: "New",
    tags: ["4WD", "Power Steering", "Dual Clutch"],
    badge: "New Arrival",
    brand: "Eicher",
    location: "Nagpur, Maharashtra",
    fuelType: "Diesel",
    images: [],
    description:
      "Compact and agile with 4WD capability. Excellent for hilly terrain and intercropping operations.",
    rating: 4.2,
    reviewCount: 29,
    sellerName: "Vikas Bhosale",
    sellerPhone: "+91-93210-98765",
    isFeatured: false,
  },
  {
    id: "8",
    name: "Farmtrac 60 Powermaxx",
    category: "Utility",
    hp: 60,
    price: 830000,
    year: 2023,
    hours: 210,
    condition: "Used",
    tags: ["Turbo", "AC Cabin", "12+12 Gears"],
    badge: null,
    brand: "Farmtrac",
    location: "Ambala, Haryana",
    fuelType: "Diesel",
    images: [],
    description:
      "High-spec utility tractor with full AC cabin and turbo engine. Maximum productivity for commercial farming operations.",
    rating: 4.7,
    reviewCount: 61,
    sellerName: "Paramjit Grewal",
    sellerPhone: "+91-92109-87654",
    isFeatured: false,
  },
];

const MOCK_REVIEWS: Review[] = [
  {
    id: "1",
    author: "Harpreet Singh",
    rating: 5,
    comment:
      "KisanBazaar ne meri life badal di! Got my Mahindra at 15% below market price. Delivery was on time and inspection report was genuine.",
    date: "2 days ago",
    avatar: "HS",
  },
  {
    id: "2",
    author: "Ramesh Patel",
    rating: 5,
    comment:
      "Sold my old tractor within 3 days of listing. Got great price and the buyer verification process gave me full confidence.",
    date: "1 week ago",
    avatar: "RP",
  },
  {
    id: "3",
    author: "Sukhjinder Kaur",
    rating: 4,
    comment:
      "Very professional service. The 150-point inspection report for the used tractor was extremely detailed. Highly recommend!",
    date: "2 weeks ago",
    avatar: "SK",
  },
  {
    id: "4",
    author: "Mohammed Aslam",
    rating: 5,
    comment:
      "Best platform for farm equipment in India. The EMI options with low interest rates made it possible for me to upgrade my fleet.",
    date: "3 weeks ago",
    avatar: "MA",
  },
];

const BRANDS = [
  "Mahindra",
  "Swaraj",
  "John Deere",
  "Sonalika",
  "New Holland",
  "TAFE",
  "Eicher",
  "Farmtrac",
];
const CATEGORIES = ["All", "Utility", "Row Crop", "Compact", "Mini"];

/* ─────────────────────────────────────────
   HOOKS
───────────────────────────────────────── */
function useFirestoreTractors() {
  const [tractors, setTractors] = useState<Tractor[]>(MOCK_TRACTORS);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // ── UNCOMMENT TO USE FIRESTORE ──────────────────────────────────────────
    // async function fetchTractors() {
    //   setLoading(true);
    //   try {
    //     const q = query(collection(db, 'tractors'), orderBy('isFeatured', 'desc'));
    //     const snapshot = await getDocs(q);
    //     const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })) as Tractor[];
    //     setTractors(data);
    //   } catch (err) {
    //     console.error('Firestore error:', err);
    //   } finally {
    //     setLoading(false);
    //   }
    // }
    // fetchTractors();
    // ────────────────────────────────────────────────────────────────────────
  }, []);

  return { tractors, loading };
}

/* ─────────────────────────────────────────
   COMPONENTS
───────────────────────────────────────── */

// ── Animated Section Wrapper ──────────────────────────────────────────────────
const FadeInSection = ({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

// ── Star Rating ───────────────────────────────────────────────────────────────
const StarRating = ({
  rating,
  size = 14,
}: {
  rating: number;
  size?: number;
}) => (
  <div className="flex gap-0.5">
    {[1, 2, 3, 4, 5].map((i) => (
      <Star
        key={i}
        size={size}
        className={
          i <= Math.round(rating)
            ? "text-[#1F5C3A] fill-amber-500"
            : "text-stone-300"
        }
      />
    ))}
  </div>
);

// ── Price Slider ──────────────────────────────────────────────────────────────
const PriceRangeSlider = ({
  min,
  max,
  value,
  onChange,
}: {
  min: number;
  max: number;
  value: [number, number];
  onChange: (v: [number, number]) => void;
}) => {
  const pct = (v: number) => ((v - min) / (max - min)) * 100;

  return (
    <div className="px-2">
      <div className="flex justify-between mb-3 text-xs font-bold text-stone-500 uppercase tracking-widest">
        <span>₹{(value[0] / 100000).toFixed(1)}L</span>
        <span>₹{(value[1] / 100000).toFixed(1)}L</span>
      </div>
      <div className="relative h-2 bg-stone-200 rounded-full">
        <div
          className="absolute h-full bg-emerald-600 rounded-full"
          style={{
            left: `${pct(value[0])}%`,
            right: `${100 - pct(value[1])}%`,
          }}
        />
        <input
          type="range"
          min={min}
          max={max}
          step={10000}
          value={value[0]}
          onChange={(e) =>
            onChange([Math.min(+e.target.value, value[1] - 50000), value[1]])
          }
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        />
        <input
          type="range"
          min={min}
          max={max}
          step={10000}
          value={value[1]}
          onChange={(e) =>
            onChange([value[0], Math.max(+e.target.value, value[0] + 50000)])
          }
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        />
        {[value[0], value[1]].map((v, i) => (
          <div
            key={i}
            className="absolute top-1/2 -translate-y-1/2 w-5 h-5 bg-white border-2 border-emerald-600 rounded-full shadow-md -translate-x-1/2 pointer-events-none"
            style={{ left: `${pct(v)}%` }}
          />
        ))}
      </div>
    </div>
  );
};

// ── Tractor Card ──────────────────────────────────────────────────────────────
const TractorCard = ({
  tractor,
  onClick,
  featured = false,
}: {
  tractor: Tractor;
  onClick: () => void;
  featured?: boolean;
}) => {
  const [liked, setLiked] = useState(false);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.35 }}
      className={`group bg-white rounded-3xl overflow-hidden flex flex-col border cursor-pointer
        ${
          featured
            ? "border-emerald-200 shadow-xl shadow-emerald-100/60"
            : "border-stone-100 shadow-md hover:shadow-xl hover:shadow-stone-200/60"
        } transition-all duration-300`}
      onClick={onClick}
    >
      {/* Image area */}
      <div className="relative h-52 bg-gradient-to-br from-stone-100 to-amber-50/30 flex items-center justify-center overflow-hidden">
        {tractor.images?.[0] ? (
          <img
            src={tractor.images[0]}
            alt={tractor.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="text-8xl group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500 select-none">
            🚜
          </div>
        )}

        {/* Badges */}
        <div className="absolute top-4 left-4 flex flex-col gap-1.5">
          <span
            className={`px-2 py-1 w-fit rounded-full text-[10px] font-black uppercase tracking-widest
            ${tractor.condition === "New" ? "bg-emerald-500 text-white text-center" : "bg-[#1F5C3A] text-white"}`}
          >
            {tractor.condition}
          </span>
          {tractor.badge && (
            <span className="px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-widest bg-stone-900 text-white">
              {tractor.badge}
            </span>
          )}
        </div>

        {/* Actions */}
        <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={(e) => {
              e.stopPropagation();
              setLiked(!liked);
            }}
            className={`w-8 h-8 rounded-full flex items-center justify-center shadow-md transition-colors
              ${liked ? "bg-red-500 text-white" : "bg-white text-stone-600"}`}
          >
            <Heart size={14} className={liked ? "fill-white" : ""} />
          </button>
          <button
            onClick={(e) => e.stopPropagation()}
            className="w-8 h-8 rounded-full bg-white text-stone-600 flex items-center justify-center shadow-md hover:bg-stone-100 transition-colors"
          >
            <Share2 size={14} />
          </button>
        </div>

        {/* Location */}
        <div className="absolute bottom-3 left-4 flex items-center gap-1.5 bg-white/90 backdrop-blur-sm px-2.5 py-1 rounded-full">
          <MapPin size={10} className="text-emerald-600" />
          <span className="text-[10px] font-bold text-stone-600">
            {tractor.location}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1">
        <div className="mb-1">
          <p className="text-[10px] font-black text-emerald-600 uppercase tracking-[3px] mb-0.5">
            {tractor.brand} · {tractor.category}
          </p>
          <h3 className="text-lg font-black text-stone-900 leading-tight">
            {tractor.name}
          </h3>
        </div>

        <div className="flex items-center gap-2 mb-4">
          <StarRating rating={tractor.rating} size={12} />
          <span className="text-xs text-stone-500 font-medium">
            ({tractor.reviewCount})
          </span>
        </div>

        {/* Specs grid */}
        <div className="grid grid-cols-3 gap-3 mb-4">
          {[
            { icon: <Gauge size={12} />, label: "HP", val: `${tractor.hp} HP` },
            { icon: <Calendar size={12} />, label: "Year", val: tractor.year },
            {
              icon: <Eye size={12} />,
              label: "Hours",
              val: tractor.hours === 0 ? "0 hrs" : `${tractor.hours}h`,
            },
          ].map((s) => (
            <div
              key={s.label}
              className="bg-stone-50 rounded-xl p-2.5 text-center"
            >
              <div className="flex items-center justify-center gap-1 text-stone-400 mb-1">
                {s.icon}
              </div>
              <p className="text-[9px] text-stone-400 font-bold uppercase tracking-wider">
                {s.label}
              </p>
              <p className="text-sm font-black text-stone-800">{s.val}</p>
            </div>
          ))}
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {tractor.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="px-2 py-0.5 bg-emerald-50 text-emerald-700 text-[10px] font-bold rounded-full border border-emerald-100"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Price + CTA */}
        <div className="mt-auto pt-4 border-t border-stone-100 flex items-center justify-between">
          <div>
            <p className="text-[9px] text-stone-400 font-bold uppercase tracking-widest mb-0.5">
              Price
            </p>
            <p className="text-xl font-black text-stone-900">
              ₹{(tractor.price / 100000).toFixed(2)}L
            </p>
          </div>
          <button className="flex items-center gap-2 bg-emerald-600 text-white px-4 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider hover:bg-emerald-700 transition-colors">
            View <ArrowUpRight size={14} />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

// ── Detail Modal ──────────────────────────────────────────────────────────────
const TractorModal = ({
  tractor,
  onClose,
}: {
  tractor: Tractor;
  onClose: () => void;
}) => {
  const [activeTab, setActiveTab] = useState<"details" | "seller" | "reviews">(
    "details",
  );
  const [liked, setLiked] = useState(false);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex items-end md:items-center justify-center p-0 md:p-6"
      onClick={onClose}
    >
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 100, opacity: 0 }}
        transition={{ type: "spring", damping: 28, stiffness: 300 }}
        className="bg-white w-full max-w-3xl max-h-[92vh] rounded-t-[2.5rem] md:rounded-[2.5rem] overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Image */}
        <div className="relative h-56 bg-gradient-to-br from-stone-100 to-amber-50 flex items-center justify-center flex-shrink-0">
          {tractor.images?.[0] ? (
            <img
              src={tractor.images[0]}
              alt={tractor.name}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="text-9xl select-none">🚜</div>
          )}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg hover:bg-white transition-colors"
          >
            <X size={18} />
          </button>
          <button
            onClick={() => setLiked(!liked)}
            className={`absolute top-4 left-4 w-10 h-10 rounded-full flex items-center justify-center shadow-lg transition-colors
              ${liked ? "bg-red-500 text-white" : "bg-white/90 text-stone-600"}`}
          >
            <Heart size={16} className={liked ? "fill-white" : ""} />
          </button>
          <div className="absolute bottom-4 left-4 flex gap-2">
            <span
              className={`px-3 text-center py-1 rounded-full text-xs font-black uppercase tracking-widest
              ${tractor.condition === "New" ? "bg-emerald-500 text-white" : "bg-[#1F5C3A] text-white"}`}
            >
              {tractor.condition}
            </span>
            {tractor.badge && (
              <span className="px-3 py-1 rounded-full text-xs font-black uppercase tracking-widest bg-stone-900 text-white">
                {tractor.badge}
              </span>
            )}
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto">
          <div className="p-6">
            {/* Title */}
            <div className="flex items-start justify-between mb-2">
              <div>
                <p className="text-xs font-black text-emerald-600 uppercase tracking-[3px] mb-1">
                  {tractor.brand} · {tractor.category}
                </p>
                <h2 className="text-2xl font-black text-stone-900">
                  {tractor.name}
                </h2>
              </div>
              <div className="text-right">
                <p className="text-2xl font-black text-stone-900">
                  ₹{(tractor.price / 100000).toFixed(2)}L
                </p>
                <p className="text-xs text-stone-400 font-medium">
                  EMI from ₹{Math.round((tractor.price * 0.012) / 1000)}K/mo
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 mb-1">
              <StarRating rating={tractor.rating} size={14} />
              <span className="text-sm font-bold text-stone-700">
                {tractor.rating}
              </span>
              <span className="text-sm text-stone-400">
                ({tractor.reviewCount} reviews)
              </span>
            </div>
            <div className="flex items-center gap-1.5 text-stone-500 mb-6">
              <MapPin size={13} className="text-emerald-600" />
              <span className="text-sm font-medium">{tractor.location}</span>
            </div>

            {/* Tabs */}
            <div className="flex gap-1 bg-stone-100 p-1 rounded-2xl mb-6">
              {(["details", "seller", "reviews"] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`flex-1 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all
                    ${activeTab === tab ? "bg-white text-stone-900 shadow-sm" : "text-stone-400 hover:text-stone-600"}`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            <AnimatePresence mode="wait">
              {activeTab === "details" && (
                <motion.div
                  key="details"
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                >
                  <p className="text-stone-600 leading-relaxed mb-6">
                    {tractor.description}
                  </p>
                  <div className="grid grid-cols-2 gap-3 mb-6">
                    {[
                      { label: "Engine Power", val: `${tractor.hp} HP` },
                      { label: "Year", val: tractor.year },
                      {
                        label: "Hours Used",
                        val:
                          tractor.hours === 0
                            ? "Brand New"
                            : `${tractor.hours} hrs`,
                      },
                      { label: "Fuel Type", val: tractor.fuelType },
                    ].map((s) => (
                      <div
                        key={s.label}
                        className="bg-stone-50 rounded-2xl p-4"
                      >
                        <p className="text-[10px] font-bold text-stone-400 uppercase tracking-widest mb-1">
                          {s.label}
                        </p>
                        <p className="text-base font-black text-stone-800">
                          {s.val}
                        </p>
                      </div>
                    ))}
                  </div>
                  <div>
                    <p className="text-xs font-black text-stone-400 uppercase tracking-widest mb-3">
                      Features & Tags
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {tractor.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1.5 bg-emerald-50 text-emerald-700 text-xs font-bold rounded-full border border-emerald-100"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === "seller" && (
                <motion.div
                  key="seller"
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                >
                  <div className="bg-stone-50 rounded-2xl p-5 mb-4">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-14 h-14 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center text-xl font-black">
                        {tractor.sellerName.charAt(0)}
                      </div>
                      <div>
                        <p className="font-black text-stone-900 text-lg">
                          {tractor.sellerName}
                        </p>
                        <p className="text-xs text-stone-500 font-medium">
                          Verified Seller · Member since 2021
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <a
                        href={`tel:${tractor.sellerPhone}`}
                        className="flex-1 flex items-center justify-center gap-2 bg-emerald-600 text-white py-3 rounded-xl font-black text-sm hover:bg-emerald-700 transition-colors"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <Phone size={16} /> Call Now
                      </a>
                      <button className="flex-1 flex items-center justify-center gap-2 border-2 border-emerald-600 text-emerald-700 py-3 rounded-xl font-black text-sm hover:bg-emerald-50 transition-colors">
                        <Mail size={16} /> Message
                      </button>
                    </div>
                  </div>
                  <div className="bg-amber-50 border border-amber-100 rounded-2xl p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <ShieldCheck size={16} className="text-amber-600" />
                      <p className="text-sm font-black text-amber-800">
                        Safety Tips
                      </p>
                    </div>
                    <ul className="text-xs text-amber-700 space-y-1 font-medium">
                      <li>• Always meet in a safe, public location</li>
                      <li>
                        • Never share financial information before inspection
                      </li>
                      <li>
                        • Use KisanBazaar secure payment for full protection
                      </li>
                    </ul>
                  </div>
                </motion.div>
              )}

              {activeTab === "reviews" && (
                <motion.div
                  key="reviews"
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                >
                  <div className="flex items-center gap-4 bg-stone-50 rounded-2xl p-5 mb-4">
                    <div className="text-center">
                      <p className="text-5xl font-black text-stone-900">
                        {tractor.rating}
                      </p>
                      <StarRating rating={tractor.rating} size={16} />
                      <p className="text-xs text-stone-400 mt-1 font-medium">
                        {tractor.reviewCount} reviews
                      </p>
                    </div>
                    <div className="flex-1 space-y-1">
                      {[5, 4, 3, 2, 1].map((star) => (
                        <div key={star} className="flex items-center gap-2">
                          <span className="text-[10px] font-bold text-stone-400 w-3">
                            {star}
                          </span>
                          <div className="flex-1 h-1.5 bg-stone-200 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-[#1F5C3A] rounded-full"
                              style={{
                                width: `${star === 5 ? 60 : star === 4 ? 25 : star === 3 ? 10 : 3}%`,
                              }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-3">
                    {MOCK_REVIEWS.slice(0, 3).map((r) => (
                      <div key={r.id} className="bg-stone-50 rounded-2xl p-4">
                        <div className="flex items-center gap-3 mb-2">
                          <div className="w-8 h-8 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center text-xs font-black">
                            {r.avatar}
                          </div>
                          <div>
                            <p className="text-sm font-bold text-stone-800">
                              {r.author}
                            </p>
                            <p className="text-[10px] text-stone-400">
                              {r.date}
                            </p>
                          </div>
                          <div className="ml-auto">
                            <StarRating rating={r.rating} size={11} />
                          </div>
                        </div>
                        <p className="text-xs text-stone-600 leading-relaxed">
                          {r.comment}
                        </p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Sticky Bottom CTA */}
        <div className="p-4 border-t border-stone-100 bg-white flex gap-3 flex-shrink-0">
          <button className="flex-1 bg-emerald-600 text-white py-4 rounded-2xl font-black uppercase tracking-wider text-sm hover:bg-emerald-700 transition-colors">
            Enquire Now
          </button>
          <button className="px-6 border-2 border-stone-200 text-stone-700 py-4 rounded-2xl font-black uppercase tracking-wider text-sm hover:border-emerald-600 hover:text-emerald-700 transition-colors">
            EMI Options
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
};

// ── Infinite Marquee ──────────────────────────────────────────────────────────
const InfiniteMarquee = () => (
  <div className="py-8 bg-stone-900 border-y border-stone-800 overflow-hidden">
    <motion.div
      initial={{ x: 0 }}
      animate={{ x: "-50%" }}
      transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
      className="flex gap-16 items-center px-8 whitespace-nowrap"
    >
      {[...BRANDS, ...BRANDS].map((brand, i) => (
        <span
          key={i}
          className="text-4xl md:text-5xl font-black text-stone-700 uppercase tracking-tighter hover:text-[#1F5C3A]/40 transition-colors cursor-default"
        >
          {brand}
        </span>
      ))}
    </motion.div>
  </div>
);

/* ─────────────────────────────────────────
   MAIN PAGE
───────────────────────────────────────── */
export default function PremiumMarketplace() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [condition, setCondition] = useState("All");
  const [showFilters, setShowFilters] = useState(false);
  const [priceRange, setPriceRange] = useState<[number, number]>([
    300000, 1000000,
  ]);
  const [sortBy, setSortBy] = useState<
    "default" | "price_asc" | "price_desc" | "rating"
  >("default");
  const [selectedTractor, setSelectedTractor] = useState<Tractor | null>(null);

  const { tractors, loading } = useFirestoreTractors();
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 600], [0, 180]);
  const heroOpacity = useTransform(scrollY, [0, 400], [1, 0]);

  const featuredTractors = useMemo(
    () => tractors.filter((t) => t.isFeatured),
    [tractors],
  );

  const filtered = useMemo(() => {
    let result = tractors.filter(
      (t) =>
        (category === "All" || t.category === category) &&
        (condition === "All" || t.condition === condition) &&
        t.price >= priceRange[0] &&
        t.price <= priceRange[1] &&
        (t.name.toLowerCase().includes(search.toLowerCase()) ||
          t.brand.toLowerCase().includes(search.toLowerCase()) ||
          t.location.toLowerCase().includes(search.toLowerCase())),
    );

    if (sortBy === "price_asc")
      result = [...result].sort((a, b) => a.price - b.price);
    else if (sortBy === "price_desc")
      result = [...result].sort((a, b) => b.price - a.price);
    else if (sortBy === "rating")
      result = [...result].sort((a, b) => b.rating - a.rating);

    return result;
  }, [tractors, category, condition, priceRange, search, sortBy]);

  return (
    <div className="bg-[#faf9f7] text-stone-900 min-h-screen selection:bg-emerald-200">
      {/* ── 1. HERO ───────────────────────────────────────────────────────── */}
      <section className="relative min-h-screen w-full overflow-hidden flex items-center justify-center bg-[#0b0f0e]">
        {/* 🌌 Animated Gradient Background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(16,185,129,0.25),transparent_40%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_70%,rgba(251,191,36,0.2),transparent_40%)]" />
        </div>

        {/* ✨ Floating Glow */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-emerald-500/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-20 right-10 w-72 h-72 bg-[#1F5C3A]/20 rounded-full blur-[120px]" />

        {/* 🧊 Glass Container */}
        <div className="relative z-10 max-w-7xl w-full px-6 grid md:grid-cols-2 gap-10 items-center">
          {/* LEFT CONTENT */}
          <div>
            <span className="inline-block px-4 py-1 text-xs tracking-widest uppercase bg-white/10 border border-white/20 rounded-full text-emerald-300 mb-6">
              Trusted by 2M+ Farmers
            </span>

            <h1 className="text-5xl sm:text-6xl md:text-7xl font-black leading-tight text-white">
              Buy & Sell <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-amber-400">
                Farm Machines
              </span>
            </h1>

            <p className="mt-6 text-stone-300 max-w-lg text-lg">
              Discover verified tractors, harvesters, and tools with real-time
              pricing, doorstep delivery, and easy financing.
            </p>

            {/* Search */}
            <div className="mt-8 flex gap-3">
              <input
                type="text"
                placeholder="Search tractors, brands..."
                className="flex-1 px-5 py-4 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-stone-400 backdrop-blur-md focus:ring-2 focus:ring-emerald-400 outline-none"
              />
              <button className="px-6 py-4 bg-emerald-500 hover:bg-emerald-400 rounded-xl font-bold text-white transition">
                Search
              </button>
            </div>

            {/* Stats */}
            <div className="flex gap-8 mt-10">
              {[
                { v: "5K+", l: "Machines" },
                { v: "2M+", l: "Users" },
                { v: "48hr", l: "Delivery" },
              ].map((s) => (
                <div key={s.l}>
                  <p className="text-xl font-bold text-white">{s.v}</p>
                  <p className="text-xs text-stone-400 uppercase">{s.l}</p>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT VISUAL */}
          <div className="relative flex justify-center">
            {/* Glass Card */}
            <div className="relative w-[520px] h-[420px] bg-white/1 border border-white/10 backdrop-blur-xl rounded-3xl shadow-2xl p-4">
              {/* Image */}
              <img
                src="/Images/hero-green-cab.png"
                className="w-full h-full object-cover rounded-xl"
              />
            </div>

            {/* Floating Badge */}
            <div className="absolute -top-5 -right-5 bg-[#1F5C3A] text-black text-xs px-3 py-1 rounded-full font-bold shadow-lg">
              Verified
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. BRAND MARQUEE ──────────────────────────────────────────────── */}
      <InfiniteMarquee />

      {/* ── 3. TRUST STRIP ────────────────────────────────────────────────── */}
      <div className="bg-white border-b border-stone-100 py-8 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            {
              icon: <ShieldCheck size={22} className="text-emerald-600" />,
              title: "150-pt Inspection",
              desc: "Every machine verified",
            },
            {
              icon: <Truck size={22} className="text-emerald-600" />,
              title: "Free Delivery",
              desc: "Pan India doorstep",
            },
            {
              icon: <BadgePercent size={22} className="text-emerald-600" />,
              title: "EMI @ 8.5%",
              desc: "Instant loan approval",
            },
            {
              icon: <Headset size={22} className="text-emerald-600" />,
              title: "24/7 Support",
              desc: "Dedicated farm experts",
            },
          ].map((item) => (
            <FadeInSection key={item.title} className="flex items-center gap-4">
              <div className="w-11 h-11 bg-emerald-50 rounded-xl flex items-center justify-center flex-shrink-0">
                {item.icon}
              </div>
              <div>
                <p className="text-sm font-black text-stone-900">
                  {item.title}
                </p>
                <p className="text-xs text-stone-500">{item.desc}</p>
              </div>
            </FadeInSection>
          ))}
        </div>
      </div>

      {/* ── 4. FEATURED / TRENDING ────────────────────────────────────────── */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <FadeInSection className="flex items-end justify-between mb-12">
            <div>
              <p className="text-xs font-black text-emerald-600 uppercase tracking-[4px] mb-3 flex items-center gap-2">
                <Flame size={14} className="text-orange-500" /> Trending Now
              </p>
              <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter">
                Featured <span className="text-stone-300">Machines</span>
              </h2>
            </div>
            <a
              href="#browse"
              className="hidden md:flex items-center gap-2 text-sm font-black text-emerald-600 uppercase tracking-widest hover:gap-4 transition-all"
            >
              View All <ArrowRight size={16} />
            </a>
          </FadeInSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredTractors.map((tractor, i) => (
              <FadeInSection key={tractor.id} delay={i * 0.1}>
                <TractorCard
                  tractor={tractor}
                  onClick={() => setSelectedTractor(tractor)}
                  featured
                />
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── 5. BROWSE + FILTERS ───────────────────────────────────────────── */}
      <section id="browse" className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <FadeInSection className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs font-black text-emerald-600 uppercase tracking-[4px] mb-3">
                All Listings
              </p>
              <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter">
                Browse <span className="text-stone-300">Inventory</span>
              </h2>
            </div>
            <div className="flex items-center gap-2 text-stone-500 font-bold uppercase text-xs">
              <Flame className="text-orange-500" size={14} />
              {filtered.length} Machines Found
            </div>
          </FadeInSection>

          {/* Sticky Toolbar */}
          <div className="sticky top-18 z-40 mb-6">
            <div className="flex flex-col md:flex-row gap-3 p-2 bg-white/90 backdrop-blur-xl rounded-2xl border border-stone-200 shadow-lg">
              <div className="relative flex-1">
                <Search
                  className="absolute left-5 top-1/2 -translate-y-1/2 text-stone-400"
                  size={18}
                />
                <input
                  type="text"
                  placeholder="Brand, model, location..."
                  className="w-full bg-stone-50 border border-stone-100 rounded-xl py-3.5 pl-12 pr-5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-400 font-medium"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                className="bg-stone-50 border border-stone-100 rounded-xl px-5 py-3.5 text-sm font-bold text-stone-700 focus:outline-none focus:ring-2 focus:ring-emerald-400"
              >
                <option value="default">Sort: Relevance</option>
                <option value="price_asc">Price: Low → High</option>
                <option value="price_desc">Price: High → Low</option>
                <option value="rating">Top Rated</option>
              </select>

              <button
                onClick={() => setShowFilters(!showFilters)}
                className={`flex items-center gap-2 px-6 rounded-xl font-black uppercase text-xs tracking-widest transition-all
                  ${showFilters ? "bg-emerald-600 text-white" : "bg-stone-100 text-stone-700 hover:bg-stone-200"}`}
              >
                <SlidersHorizontal size={16} /> Filters
              </button>
            </div>
          </div>

          {/* Expandable Filters */}
          <AnimatePresence>
            {showFilters && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden mb-8"
              >
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 p-8 bg-stone-50 rounded-2xl border border-stone-100">
                  {/* Category */}
                  <div>
                    <p className="text-[10px] font-black text-stone-400 uppercase tracking-widest mb-4">
                      Category
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {CATEGORIES.map((c) => (
                        <button
                          key={c}
                          onClick={() => setCategory(c)}
                          className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all
                            ${category === c ? "bg-emerald-600 text-white" : "bg-white text-stone-500 border border-stone-200 hover:border-emerald-300"}`}
                        >
                          {c}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Condition */}
                  <div>
                    <p className="text-[10px] font-black text-stone-400 uppercase tracking-widest mb-4">
                      Condition
                    </p>
                    <div className="flex gap-2">
                      {["All", "New", "Used"].map((c) => (
                        <button
                          key={c}
                          onClick={() => setCondition(c)}
                          className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all
                            ${condition === c ? "bg-emerald-600 text-white" : "bg-white text-stone-500 border border-stone-200 hover:border-emerald-300"}`}
                        >
                          {c}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Price Range */}
                  <div>
                    <p className="text-[10px] font-black text-stone-400 uppercase tracking-widest mb-4">
                      Price Range
                    </p>
                    <PriceRangeSlider
                      min={300000}
                      max={1000000}
                      value={priceRange}
                      onChange={setPriceRange}
                    />
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Grid */}
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div
                  key={i}
                  className="bg-stone-100 rounded-3xl h-96 animate-pulse"
                />
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-24">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-2xl font-black text-stone-800 mb-2">
                No results found
              </h3>
              <p className="text-stone-500">
                Try adjusting your filters or search terms
              </p>
            </div>
          ) : (
            <motion.div
              layout
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              <AnimatePresence mode="popLayout">
                {filtered.map((tractor) => (
                  <TractorCard
                    key={tractor.id}
                    tractor={tractor}
                    onClick={() => setSelectedTractor(tractor)}
                  />
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      </section>

      {/* ── 6. WHY KISANBAZAAR ────────────────────────────────────────────── */}
      <section className="py-24 px-6 bg-stone-950">
        <div className="max-w-7xl mx-auto">
          <FadeInSection className="text-center mb-16">
            <p className="text-xs font-black text-emerald-500 uppercase tracking-[4px] mb-4">
              Why Choose Us
            </p>
            <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter text-white">
              Built for <span className="text-[#56B87F]">Farmers.</span>
            </h2>
          </FadeInSection>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <FadeInSection
              delay={0}
              className="md:col-span-2 p-10 bg-emerald-600 rounded-3xl text-white"
            >
              <ShieldCheck size={44} className="mb-6 opacity-80" />
              <h3 className="text-3xl font-black uppercase tracking-tighter mb-4">
                150-Point
                <br />
                Inspection
              </h3>
              <p className="text-emerald-100 leading-relaxed">
                Every machine is thoroughly checked by our certified engineers.
                You get a full report before you buy.
              </p>
            </FadeInSection>
            <FadeInSection
              delay={0.1}
              className="p-8 bg-stone-900 rounded-3xl text-stone-300 flex flex-col justify-between"
            >
              <Truck size={36} className="text-stone-600 mb-4" />
              <div>
                <h4 className="text-xl font-black text-white uppercase mb-1">
                  Pan India
                </h4>
                <p className="text-xs text-stone-500 font-bold uppercase tracking-widest">
                  Doorstep Delivery
                </p>
              </div>
            </FadeInSection>
            <FadeInSection
              delay={0.2}
              className="p-8 bg-[#1F5C3A] rounded-3xl text-amber-900 flex flex-col justify-between"
            >
              <BadgePercent size={36} />
              <div>
                <h4 className="text-xl font-black uppercase mb-1">EMI 8.5%</h4>
                <p className="text-xs font-black uppercase tracking-widest">
                  Instant Approval
                </p>
              </div>
            </FadeInSection>
            <FadeInSection
              delay={0.3}
              className="p-8 bg-stone-900 rounded-3xl text-stone-300 flex flex-col justify-between"
            >
              <Wrench size={36} className="text-stone-600 mb-4" />
              <div>
                <h4 className="text-xl font-black text-white uppercase mb-1">
                  AMC Plans
                </h4>
                <p className="text-xs text-stone-500 font-bold uppercase tracking-widest">
                  Service & Repair
                </p>
              </div>
            </FadeInSection>
            <FadeInSection
              delay={0.4}
              className="md:col-span-2 p-10 bg-stone-900 rounded-3xl text-stone-300"
            >
              <Headset size={44} className="text-stone-600 mb-6" />
              <h3 className="text-3xl font-black uppercase tracking-tighter text-white mb-4">
                Expert Support
                <br />
                24/7
              </h3>
              <p className="leading-relaxed">
                Our team of agricultural machinery experts is always available
                to help you find the perfect machine for your farm.
              </p>
            </FadeInSection>
          </div>
        </div>
      </section>

      {/* ── 7. REVIEWS ────────────────────────────────────────────────────── */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <FadeInSection className="flex flex-col md:flex-row md:items-end justify-between mb-16">
            <div>
              <p className="text-xs font-black text-emerald-600 uppercase tracking-[4px] mb-3">
                Testimonials
              </p>
              <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter">
                Farmers <span className="text-stone-300">Love Us.</span>
              </h2>
            </div>
            <div className="flex items-center gap-3 mt-4 md:mt-0">
              <div>
                <p className="text-4xl font-black text-stone-900">4.8</p>
                <StarRating rating={4.8} size={16} />
                <p className="text-xs text-stone-400 mt-1 font-medium">
                  2,400+ reviews
                </p>
              </div>
            </div>
          </FadeInSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {MOCK_REVIEWS.map((review, i) => (
              <FadeInSection
                key={review.id}
                delay={i * 0.1}
                className="bg-stone-50 rounded-3xl p-6 flex flex-col gap-4 border border-stone-100"
              >
                <StarRating rating={review.rating} size={14} />
                <p className="text-sm text-stone-700 leading-relaxed flex-1 font-medium">
                  &quot;{review.comment}&quot;
                </p>
                <div className="flex items-center gap-3 pt-2 border-t border-stone-100">
                  <div className="w-9 h-9 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center text-xs font-black">
                    {review.avatar}
                  </div>
                  <div>
                    <p className="text-sm font-black text-stone-900">
                      {review.author}
                    </p>
                    <p className="text-[10px] text-stone-400">{review.date}</p>
                  </div>
                </div>
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── 8. CTA ────────────────────────────────────────────────────────── */}
      <section className="py-6 px-6 bg-stone-50">
        <FadeInSection>
          <div className="max-w-7xl mx-auto rounded-[3rem] bg-gradient-to-br from-emerald-800 via-emerald-700 to-emerald-900 p-14 md:p-24 relative overflow-hidden">
            <div
              className="absolute inset-0 opacity-10"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 80% 50%, #fbbf24 0%, transparent 60%)",
              }}
            />
            <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
              <div>
                <p className="text-emerald-300 text-xs font-black uppercase tracking-[4px] mb-4">
                  Sell Equipment
                </p>
                <h2 className="text-4xl md:text-7xl font-black text-white uppercase tracking-tighter leading-[0.85] mb-4">
                  Ready to
                  <br />
                  Liquidate?
                </h2>
                <p className="text-emerald-200 font-medium max-w-md">
                  List for free. Reach 2M+ farmers monthly. Get the best price
                  with our verified buyer network.
                </p>
              </div>
              <div className="flex flex-col gap-3 flex-shrink-0">
                <button className="px-10 py-5 bg-[#1F5C3A] text-white rounded-2xl font-black uppercase tracking-widest hover:bg-[#1F5C3A] transition-colors flex items-center gap-2 justify-center">
                  Post My Ad Free <ArrowRight size={18} />
                </button>
                <p className="text-center text-xs text-emerald-300 font-medium">
                  No commission. No hidden fees.
                </p>
              </div>
            </div>
            <div className="absolute -right-10 -bottom-10 text-[18rem] opacity-5 rotate-12 select-none pointer-events-none">
              🚜
            </div>
          </div>
        </FadeInSection>
      </section>

      {/* ── 9. FOOTER ─────────────────────────────────────────────────────── */}

      {/* ── TRACTOR DETAIL MODAL ──────────────────────────────────────────── */}
      <AnimatePresence>
        {selectedTractor && (
          <TractorModal
            tractor={selectedTractor}
            onClose={() => setSelectedTractor(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
