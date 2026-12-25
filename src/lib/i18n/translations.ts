export type Locale = 'en' | 'hi' | 'pa' | 'mr';

export interface LanguageOption {
  code: Locale;
  label: string;
  nativeLabel: string;
  short: string;
}

export const LANGUAGES: LanguageOption[] = [
  { code: 'en', label: 'English', nativeLabel: 'English', short: 'EN' },
  { code: 'hi', label: 'Hindi', nativeLabel: 'हिन्दी', short: 'हिं' },
  { code: 'pa', label: 'Punjabi', nativeLabel: 'ਪੰਜਾਬੀ', short: 'ਪੰ' },
  { code: 'mr', label: 'Marathi', nativeLabel: 'मराठी', short: 'म' },
];

export interface TranslationDict {
  nav: {
    home: string;
    marketplace: string;
    services: string;
    compare: string;
    about: string;
    cart: string;
    signIn: string;
    sellMachine: string;
    searchPlaceholder: string;
    searchBtn: string;
    language: string;
    buyTitle: string;
    buyDesc: string;
    sellTitle: string;
    sellDesc: string;
    categoriesTitle: string;
    categoriesDesc: string;
    compareTitle: string;
    compareDesc: string;
    rentalTitle: string;
    rentalDesc: string;
    repairTitle: string;
    repairDesc: string;
    helpTitle: string;
    helpDesc: string;
  };
  hero: {
    topBadge: string;
    eyebrow: string;
    line1: string;
    line2: string;
    line3: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    stat1Val: string;
    stat1Label: string;
    stat2Val: string;
    stat2Label: string;
    stat3Val: string;
    stat3Label: string;
    spotlight: string;
    inspected: string;
    inspect: string;
  };
  search: {
    typeLabel: string;
    allEquipment: string;
    tractors: string;
    harvesters: string;
    implements: string;
    modelLabel: string;
    modelPlaceholder: string;
    locationLabel: string;
    locationPlaceholder: string;
    searchBtn: string;
    trending: string;
  };
  sections: {
    categoriesIndex: string;
    categoriesEyebrow: string;
    categoriesTitle: string;
    categoriesAccent: string;
    categoriesSubtitle: string;
    allCategories: string;
    featuredEyebrow: string;
    featuredTitle: string;
    featuredAccent: string;
    featuredSubtitle: string;
    showing: string;
    of: string;
    units: string;
    exploreAll: string;
    emptyProductsTitle: string;
    emptyProductsDesc: string;
    partsEyebrow: string;
    partsTitle: string;
    partsAccent: string;
    partsSubtitle: string;
    shopAllParts: string;
    emptyPartsTitle: string;
    emptyPartsDesc: string;
    whyEyebrow: string;
    whyTitle: string;
    whyAccent: string;
    whySubtitle: string;
    why1Title: string;
    why1Desc: string;
    why2Title: string;
    why2Desc: string;
    why3Title: string;
    why3Desc: string;
    howEyebrow: string;
    howTitle: string;
    howAccent: string;
    howSubtitle: string;
    step1Title: string;
    step1Desc: string;
    step2Title: string;
    step2Desc: string;
    step3Title: string;
    step3Desc: string;
    step4Title: string;
    step4Desc: string;
    sampleNotice: string;
    noLiveCharges: string;
  };
  cta: {
    eyebrow: string;
    title: string;
    accent: string;
    hindiLine: string;
    sellBtn: string;
    browseBtn: string;
    trust1: string;
    trust2: string;
    trust3: string;
  };
  footer: {
    dispatchEyebrow: string;
    dispatchTitle: string;
    dispatchPlaceholder: string;
    subscribe: string;
    subscribedMsg: string;
    description: string;
    motto: string;
    marketplace: string;
    servicesSupport: string;
    contactDesk: string;
    rights: string;
    mobileHome: string;
    mobileBrowse: string;
    mobileSell: string;
    mobileSaved: string;
    mobileAccount: string;
  };
}

export const translations: Record<Locale, TranslationDict> = {
  en: {
    nav: {
      home: 'Home',
      marketplace: 'Marketplace',
      services: 'Services',
      compare: 'Compare',
      about: 'About',
      cart: 'Cart',
      signIn: 'Sign In',
      sellMachine: 'Sell Machine',
      searchPlaceholder: 'Search Mahindra 575, John Deere, rotavator, spare parts...',
      searchBtn: 'Search',
      language: 'Language',
      buyTitle: 'Buy Machinery',
      buyDesc: 'Sample tractors, harvesters & spare parts',
      sellTitle: 'Sell Equipment',
      sellDesc: 'List directly with zero commission fees',
      categoriesTitle: 'Categories',
      categoriesDesc: 'Explore equipment by farming category',
      compareTitle: 'Compare Tractors',
      compareDesc: 'Side-by-side HP, year & price specs',
      rentalTitle: 'Equipment Rental',
      rentalDesc: 'Hourly & daily fleet rentals near you',
      repairTitle: 'Repair & Service',
      repairDesc: 'Book mechanics & workshop care',
      helpTitle: 'Help Center',
      helpDesc: 'Guides, FAQs & contact desk',
    },
    hero: {
      topBadge: 'Sample Catalog · Tractors, Parts & Farm Accessories',
      eyebrow: 'India’s Direct Tractor & Spare Parts Exchange',
      line1: 'Machinery',
      line2: 'Built For',
      line3: 'Real Fields.',
      subtitle:
        'Browse new and used tractors, request quotes or test drives, and shop compatible spare parts and accessories in ₹.',
      primaryCta: 'Shop Tractors & Parts',
      secondaryCta: 'Browse Spare Parts',
      stat1Val: '₹ INR',
      stat1Label: 'Sample Prices',
      stat2Val: 'Test Mode',
      stat2Label: 'Parts Checkout',
      stat3Val: 'Quote + Trial',
      stat3Label: 'For Tractors',
      spotlight: 'Showroom Spotlight',
      inspected: 'Sample',
      inspect: 'View',
    },
    search: {
      typeLabel: '01 · Equipment Type',
      allEquipment: 'All Equipment',
      tractors: 'Tractors',
      harvesters: 'Harvesters',
      implements: 'Implements',
      modelLabel: '02 · Model, Brand or Part',
      modelPlaceholder: 'Ex: Arjun Novo 605, filter, clutch...',
      locationLabel: '03 · District / State',
      locationPlaceholder: 'Ludhiana, Karnal, Nashik...',
      searchBtn: 'Search',
      trending: 'Popular:',
    },
    sections: {
      categoriesIndex: '02',
      categoriesEyebrow: 'Equipment Taxonomy',
      categoriesTitle: 'Browse By',
      categoriesAccent: 'Category.',
      categoriesSubtitle:
        'From heavy utility tractors to precision implements, spare parts, and irrigation systems.',
      allCategories: 'All 12 Categories',
      featuredEyebrow: 'Sample Inventory',
      featuredTitle: 'Featured',
      featuredAccent: 'Equipment.',
      featuredSubtitle:
        'Explore sample tractors and farm machinery. Request a quote, book a test drive, or chat privately inside KisanBazaar.',
      showing: 'Showing',
      of: 'of',
      units: 'units',
      exploreAll: 'Explore Full Shop',
      emptyProductsTitle: 'No Products Published Yet',
      emptyProductsDesc: 'Add tractors or equipment in your Admin Dashboard to show them here.',
      partsEyebrow: 'Sample Parts & Accessories',
      partsTitle: 'Popular Spare',
      partsAccent: 'Parts.',
      partsSubtitle:
        'Add filters, clutch assemblies, hydraulic pumps, lights, and tyres straight to your cart. Checkout runs in test mode.',
      shopAllParts: 'Shop All Parts',
      emptyPartsTitle: 'No Spare Parts Published Yet',
      emptyPartsDesc: 'Add spare parts or accessories from your Admin Dashboard to display them here.',
      whyEyebrow: 'Built For Practical Buyers',
      whyTitle: 'Why Choose',
      whyAccent: 'KisanBazaar.',
      whySubtitle:
        'Clear information, mobile-friendly ordering for spare parts, and direct dealer contact for tractors.',
      why1Title: 'Clear Tractor Specs',
      why1Desc:
        'Every tractor page lists model year, hours, condition, and buttons to request a quote, book a test drive, or chat privately in-site.',
      why2Title: 'Compatible Spare Parts',
      why2Desc:
        'Check exact part numbers, stock counts, and compatible tractor models before adding items to your cart.',
      why3Title: 'Simple Buying Flow',
      why3Desc:
        'Prices shown in ₹ with straightforward mobile buttons. Parts checkout runs in test mode so you can test safely.',
      howEyebrow: 'Simple Process',
      howTitle: 'How It',
      howAccent: 'Works.',
      howSubtitle: 'Four straightforward steps to buy tractors, order spare parts, or book repairs.',
      step1Title: 'Search & Shortlist',
      step1Desc: 'Filter by horsepower, model year, brand, or spare part compatibility.',
      step2Title: 'Quote or Add to Cart',
      step2Desc: 'Request a quote or test drive for tractors, or add spare parts straight to your cart.',
      step3Title: 'Inspect & Verify',
      step3Desc: 'Check RC, insurance, and service records during physical inspection.',
      step4Title: 'Confirm & Go',
      step4Desc: 'Complete parts orders in test mode or finalize tractor delivery with the seller.',
      sampleNotice: 'Sample Catalog Notice: Listings, prices (₹), and stock counts shown here are sample products for demonstration.',
      noLiveCharges: 'No Live Charges · Test Mode',
    },
    cta: {
      eyebrow: 'Zero Listing Fees · Direct Enquiries',
      title: 'Ready To Upgrade',
      accent: 'Your Fleet?',
      hindiLine: 'List your tractor or browse verified spare parts directly.',
      sellBtn: 'Sell Your Equipment',
      browseBtn: 'Browse Shop',
      trust1: 'Simple listing form',
      trust2: 'Direct buyer enquiries',
      trust3: 'Repair & rental support',
    },
    footer: {
      dispatchEyebrow: 'Weekly Market Dispatch',
      dispatchTitle: 'Price updates, new arrivals & service reminders.',
      dispatchPlaceholder: 'Enter phone or email',
      subscribe: 'Subscribe',
      subscribedMsg: 'Subscribed to KisanBazaar updates.',
      description:
        'A straightforward marketplace for buying, comparing, renting, and servicing tractors, spare parts, and farm accessories.',
      motto: 'Jai Jawan, Jai Kisan',
      marketplace: 'Marketplace',
      servicesSupport: 'Services & Support',
      contactDesk: 'Contact Desk',
      rights: 'KisanBazaar. All rights reserved.',
      mobileHome: 'Home',
      mobileBrowse: 'Shop',
      mobileSell: 'Sell',
      mobileSaved: 'Saved',
      mobileAccount: 'Account',
    },
  },

  hi: {
    nav: {
      home: 'होम',
      marketplace: 'बाज़ार',
      services: 'सेवाएँ',
      compare: 'तुलना',
      about: 'हमारे बारे में',
      cart: 'कार्ट',
      signIn: 'लॉगिन',
      sellMachine: 'मशीन बेचें',
      searchPlaceholder: 'महिंद्रा 575, जॉन डियर, रोटावेटर, स्पेयर पार्ट्स खोजें...',
      searchBtn: 'खोजें',
      language: 'भाषा',
      buyTitle: 'मशीनरी खरीदें',
      buyDesc: 'सैंपल ट्रैक्टर, हार्वेस्टर और स्पेयर पार्ट्स',
      sellTitle: 'उपकरण बेचें',
      sellDesc: 'बिना किसी कमीशन शुल्क के सीधे लिस्ट करें',
      categoriesTitle: 'श्रेणियाँ',
      categoriesDesc: 'खेती की ज़रूरत के अनुसार उपकरण देखें',
      compareTitle: 'ट्रैक्टर तुलना',
      compareDesc: 'HP, वर्ष और कीमत की साथ-साथ तुलना करें',
      rentalTitle: 'उपकरण किराया',
      rentalDesc: 'घंटे या दिन के हिसाब से किराये पर लें',
      repairTitle: 'मरम्मत और सर्विस',
      repairDesc: 'मैकेनिक और वर्कशॉप सर्विस बुक करें',
      helpTitle: 'सहायता केंद्र',
      helpDesc: 'गाइड, सवाल-जवाब और संपर्क जानकारी',
    },
    hero: {
      topBadge: 'सैंपल कैटलॉग · ट्रैक्टर, पार्ट्स और कृषि सामान',
      eyebrow: 'भारत का सीधा ट्रैक्टर और स्पेयर पार्ट्स बाज़ार',
      line1: 'असली खेतों',
      line2: 'के लिए बनी',
      line3: 'मज़बूत मशीनें।',
      subtitle:
        'नए और पुराने ट्रैक्टर देखें, कोटेशन या टेस्ट ड्राइव बुक करें, और सही स्पेयर पार्ट्स ₹ में खरीदें।',
      primaryCta: 'ट्रैक्टर और पार्ट्स देखें',
      secondaryCta: 'स्पेयर पार्ट्स खरीदें',
      stat1Val: '₹ INR',
      stat1Label: 'सैंपल कीमतें',
      stat2Val: 'टेस्ट मोड',
      stat2Label: 'पार्ट्स चेकआउट',
      stat3Val: 'कोट + ट्रायल',
      stat3Label: 'ट्रैक्टर के लिए',
      spotlight: 'शोरूम स्पॉटलाइट',
      inspected: 'सैंपल',
      inspect: 'देखें',
    },
    search: {
      typeLabel: '01 · उपकरण प्रकार',
      allEquipment: 'सभी उपकरण',
      tractors: 'ट्रैक्टर',
      harvesters: 'हार्वेस्टर',
      implements: 'कृषि उपकरण',
      modelLabel: '02 · मॉडल, ब्रांड या पार्ट',
      modelPlaceholder: 'जैसे: अर्जुन नोवो 605, फ़िल्टर, क्लच...',
      locationLabel: '03 · ज़िला / राज्य',
      locationPlaceholder: 'लुधियाना, करनाल, नासिक...',
      searchBtn: 'खोजें',
      trending: 'लोकप्रिय:',
    },
    sections: {
      categoriesIndex: '02',
      categoriesEyebrow: 'उपकरण श्रेणियाँ',
      categoriesTitle: 'श्रेणी के अनुसार',
      categoriesAccent: 'देखें।',
      categoriesSubtitle: 'ट्रैक्टर, हार्वेस्टर, रोटावेटर, स्पेयर पार्ट्स और सिंचाई उपकरण एक जगह।',
      allCategories: 'सभी 12 श्रेणियाँ',
      featuredEyebrow: 'सैंपल लिस्टिंग',
      featuredTitle: 'प्रमुख',
      featuredAccent: 'उपकरण।',
      featuredSubtitle: 'सैंपल ट्रैक्टर देखें। कोटेशन मांगें, टेस्ट ड्राइव बुक करें या वेबसाइट चैट पर सीधे बात करें।',
      showing: 'दिखा रहे हैं',
      of: 'में से',
      units: 'आइटम',
      exploreAll: 'पूरा बाज़ार देखें',
      emptyProductsTitle: 'अभी कोई उत्पाद प्रकाशित नहीं है',
      emptyProductsDesc: 'यहाँ दिखाने के लिए एडमिन डैशबोर्ड से ट्रैक्टर या उपकरण जोड़ें।',
      partsEyebrow: 'सैंपल पार्ट्स और एक्सेसरीज़',
      partsTitle: 'लोकप्रिय स्पेयर',
      partsAccent: 'पार्ट्स।',
      partsSubtitle: 'फ़िल्टर, क्लच प्लेट, हाइड्रोलिक पंप, लाइट और टायर सीधे कार्ट में जोड़ें। चेकआउट टेस्ट मोड में है।',
      shopAllParts: 'सभी पार्ट्स देखें',
      emptyPartsTitle: 'अभी कोई स्पेयर पार्ट उपलब्ध नहीं है',
      emptyPartsDesc: 'यहाँ दिखाने के लिए एडमिन डैशबोर्ड से स्पेयर पार्ट्स जोड़ें।',
      whyEyebrow: 'किसानों के लिए आसान मंच',
      whyTitle: 'किसानबाज़ार',
      whyAccent: 'क्यों चुनें।',
      whySubtitle: 'स्पष्ट जानकारी, मोबाइल पर आसान ऑर्डरिंग और ट्रैक्टर के लिए सीधा संपर्क।',
      why1Title: 'स्पष्ट ट्रैक्टर जानकारी',
      why1Desc: 'हर ट्रैक्टर पेज पर मॉडल वर्ष, घंटे, स्थिति और कोटेशन/टेस्ट ड्राइव/व्हाट्सऐप बटन मिलते हैं।',
      why2Title: 'सही फिटिंग पार्ट्स',
      why2Desc: 'कार्ट में जोड़ने से पहले पार्ट नंबर, स्टॉक और उपयुक्त ट्रैक्टर मॉडल जाँचें।',
      why3Title: 'आसान खरीद प्रक्रिया',
      why3Desc: 'सभी कीमतें ₹ में और बड़े मोबाइल बटन। पार्ट्स चेकआउट सुरक्षित टेस्ट मोड में चलता है।',
      howEyebrow: 'सरल प्रक्रिया',
      howTitle: 'यह कैसे',
      howAccent: 'काम करता है।',
      howSubtitle: 'ट्रैक्टर खरीदने, पार्ट्स मंगाने या रिपेयर बुक करने के चार आसान चरण।',
      step1Title: 'खोजें और चुनें',
      step1Desc: 'हॉर्सपावर, मॉडल वर्ष, ब्रांड या पार्ट फिटिंग से फ़िल्टर करें।',
      step2Title: 'कोटेशन या कार्ट',
      step2Desc: 'ट्रैक्टर के लिए कोटेशन/टेस्ट ड्राइव लें या पार्ट्स सीधे कार्ट में डालें।',
      step3Title: 'जाँच और निरीक्षण',
      step3Desc: 'ट्रैक्टर खरीदते समय RC, बीमा और सर्विस रिकॉर्ड जरूर जाँचें।',
      step4Title: 'सौदा पूरा करें',
      step4Desc: 'पार्ट्स का टेस्ट ऑर्डर पूरा करें या विक्रेता के साथ ट्रैक्टर डिलीवरी तय करें।',
      sampleNotice: 'सैंपल सूचना: यहाँ दिखाई गई लिस्टिंग, कीमतें (₹) और स्टॉक केवल डेमो के लिए सैंपल उत्पाद हैं।',
      noLiveCharges: 'कोई असली शुल्क नहीं · टेस्ट मोड',
    },
    cta: {
      eyebrow: 'मुफ़्त लिस्टिंग · सीधा संपर्क',
      title: 'अपनी खेती के लिए',
      accent: 'नई मशीन तैयार?',
      hindiLine: 'आज ही अपना ट्रैक्टर लिस्ट करें या सही स्पेयर पार्ट्स चुनें।',
      sellBtn: 'अपना उपकरण बेचें',
      browseBtn: 'शॉप देखें',
      trust1: 'आसान लिस्टिंग फ़ॉर्म',
      trust2: 'सीधी ग्राहक पूछताछ',
      trust3: 'रिपेयर और किराया सेवा',
    },
    footer: {
      dispatchEyebrow: 'साप्ताहिक बाज़ार अपडेट',
      dispatchTitle: 'कीमतों की जानकारी, नई मशीनें और सर्विस अलर्ट।',
      dispatchPlaceholder: 'मोबाइल या ईमेल लिखें',
      subscribe: 'जुड़ें',
      subscribedMsg: 'आप किसानबाज़ार अपडेट से जुड़ गए हैं।',
      description: 'ट्रैक्टर, स्पेयर पार्ट्स, किराये और रिपेयर सर्विस के लिए एक सरल और भरोसेमंद मंच।',
      motto: 'जय जवान, जय किसान',
      marketplace: 'बाज़ार',
      servicesSupport: 'सेवाएँ और सहायता',
      contactDesk: 'संपर्क डेस्क',
      rights: 'किसानबाज़ार। सर्वाधिकार सुरक्षित।',
      mobileHome: 'होम',
      mobileBrowse: 'खोजें',
      mobileSell: 'बेचें',
      mobileSaved: 'सेव',
      mobileAccount: 'खाता',
    },
  },

  pa: {
    nav: {
      home: 'ਹੋਮ',
      marketplace: 'ਬਾਜ਼ਾਰ',
      services: 'ਸੇਵਾਵਾਂ',
      compare: 'ਤੁਲਨਾ',
      about: 'ਸਾਡੇ ਬਾਰੇ',
      cart: 'ਕਾਰਟ',
      signIn: 'ਲੌਗਇਨ',
      sellMachine: 'ਮਸ਼ੀਨ ਵੇਚੋ',
      searchPlaceholder: 'ਮਹਿੰਦਰਾ 575, ਜੌਨ ਡੀਅਰ, ਰੋਟਾਵੇਟਰ, ਸਪੇਅਰ ਪਾਰਟਸ ਖੋਜੋ...',
      searchBtn: 'ਖੋਜੋ',
      language: 'ਭਾਸ਼ਾ',
      buyTitle: 'ਮਸ਼ੀਨਰੀ ਖਰੀਦੋ',
      buyDesc: 'ਸੈਂਪਲ ਟਰੈਕਟਰ, ਹਾਰਵੈਸਟਰ ਅਤੇ ਸਪੇਅਰ ਪਾਰਟਸ',
      sellTitle: 'ਸੰਦ ਵੇਚੋ',
      sellDesc: 'ਬਿਨਾਂ ਕਿਸੇ ਕਮੀਸ਼ਨ ਦੇ ਸਿੱਧਾ ਲਿਸਟ ਕਰੋ',
      categoriesTitle: 'ਸ਼੍ਰੇਣੀਆਂ',
      categoriesDesc: 'ਖੇਤੀ ਲੋੜ ਅਨੁਸਾਰ ਮਸ਼ੀਨਰੀ ਵੇਖੋ',
      compareTitle: 'ਟਰੈਕਟਰ ਤੁਲਨਾ',
      compareDesc: 'HP, ਸਾਲ ਅਤੇ ਕੀਮਤ ਦੀ ਨਾਲ-ਨਾਲ ਤੁਲਨਾ',
      rentalTitle: 'ਕਿਰਾਇਆ ਸੇਵਾ',
      rentalDesc: 'ਘੰਟੇ ਜਾਂ ਦਿਨ ਦੇ ਹਿਸਾਬ ਨਾਲ ਕਿਰਾਏ ਤੇ ਲਓ',
      repairTitle: 'ਮੁਰੰਮਤ ਤੇ ਸਰਵਿਸ',
      repairDesc: 'ਮਕੈਨਿਕ ਅਤੇ ਵਰਕਸ਼ਾਪ ਸਰਵਿਸ ਬੁੱਕ ਕਰੋ',
      helpTitle: 'ਮਦਦ ਕੇਂਦਰ',
      helpDesc: 'ਸਵਾਲ-ਜਵਾਬ ਅਤੇ ਸੰਪਰਕ ਡੈਸਕ',
    },
    hero: {
      topBadge: 'ਸੈਂਪਲ ਕੈਟਾਲਾਗ · ਟਰੈਕਟਰ, ਪਾਰਟਸ ਅਤੇ ਖੇਤੀ ਸਮਾਨ',
      eyebrow: 'ਭਾਰਤ ਦਾ ਸਿੱਧਾ ਟਰੈਕਟਰ ਅਤੇ ਸਪੇਅਰ ਪਾਰਟਸ ਬਾਜ਼ਾਰ',
      line1: 'ਅਸਲੀ ਖੇਤਾਂ',
      line2: 'ਲਈ ਬਣੀਆਂ',
      line3: 'ਮਜ਼ਬੂਤ ਮਸ਼ੀਨਾਂ।',
      subtitle:
        'ਨਵੇਂ ਅਤੇ ਪੁਰਾਣੇ ਟਰੈਕਟਰ ਵੇਖੋ, ਕੋਟੇਸ਼ਨ ਜਾਂ ਟੈਸਟ ਡਰਾਈਵ ਬੁੱਕ ਕਰੋ, ਅਤੇ ਸਹੀ ਸਪੇਅਰ ਪਾਰਟਸ ₹ ਵਿੱਚ ਖਰੀਦੋ।',
      primaryCta: 'ਟਰੈਕਟਰ ਤੇ ਪਾਰਟਸ ਵੇਖੋ',
      secondaryCta: 'ਸਪੇਅਰ ਪਾਰਟਸ ਖਰੀਦੋ',
      stat1Val: '₹ INR',
      stat1Label: 'ਸੈਂਪਲ ਕੀਮਤਾਂ',
      stat2Val: 'ਟੈਸਟ ਮੋਡ',
      stat2Label: 'ਪਾਰਟਸ ਚੈੱਕਆਊਟ',
      stat3Val: 'ਕੋਟ + ਟ੍ਰਾਇਲ',
      stat3Label: 'ਟਰੈਕਟਰ ਲਈ',
      spotlight: 'ਸ਼ੋਅਰੂਮ ਸਪੌਟਲਾਈਟ',
      inspected: 'ਸੈਂਪਲ',
      inspect: 'ਵੇਖੋ',
    },
    search: {
      typeLabel: '01 · ਮਸ਼ੀਨ ਦੀ ਕਿਸਮ',
      allEquipment: 'ਸਾਰੀ ਮਸ਼ੀਨਰੀ',
      tractors: 'ਟਰੈਕਟਰ',
      harvesters: 'ਹਾਰਵੈਸਟਰ',
      implements: 'ਖੇਤੀ ਸੰਦ',
      modelLabel: '02 · ਮਾਡਲ, ਬ੍ਰਾਂਡ ਜਾਂ ਪਾਰਟ',
      modelPlaceholder: 'ਜਿਵੇਂ: ਸਵਰਾਜ 744, ਫਿਲਟਰ, ਕਲੱਚ...',
      locationLabel: '03 · ਜ਼ਿਲ੍ਹਾ / ਰਾਜ',
      locationPlaceholder: 'ਲੁਧਿਆਣਾ, ਕਰਨਾਲ, ਪਟਿਆਲਾ...',
      searchBtn: 'ਖੋਜੋ',
      trending: 'ਪ੍ਰਸਿੱਧ:',
    },
    sections: {
      categoriesIndex: '02',
      categoriesEyebrow: 'ਮਸ਼ੀਨਰੀ ਸ਼੍ਰੇਣੀਆਂ',
      categoriesTitle: 'ਸ਼੍ਰੇਣੀ ਮੁਤਾਬਕ',
      categoriesAccent: 'ਵੇਖੋ।',
      categoriesSubtitle: 'ਟਰੈਕਟਰ, ਹਾਰਵੈਸਟਰ, ਖੇਤੀ ਸੰਦ, ਸਪੇਅਰ ਪਾਰਟਸ ਅਤੇ ਸਿੰਚਾਈ ਸਮਾਨ ਇੱਕ ਥਾਂ।',
      allCategories: 'ਸਾਰੀਆਂ 12 ਸ਼੍ਰੇਣੀਆਂ',
      featuredEyebrow: 'ਸੈਂਪਲ ਲਿਸਟਿੰਗ',
      featuredTitle: 'ਖਾਸ',
      featuredAccent: 'ਮਸ਼ੀਨਰੀ।',
      featuredSubtitle: 'ਸੈਂਪਲ ਟਰੈਕਟਰ ਵੇਖੋ। ਕੋਟੇਸ਼ਨ ਮੰਗੋ, ਟੈਸਟ ਡਰਾਈਵ ਬੁੱਕ ਕਰੋ ਜਾਂ ਵੈੱਬਸਾਈਟ ਚੈਟ ਤੇ ਸਿੱਧੀ ਗੱਲ ਕਰੋ।',
      showing: 'ਦਿਖਾ ਰਹੇ ਹਾਂ',
      of: 'ਵਿੱਚੋਂ',
      units: 'ਆਈਟਮ',
      exploreAll: 'ਪੂਰੀ ਦੁਕਾਨ ਵੇਖੋ',
      emptyProductsTitle: 'ਹਾਲੇ ਕੋਈ ਉਤਪਾਦ ਪ੍ਰਕਾਸ਼ਿਤ ਨਹੀਂ',
      emptyProductsDesc: 'ਇੱਥੇ ਦਿਖਾਉਣ ਲਈ ਐਡਮਿਨ ਡੈਸ਼ਬੋਰਡ ਤੋਂ ਟਰੈਕਟਰ ਜਾਂ ਪਾਰਟਸ ਜੋੜੋ।',
      partsEyebrow: 'ਸੈਂਪਲ ਪਾਰਟਸ ਤੇ ਐਕਸੈਸਰੀਜ਼',
      partsTitle: 'ਪ੍ਰਸਿੱਧ ਸਪੇਅਰ',
      partsAccent: 'ਪਾਰਟਸ।',
      partsSubtitle: 'ਫਿਲਟਰ, ਕਲੱਚ ਪਲੇਟ, ਹਾਈਡ੍ਰੌਲਿਕ ਪੰਪ, ਲਾਈਟਾਂ ਤੇ ਟਾਇਰ ਸਿੱਧੇ ਕਾਰਟ ਵਿੱਚ ਜੋੜੋ।',
      shopAllParts: 'ਸਾਰੇ ਪਾਰਟਸ ਵੇਖੋ',
      emptyPartsTitle: 'ਹਾਲੇ ਕੋਈ ਸਪੇਅਰ ਪਾਰਟ ਨਹੀਂ ਹੈ',
      emptyPartsDesc: 'ਐਡਮਿਨ ਡੈਸ਼ਬੋਰਡ ਤੋਂ ਸਪੇਅਰ ਪਾਰਟਸ ਜੋੜੋ।',
      whyEyebrow: 'ਕਿਸਾਨਾਂ ਲਈ ਸੌਖਾ ਪਲੇਟਫਾਰਮ',
      whyTitle: 'ਕਿਸਾਨਬਾਜ਼ਾਰ',
      whyAccent: 'ਕਿਉਂ ਚੁਣੀਏ।',
      whySubtitle: 'ਸਾਫ਼ ਜਾਣਕਾਰੀ, ਫੋਨ ਤੇ ਆਸਾਨ ਆਰਡਰਿੰਗ ਅਤੇ ਟਰੈਕਟਰਾਂ ਲਈ ਸਿੱਧਾ ਸੰਪਰਕ।',
      why1Title: 'ਸਾਫ਼ ਟਰੈਕਟਰ ਜਾਣਕਾਰੀ',
      why1Desc: 'ਹਰ ਟਰੈਕਟਰ ਪੇਜ ਤੇ ਸਾਲ, ਘੰਟੇ, ਹਾਲਤ ਅਤੇ ਕੋਟੇਸ਼ਨ / ਟੈਸਟ ਡਰਾਈਵ / ਪ੍ਰਾਈਵੇਟ ਚੈਟ ਬਟਨ ਹਨ।',
      why2Title: 'ਸਹੀ ਫਿਟਿੰਗ ਪਾਰਟਸ',
      why2Desc: 'ਆਰਡਰ ਤੋਂ ਪਹਿਲਾਂ ਪਾਰਟ ਨੰਬਰ, ਸਟਾਕ ਅਤੇ ਫਿਟ ਹੋਣ ਵਾਲੇ ਟਰੈਕਟਰ ਮਾਡਲ ਚੈੱਕ ਕਰੋ।',
      why3Title: 'ਆਸਾਨ ਖਰੀਦ ਤਰੀਕਾ',
      why3Desc: 'ਸਾਰੀਆਂ ਕੀਮਤਾਂ ₹ ਵਿੱਚ ਤੇ ਵੱਡੇ ਬਟਨ। ਚੈੱਕਆਊਟ ਸੁਰੱਖਿਅਤ ਟੈਸਟ ਮੋਡ ਵਿੱਚ ਹੈ।',
      howEyebrow: 'ਸੌਖਾ ਤਰੀਕਾ',
      howTitle: 'ਇਹ ਕਿਵੇਂ',
      howAccent: 'ਕੰਮ ਕਰਦਾ ਹੈ।',
      howSubtitle: 'ਟਰੈਕਟਰ ਖਰੀਦਣ, ਪਾਰਟਸ ਮੰਗਵਾਉਣ ਜਾਂ ਮੁਰੰਮਤ ਬੁੱਕ ਕਰਨ ਦੇ ਚਾਰ ਕਦਮ।',
      step1Title: 'ਖੋਜੋ ਅਤੇ ਚੁਣੋ',
      step1Desc: 'ਹਾਰਸਪਾਵਰ, ਸਾਲ, ਬ੍ਰਾਂਡ ਜਾਂ ਪਾਰਟ ਫਿਟਿੰਗ ਨਾਲ ਫਿਲਟਰ ਕਰੋ।',
      step2Title: 'ਕੋਟੇਸ਼ਨ ਜਾਂ ਕਾਰਟ',
      step2Desc: 'ਟਰੈਕਟਰ ਲਈ ਕੋਟੇਸ਼ਨ ਲਓ ਜਾਂ ਪਾਰਟਸ ਸਿੱਧੇ ਕਾਰਟ ਵਿੱਚ ਜੋੜੋ।',
      step3Title: 'ਜਾਂਚ ਕਰੋ',
      step3Desc: 'ਟਰੈਕਟਰ ਖਰੀਦਦੇ ਸਮੇਂ RC, ਬੀਮਾ ਅਤੇ ਸਰਵਿਸ ਰਿਕਾਰਡ ਜ਼ਰੂਰ ਵੇਖੋ।',
      step4Title: 'ਸੌਦਾ ਪੱਕਾ ਕਰੋ',
      step4Desc: 'ਪਾਰਟਸ ਦਾ ਟੈਸਟ ਆਰਡਰ ਕਰੋ ਜਾਂ ਵਿਕਰੇਤਾ ਨਾਲ ਡਿਲਿਵਰੀ ਤੈਅ ਕਰੋ।',
      sampleNotice: 'ਸੈਂਪਲ ਸੂਚਨਾ: ਇੱਥੇ ਦਿਖਾਈਆਂ ਕੀਮਤਾਂ (₹) ਅਤੇ ਸਟਾਕ ਸਿਰਫ਼ ਡੈਮੋ ਲਈ ਸੈਂਪਲ ਉਤਪਾਦ ਹਨ।',
      noLiveCharges: 'ਕੋਈ ਅਸਲੀ ਭੁਗਤਾਨ ਨਹੀਂ · ਟੈਸਟ ਮੋਡ',
    },
    cta: {
      eyebrow: 'ਮੁਫ਼ਤ ਲਿਸਟਿੰਗ · ਸਿੱਧੀ ਪੁੱਛਗਿੱਛ',
      title: 'ਆਪਣੇ ਖੇਤ ਲਈ',
      accent: 'ਨਵੀਂ ਮਸ਼ੀਨ ਤਿਆਰ?',
      hindiLine: 'ਅੱਜ ਹੀ ਆਪਣਾ ਟਰੈਕਟਰ ਲਿਸਟ ਕਰੋ ਜਾਂ ਸਹੀ ਸਪੇਅਰ ਪਾਰਟਸ ਖਰੀਦੋ।',
      sellBtn: 'ਆਪਣਾ ਸੰਦ ਵੇਚੋ',
      browseBtn: 'ਦੁਕਾਨ ਵੇਖੋ',
      trust1: 'ਆਸਾਨ ਲਿਸਟਿੰਗ ਫਾਰਮ',
      trust2: 'ਸਿੱਧੀ ਖਰੀਦਦਾਰ ਗੱਲਬਾਤ',
      trust3: 'ਮੁਰੰਮਤ ਤੇ ਕਿਰਾਇਆ ਸੇਵਾ',
    },
    footer: {
      dispatchEyebrow: 'ਹਫ਼ਤਾਵਾਰੀ ਬਾਜ਼ਾਰ ਅਪਡੇਟ',
      dispatchTitle: 'ਕੀਮਤਾਂ ਦੀ ਜਾਣਕਾਰੀ, ਨਵੀਆਂ ਮਸ਼ੀਨਾਂ ਅਤੇ ਸਰਵਿਸ ਅਲਰਟ।',
      dispatchPlaceholder: 'ਫੋਨ ਜਾਂ ਈਮੇਲ ਲਿਖੋ',
      subscribe: 'ਜੁੜੋ',
      subscribedMsg: 'ਤੁਸੀਂ ਕਿਸਾਨਬਾਜ਼ਾਰ ਅਪਡੇਟ ਨਾਲ ਜੁੜ ਗਏ ਹੋ।',
      description: 'ਟਰੈਕਟਰ, ਸਪੇਅਰ ਪਾਰਟਸ, ਕਿਰਾਏ ਅਤੇ ਮੁਰੰਮਤ ਸੇਵਾ ਲਈ ਇੱਕ ਸੌਖਾ ਅਤੇ ਭਰੋਸੇਯੋਗ ਬਾਜ਼ਾਰ।',
      motto: 'ਜੈ ਜਵਾਨ, ਜੈ ਕਿਸਾਨ',
      marketplace: 'ਬਾਜ਼ਾਰ',
      servicesSupport: 'ਸੇਵਾਵਾਂ ਤੇ ਮਦਦ',
      contactDesk: 'ਸੰਪਰਕ ਡੈਸਕ',
      rights: 'ਕਿਸਾਨਬਾਜ਼ਾਰ। ਸਾਰੇ ਹੱਕ ਰਾਖਵੇਂ।',
      mobileHome: 'ਹੋਮ',
      mobileBrowse: 'ਖੋਜੋ',
      mobileSell: 'ਵੇਚੋ',
      mobileSaved: 'ਸੇਵ',
      mobileAccount: 'ਖਾਤਾ',
    },
  },

  mr: {
    nav: {
      home: 'होम',
      marketplace: 'बाजार',
      services: 'सेवा',
      compare: 'तुलना',
      about: 'आमच्याबद्दल',
      cart: 'कार्ट',
      signIn: 'लॉगिन',
      sellMachine: 'मशीन विका',
      searchPlaceholder: 'महिंद्रा 575, जॉन डियर, रोटाव्हेटर, स्पेअर पार्ट्स शोधा...',
      searchBtn: 'शोधा',
      language: 'भाषा',
      buyTitle: 'मशीनरी खरेदी करा',
      buyDesc: 'सॅम्पल ट्रॅक्टर, हार्वेस्टर आणि स्पेअर पार्ट्स',
      sellTitle: 'उपकरणे विका',
      sellDesc: 'कोणत्याही कमिशनशिवाय थेट जाहिरात टाका',
      categoriesTitle: 'श्रेण्या',
      categoriesDesc: 'शेतीच्या कामानुसार उपकरणे पहा',
      compareTitle: 'ट्रॅक्टर तुलना',
      compareDesc: 'HP, वर्ष आणि किमतीची तुलना करा',
      rentalTitle: 'भाडे सेवा',
      rentalDesc: 'तास किंवा दिवसानुसार भाड्याने घ्या',
      repairTitle: 'दुरुस्ती व सर्व्हिस',
      repairDesc: 'मेकॅनिक आणि वर्कशॉप बुक करा',
      helpTitle: 'मदत केंद्र',
      helpDesc: 'प्रश्नोत्तरे आणि संपर्क माहिती',
    },
    hero: {
      topBadge: 'सॅम्पल कॅटलॉग · ट्रॅक्टर, पार्ट्स आणि शेती साहित्य',
      eyebrow: 'भारताचे थेट ट्रॅक्टर आणि स्पेअर पार्ट्स मार्केट',
      line1: 'खऱ्या शेतीसाठी',
      line2: 'बनवलेली',
      line3: 'मजबूत यंत्रे.',
      subtitle:
        'नवीन आणि जुने ट्रॅक्टर पहा, कोटेशन किंवा टेस्ट ड्राइव्ह बुक करा आणि योग्य स्पेअर पार्ट्स ₹ मध्ये खरेदी करा.',
      primaryCta: 'ट्रॅक्टर व पार्ट्स पहा',
      secondaryCta: 'स्पेअर पार्ट्स खरेदी करा',
      stat1Val: '₹ INR',
      stat1Label: 'सॅम्पल किमती',
      stat2Val: 'टेस्ट मोड',
      stat2Label: 'पार्ट्स चेकआउट',
      stat3Val: 'कोट + ट्रायल',
      stat3Label: 'ट्रॅक्टरसाठी',
      spotlight: 'शोरूम स्पॉटलाइट',
      inspected: 'सॅम्पल',
      inspect: 'पहा',
    },
    search: {
      typeLabel: '01 · उपकरणाचा प्रकार',
      allEquipment: 'सर्व उपकरणे',
      tractors: 'ट्रॅक्टर',
      harvesters: 'हार्वेस्टर',
      implements: 'शेती अवजारे',
      modelLabel: '02 · मॉडेल, ब्रँड किंवा पार्ट',
      modelPlaceholder: 'उदा: महिंद्रा 575, फिल्टर, क्लच...',
      locationLabel: '03 · जिल्हा / राज्य',
      locationPlaceholder: 'नाशिक, पुणे, कोल्हापूर...',
      searchBtn: 'शोधा',
      trending: 'लोकप्रिय:',
    },
    sections: {
      categoriesIndex: '02',
      categoriesEyebrow: 'उपकरण श्रेण्या',
      categoriesTitle: 'श्रेणीनुसार',
      categoriesAccent: 'पहा.',
      categoriesSubtitle: 'ट्रॅक्टर, हार्वेस्टर, अवजारे, स्पेअर पार्ट्स आणि सिंचन साहित्य एकाच ठिकाणी.',
      allCategories: 'सर्व 12 श्रेण्या',
      featuredEyebrow: 'सॅम्पल यादी',
      featuredTitle: 'निवडक',
      featuredAccent: 'उपकरणे.',
      featuredSubtitle: 'सॅम्पल ट्रॅक्टर पहा. कोटेशन मागा, टेस्ट ड्राइव्ह बुक करा किंवा वेबसाइट चॅटवर थेट बोला.',
      showing: 'दाखवत आहे',
      of: 'पैकी',
      units: 'वस्तू',
      exploreAll: 'संपूर्ण दुकान पहा',
      emptyProductsTitle: 'सध्या कोणतेही उत्पादन प्रकाशित नाही',
      emptyProductsDesc: 'येथे दाखवण्यासाठी ॲडमिन डॅशबोर्डमधून ट्रॅक्टर किंवा पार्ट्स जोडा.',
      partsEyebrow: 'सॅम्पल पार्ट्स आणि ॲक्सेसरीज',
      partsTitle: 'लोकप्रिय स्पेअर',
      partsAccent: 'पार्ट्स.',
      partsSubtitle: 'फिल्टर, क्लच प्लेट, हायड्रॉलिक पंप, लाइट्स आणि टायर थेट कार्टमध्ये जोडा.',
      shopAllParts: 'सर्व पार्ट्स पहा',
      emptyPartsTitle: 'सध्या स्पेअर पार्ट्स उपलब्ध नाहीत',
      emptyPartsDesc: 'ॲडमिन डॅशबोर्डमधून स्पेअर पार्ट्स जोडा.',
      whyEyebrow: 'शेतकऱ्यांसाठी सोपे व्यासपीठ',
      whyTitle: 'किसानबाजार',
      whyAccent: 'का निवडावे.',
      whySubtitle: 'स्पष्ट माहिती, मोबाईलवर सोपी खरेदी आणि ट्रॅक्टरसाठी थेट संपर्क.',
      why1Title: 'स्पष्ट ट्रॅक्टर माहिती',
      why1Desc: 'प्रत्येक ट्रॅक्टरवर मॉडेल वर्ष, तास, स्थिती आणि कोटेशन/टेस्ट ड्राइव्ह/व्हॉट्सॲप बटणे आहेत.',
      why2Title: 'योग्य फिटिंग पार्ट्स',
      why2Desc: 'कार्टमध्ये जोडण्यापूर्वी पार्ट नंबर, स्टॉक आणि सुसंगत ट्रॅक्टर मॉडेल्स तपासा.',
      why3Title: 'सोपी खरेदी पद्धत',
      why3Desc: 'सर्व किमती ₹ मध्ये आणि मोठी मोबाईल बटणे. चेकआउट सुरक्षित टेस्ट मोडमध्ये चालते.',
      howEyebrow: 'सोपी प्रक्रिया',
      howTitle: 'हे कसे',
      howAccent: 'काम करते.',
      howSubtitle: 'ट्रॅक्टर खरेदी, पार्ट्स ऑर्डर किंवा दुरुस्ती बुक करण्याच्या चार सोप्या पायऱ्या.',
      step1Title: 'शोधा आणि निवडा',
      step1Desc: 'हॉर्सपॉवर, वर्ष, ब्रँड किंवा पार्ट फिटिंगनुसार फिल्टर करा.',
      step2Title: 'कोटेशन किंवा कार्ट',
      step2Desc: 'ट्रॅक्टरसाठी कोटेशन घ्या किंवा पार्ट्स थेट कार्टमध्ये जोडा.',
      step3Title: 'तपासणी करा',
      step3Desc: 'ट्रॅक्टर खरेदी करताना RC, विमा आणि सर्व्हिस रेकॉर्ड अवश्य तपासा.',
      step4Title: 'व्यवहार पूर्ण करा',
      step4Desc: 'पार्ट्सची टेस्ट ऑर्डर करा किंवा विक्रेत्यासोबत डिलिव्हरी ठरवा.',
      sampleNotice: 'सॅम्पल सूचना: येथील यादी, किमती (₹) आणि स्टॉक केवळ डेमोसाठी सॅम्पल उत्पादने आहेत.',
      noLiveCharges: 'कोणतेही खरे शुल्क नाही · टेस्ट मोड',
    },
    cta: {
      eyebrow: 'मोफत लिस्टिंग · थेट चौकशी',
      title: 'शेतीसाठी नवीन',
      accent: 'मशीन घेणार?',
      hindiLine: 'आजच तुमचा ट्रॅक्टर लिस्ट करा किंवा योग्य स्पेअर पार्ट्स निवडा.',
      sellBtn: 'उपकरण विका',
      browseBtn: 'दुकान पहा',
      trust1: 'सोपा लिस्टिंग फॉर्म',
      trust2: 'थेट ग्राहक संपर्क',
      trust3: 'दुरुस्ती व भाडे सेवा',
    },
    footer: {
      dispatchEyebrow: 'साप्ताहिक बाजार अपडेट',
      dispatchTitle: 'किमतीचे अपडेट, नवीन यंत्रे आणि सर्व्हिस स्मरणपत्रे.',
      dispatchPlaceholder: 'मोबाईल किंवा ईमेल लिहा',
      subscribe: 'जोडून घ्या',
      subscribedMsg: 'तुम्ही किसानबाजार अपडेटमध्ये सामील झालात.',
      description: 'ट्रॅक्टर, स्पेअर पार्ट्स, भाडे आणि दुरुस्ती सेवेसाठी एक सोपे आणि विश्वासार्ह व्यासपीठ.',
      motto: 'जय जवान, जय किसान',
      marketplace: 'बाजार',
      servicesSupport: 'सेवा आणि मदत',
      contactDesk: 'संपर्क डेस्क',
      rights: 'किसानबाजार. सर्व हक्क राखीव.',
      mobileHome: 'होम',
      mobileBrowse: 'शोधा',
      mobileSell: 'विका',
      mobileSaved: 'सेव्ह',
      mobileAccount: 'खाते',
    },
  },
};
