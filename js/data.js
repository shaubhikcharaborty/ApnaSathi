// ApnaSathi v3 – Multilingual Hyper-Local Indian Dataset with GPS Offsets (Team Innovators Hub)

const ApnaSathi_DATA = {
  presets: {
    "Salbari, Sukna, Siliguri": { lat: 26.7842, lng: 88.3614, pin: "734009" },
    "Sevoke Road, Siliguri": { lat: 26.7271, lng: 88.3953, pin: "734001" },
    "Indiranagar, Bengaluru": { lat: 12.9784, lng: 77.6408, pin: "560038" },
    "Kothrud, Pune": { lat: 18.5074, lng: 73.8077, pin: "411038" }
  },

  helpers: [
    // 1. Senior Citizen Care (100% FREE Volunteers)
    {
      id: "h-101",
      name: "Aarav Kulkarni",
      initials: "AK",
      role: {
        en: "NSS Student Volunteer • Medicine & Grocery Runner",
        hi: "NSS छात्र वॉलंटियर • दवाई और राशन सहायक",
        ur: "NSS طالب علم رضاکار • ادویات اور راشن معاون",
        bn: "NSS ছাত্র স্বেচ্ছাসেবক • ওষুধ ও বাজার সহায়ক"
      },
      category: "senior",
      categoryLabel: { en: "Senior Citizen Care", hi: "वरिष्ठ नागरिक देखभाल", ur: "بزرگ شہریوں کی دیکھ بھال", bn: "প্রবীণ নাগরিক যত্ন" },
      distanceKm: 0.65,
      distanceText: "650m",
      radarX: 38,
      radarY: 34,
      latOffset: 0.0042,
      lngOffset: -0.0035,
      rating: 4.9,
      reviews: 148,
      responseTime: "~5 mins",
      isFree: true,
      priceText: { en: "100% FREE", hi: "100% मुफ़्त", ur: "100% مفت", bn: "১০০% ফ্রি" },
      priceSubtext: { en: "Community NSS Volunteer", hi: "सामुदायिक NSS वॉलंटियर", ur: "کمیونٹی NSS رضاکار", bn: "কমিউনিটি NSS স্বেচ্ছাসেবক" },
      verifiedId: "Aadhaar & College NSS KYC",
      isPro: false,
      tags: ["blood pressure", "bp", "dawai", "medicines", "pharmacy", "groceries", "senior care", "urgent", "दवाई", "ওষুধ", "دوا"],
      bio: {
        en: "Final-year B.Pharm student volunteering daily for urgent prescription pickups and senior grocery runs.",
        hi: "बी.फार्मा अंतिम वर्ष का छात्र, बुज़ुर्गों के लिए तुरंत दवाई और ज़रूरी सामान लाने के लिए प्रतिदिन उपलब्ध।",
        ur: "بی فارما آخری سال کا طالب علم، بزرگوں کے لیے فوری ادویات اور ضروری اشیاء لانے کے لیے روزانہ دستیاب۔",
        bn: "বি.ফার্ম শেষ বর্ষের ছাত্র, প্রবীণদের জন্য জরুরি ওষুধ ও প্রয়োজনীয় জিনিসপত্র আনতে প্রতিদিন উপলব্ধ।"
      }
    },
    {
      id: "h-102",
      name: "Sister Meenakshi Iyer",
      initials: "MI",
      role: {
        en: "Retired Staff Nurse • Senior Wellness & BP Check",
        hi: "सेवानिवृत्त स्टाफ नर्स • BP और स्वास्थ्य जांच",
        ur: "ریٹائرڈ اسٹاف نرس • بلڈ پریشر اور صحت معائنہ",
        bn: "অবসরপ্রাপ্ত স্টাফ নার্স • BP ও স্বাস্থ্য পরীক্ষা"
      },
      category: "senior",
      categoryLabel: { en: "Senior Citizen Care", hi: "वरिष्ठ नागरिक देखभाल", ur: "بزرگ شہریوں کی دیکھ بھال", bn: "প্রবীণ নাগরিক যত্ন" },
      distanceKm: 0.9,
      distanceText: "900m",
      radarX: 62,
      radarY: 36,
      latOffset: 0.0055,
      lngOffset: 0.0048,
      rating: 5.0,
      reviews: 212,
      responseTime: "~7 mins",
      isFree: true,
      priceText: { en: "100% FREE", hi: "100% मुफ़्त", ur: "100% مفت", bn: "১০০% ফ্রি" },
      priceSubtext: { en: "Senior Care Volunteer", hi: "वरिष्ठ देखभाल वॉलंटियर", ur: "بزرگ نگہداشت رضاکار", bn: "প্রবীণ যত্ন স্বেচ্ছাসেবক" },
      verifiedId: "Govt Nursing Council & Aadhaar KYC",
      isPro: false,
      tags: ["blood pressure", "bp", "sugar", "nurse", "medicines", "elderly", "senior care", "नर्स", "নার্স"],
      bio: {
        en: "32 years of hospital nursing experience. Helps elders check blood pressure, organize pillboxes & accompany to clinics.",
        hi: "32 वर्षों का नर्सिंग अनुभव। बुज़ुर्गों का BP, शुगर जांचने और दवाइयों का बॉक्स व्यवस्थित करने में मदद करती हैं।",
        ur: "32 سال کا اسپتال نرسنگ تجربہ۔ بزرگوں کا بلڈ پریشر چیک کرنے اور ادویات ترتیب دینے میں مدد کرتی ہیں۔",
        bn: "৩২ বছরের হাসপাতাল নার্সিং অভিজ্ঞতা। প্রবীণদের রক্তচাপ পরীক্ষা এবং ওষুধ গুছিয়ে রাখতে সাহায্য করেন।"
      }
    },
    {
      id: "h-103",
      name: "Devansh Chatterjee",
      initials: "DC",
      role: {
        en: "Civic Volunteer • Bank, Post Office & Essentials",
        hi: "नागरिक वॉलंटियर • बैंक, डाकघर और आवश्यक सेवाएँ",
        ur: "شہری رضاکار • بینک، پوسٹ آفس اور ضروری کام",
        bn: "নাগরিক স্বেচ্ছাসেবক • ব্যাংক, পোস্ট অফিস ও জরুরি কাজ"
      },
      category: "senior",
      categoryLabel: { en: "Senior Citizen Care", hi: "वरिष्ठ नागरिक देखभाल", ur: "بزرگ شہریوں کی دیکھ بھال", bn: "প্রবীণ নাগরিক যত্ন" },
      distanceKm: 1.8,
      distanceText: "1.8 km",
      radarX: 25,
      radarY: 64,
      latOffset: -0.0061,
      lngOffset: -0.0085,
      rating: 4.8,
      reviews: 89,
      responseTime: "~10 mins",
      isFree: true,
      priceText: { en: "100% FREE", hi: "100% मुफ़्त", ur: "100% مفت", bn: "১০০% ফ্রি" },
      priceSubtext: { en: "Verified Youth Volunteer", hi: "सत्यापित युवा वॉलंटियर", ur: "تصدیق شدہ نوجوان رضاکار", bn: "যাচাইকৃত যুব স্বেচ্ছাসেবক" },
      verifiedId: "Aadhaar & Police KYC Verified",
      isPro: false,
      tags: ["bank", "groceries", "ration", "senior", "medicines", "errands"],
      bio: {
        en: "Assists senior citizens with local grocery deliveries, pension paperwork, and digital UPI safety.",
        hi: "वरिष्ठ नागरिकों की स्थानीय किराना डिलीवरी, पेंशन कागज़ी कार्रवाई और डिजिटल UPI सुरक्षा में मदद करते हैं।",
        ur: "بزرگ شہریوں کی مقامی راشن ڈلیوری، پنشن کاغذات اور ڈیجیٹل UPI حفاظت میں مدد کرتے ہیں۔",
        bn: "প্রবীণ নাগরিকদের স্থানীয় বাজার ডেলিভারি, পেনশন কাগজপত্র এবং ডিজিটাল UPI নিরাপত্তায় সাহায্য করেন।"
      }
    },
    {
      id: "h-104",
      name: "Kavita Deshpande",
      initials: "KD",
      role: {
        en: "Community Homemaker • Meal & Medicine Support",
        hi: "सामुदायिक सहयोगी • भोजन और दवाई सहायता",
        ur: "کمیونٹی معاون • کھانے اور دوا کی مدد",
        bn: "কমিউনিটি সহায়ক • খাবার ও ওষুধ সহায়তা"
      },
      category: "senior",
      categoryLabel: { en: "Senior Citizen Care", hi: "वरिष्ठ नागरिक देखभाल", ur: "بزرگ شہریوں کی دیکھ بھال", bn: "প্রবীণ নাগরিক যত্ন" },
      distanceKm: 2.3,
      distanceText: "2.3 km",
      radarX: 74,
      radarY: 66,
      latOffset: -0.0082,
      lngOffset: 0.0091,
      rating: 4.9,
      reviews: 116,
      responseTime: "~12 mins",
      isFree: true,
      priceText: { en: "100% FREE", hi: "100% मुफ़्त", ur: "100% مفت", bn: "১০০% ফ্রি" },
      priceSubtext: { en: "Neighborhood Volunteer", hi: "मोहल्ला वॉलंटियर", ur: "محلہ رضاکار", bn: "পাড়া স্বেচ্ছাসেবক" },
      verifiedId: "Aadhaar & RWA Verified",
      isPro: false,
      tags: ["medicines", "groceries", "senior care", "blood pressure", "wellness"],
      bio: {
        en: "Coordinates daily evening check-ins and urgent pharmacy deliveries for elders living alone.",
        hi: "अकेले रहने वाले बुज़ुर्गों के लिए दैनिक शाम की कुशलक्षेम और तत्काल फार्मेसी डिलीवरी का समन्वय करती हैं।",
        ur: "اکیلے رہنے والے بزرگوں کے لیے روزانہ شام کی خیریت اور فوری فارمیسی ڈلیوری کا انتظام کرتی ہیں۔",
        bn: "একা বসবাসকারী প্রবীণদের জন্য দৈনিক সন্ধ্যার খোঁজখবর ও জরুরি ফার্মেসি ডেলিভারি সমন্বয় করেন।"
      }
    },

    // 2. Emergency Locator (100% FREE 24/7 Live)
    {
      id: "h-201",
      name: "Neotia Getwel Multi-Speciality Hospital",
      initials: "NG",
      role: {
        en: "24/7 Trauma, Cardiac ICU & Emergency Ward",
        hi: "24/7 ट्रॉमा, कार्डियक ICU और इमरजेंसी वार्ड",
        ur: "24/7 ٹراما، کارڈیک ICU اور ایمرجنسی وارڈ",
        bn: "২৪/৭ ট্রমা, কার্ডিয়াক ICU ও জরুরি বিভাগ"
      },
      category: "emergency",
      categoryLabel: { en: "Emergency Locator", hi: "इमरजेंसी लोकेटर", ur: "ایمرجنسی لوکیٹر", bn: "জরুরি লোকেটর" },
      distanceKm: 1.2,
      distanceText: "1.2 km",
      radarX: 56,
      radarY: 22,
      latOffset: 0.0085,
      lngOffset: 0.0028,
      rating: 4.8,
      reviews: 640,
      responseTime: "24/7 Open",
      isFree: true,
      priceText: { en: "100% FREE", hi: "100% मुफ़्त", ur: "100% مفت", bn: "১০০% ফ্রি" },
      priceSubtext: { en: "24/7 Emergency Locator", hi: "24/7 इमरजेंसी लोकेटर", ur: "24/7 ایمرجنسی لوکیٹر", bn: "২৪/৭ জরুরি লোকেটর" },
      verifiedId: "NABH Accredited Hospital",
      isPro: true,
      tags: ["hospital", "emergency", "ambulance", "icu", "cardiac", "24/7", "doctor", "अस्पताल", "হাসপাতাল", "ہسپتال"],
      bio: {
        en: "14 Emergency beds available right now • Direct 24/7 Cardiac & Trauma Ambulance dispatch at gate.",
        hi: "अभी 14 इमरजेंसी बेड उपलब्ध • गेट पर 24/7 कार्डियक और ट्रॉमा एम्बुलेंस तुरंत तैयार।",
        ur: "اس وقت 14 ایمرجنسی بیڈ دستیاب • گیٹ پر 24/7 کارڈیک اور ٹراما ایمبولینس فوری تیار۔",
        bn: "এই মুহূর্তে ১৪টি জরুরি বেড উপলব্ধ • গেটে ২৪/৭ কার্ডিয়াক ও ট্রমা অ্যাম্বুলেন্স প্রস্তুত।"
      }
    },
    {
      id: "h-202",
      name: "Apollo 24x7 Pharmacy & Jan Aushadhi Kendra",
      initials: "AP",
      role: {
        en: "24/7 Life-Saving Medicines, Oxygen & Insulin",
        hi: "24/7 जीवनरक्षक दवाइयाँ, ऑक्सीजन और इंसुलिन",
        ur: "24/7 جان بچانے والی ادویات، آکسیجن اور انسولین",
        bn: "২৪/৭ জীবনদায়ী ওষুধ, অক্সিজেন ও ইনসুলিন"
      },
      category: "emergency",
      categoryLabel: { en: "Emergency Locator", hi: "इमरजेंसी लोकेटर", ur: "ایمرجنسی لوکیٹر", bn: "জরুরি লোকেটর" },
      distanceKm: 0.75,
      distanceText: "750m",
      radarX: 43,
      radarY: 62,
      latOffset: -0.0046,
      lngOffset: -0.0024,
      rating: 4.9,
      reviews: 410,
      responseTime: "Open Now",
      isFree: true,
      priceText: { en: "100% FREE", hi: "100% मुफ़्त", ur: "100% مفت", bn: "১০০% ফ্রি" },
      priceSubtext: { en: "Zero-Fee Emergency Dispatch", hi: "शून्य-शुल्क इमरजेंसी डिलीवरी", ur: "بغیر فیس فوری ترسیل", bn: "বিনা খরচে জরুরি ডেলিভারি" },
      verifiedId: "Licensed 24/7 Chemist",
      isPro: false,
      tags: ["pharmacy", "medicines", "blood pressure", "oxygen", "insulin", "24/7", "emergency"],
      bio: {
        en: "Full stock of cardiac, blood pressure, insulin & nebulizer supplies with instant volunteer pickup.",
        hi: "हृदय, ब्लड प्रेशर, इंसुलिन और नेबुलाइज़र दवाइयों का पूरा स्टॉक और तुरंत वॉलंटियर पिकअप।",
        ur: "دل، بلڈ پریشر، انسولین اور نیبولائزر ادویات کا مکمل اسٹاک اور فوری رضاکار پک اپ۔",
        bn: "হার্ট, রক্তচাপ, ইনসুলিন ও নেবুলাইজার ওষুধের সম্পূর্ণ স্টক এবং তাৎক্ষণিক স্বেচ্ছাসেবক পিকআপ।"
      }
    },
    {
      id: "h-203",
      name: "JeevanRaksha ALS Cardiac Ambulance (108)",
      initials: "108",
      role: {
        en: "Advanced Life Support Ambulance • Ventilator & AED",
        hi: "एडवांस्ड लाइफ सपोर्ट एम्बुलेंस • वेंटिलेटर और AED",
        ur: "ایڈوانسڈ لائف سپورٹ ایمبولینس • وینٹی لیٹر اور AED",
        bn: "অ্যাডভান্সড লাইফ সাপোর্ট অ্যাম্বুলেন্স • ভেন্টিলেটর ও AED"
      },
      category: "emergency",
      categoryLabel: { en: "Emergency Locator", hi: "इमरजेंसी लोकेटर", ur: "ایمرجنسی لوکیٹر", bn: "জরুরি লোকেটর" },
      distanceKm: 1.5,
      distanceText: "1.5 km",
      radarX: 30,
      radarY: 46,
      latOffset: 0.0012,
      lngOffset: -0.0089,
      rating: 4.9,
      reviews: 325,
      responseTime: "ETA 4 mins",
      isFree: true,
      priceText: { en: "100% FREE", hi: "100% मुफ़्त", ur: "100% مفت", bn: "১০০% ফ্রি" },
      priceSubtext: { en: "Govt / Network Emergency", hi: "सरकारी / नेटवर्क इमरजेंसी", ur: "سرکاری / نیٹ ورک ایمرجنسی", bn: "সরকারি / নেটওয়ার্ক জরুরি" },
      verifiedId: "GPS Tracked Emergency Fleet",
      isPro: true,
      tags: ["ambulance", "hospital", "emergency", "108", "112", "oxygen", "24/7"],
      bio: {
        en: "Equipped with trained paramedic staff, oxygen cylinders, defibrillator, and live hospital handover.",
        hi: "प्रशिक्षित पैरामेडिक स्टाफ, ऑक्सीजन सिलेंडर, डिफिब्रिलेटर और लाइव अस्पताल हैंडओवर से सुसज्जित।",
        ur: "تربیت یافتہ پیرامیڈک عملہ، آکسیجن سلنڈر اور لائیو ہسپتال ہینڈ اوور سے لیس۔",
        bn: "প্রশিক্ষিত প্যারামেডিক স্টাফ, অক্সিজেন সিলিন্ডার ও লাইভ হাসপাতাল হ্যান্ডওভার সহ প্রস্তুত।"
      }
    },

    // 3. Home Maintenance (Starting ₹149)
    {
      id: "h-301",
      name: "Rajeshwar Sharma",
      initials: "RS",
      role: {
        en: "Master Electrician • Fan, Inverter, MCB & Wiring",
        hi: "मास्टर इलेक्ट्रीशियन • पंखा, इन्वर्टर, MCB और वायरिंग",
        ur: "ماہر الیکٹریشن • پنکھا، انورٹر، MCB اور وائرنگ",
        bn: "দক্ষ ইলেকট্রিশিয়ান • পাখা, ইনভার্টার, MCB ও ওয়্যারিং"
      },
      category: "maintenance",
      categoryLabel: { en: "Home Maintenance", hi: "घरेलू रखरखाव", ur: "گھریلو مرمت", bn: "গৃহস্থালি রক্ষণাবেক্ষণ" },
      distanceKm: 0.8,
      distanceText: "800m",
      radarX: 64,
      radarY: 53,
      latOffset: -0.0021,
      lngOffset: 0.0061,
      rating: 4.9,
      reviews: 274,
      responseTime: "~10 mins",
      isFree: false,
      priceText: { en: "₹149", hi: "₹149", ur: "₹149", bn: "₹১৪৯" },
      priceSubtext: { en: "Visiting & Inspection Fee", hi: "विज़िटिंग और जांच शुल्क", ur: "وزٹ اور معائنہ فیس", bn: "ভিজিট ও পরিদর্শন ফি" },
      verifiedId: "Aadhaar & Police KYC Verified",
      isPro: true,
      tags: ["electrician", "pankha", "fan", "ceiling fan", "inverter", "switch", "mcb", "power", "repair", "पंखा", "পাখা"],
      bio: {
        en: "12+ years experience in ceiling fan capacitor/motor repair, inverter setup, and short-circuit fixes.",
        hi: "सीलिंग फैन मोटर मरम्मत, इन्वर्टर सेटअप और शॉर्ट-सर्किट ठीक करने का 12+ वर्षों का अनुभव।",
        ur: "چھت کے پنکھے کی موٹر مرمت، انورٹر سیٹ اپ اور شارٹ سرکٹ ٹھیک کرنے کا 12+ سالہ تجربہ۔",
        bn: "সিলিং ফ্যানের মোটর মেরামত, ইনভার্টার সেটআপ এবং শর্ট-সার্কিট ঠিক করার ১২+ বছরের অভিজ্ঞতা।"
      }
    },
    {
      id: "h-302",
      name: "Suresh Nair",
      initials: "SN",
      role: {
        en: "Certified Plumber • Tap Leak, Motor & Pipe Fitting",
        hi: "प्रमाणित प्लंबर • नल लीकेज, मोटर और पाइप फिटिंग",
        ur: "تصدیق شدہ پلمبر • نل لیکیج، موٹر اور پائپ فٹنگ",
        bn: "প্রত্যয়িত প্লাম্বার • কল লিকেজ, মোটর ও পাইপ ফিটিং"
      },
      category: "maintenance",
      categoryLabel: { en: "Home Maintenance", hi: "घरेलू रखरखाव", ur: "گھریلو مرمت", bn: "গৃহস্থালি রক্ষণাবেক্ষণ" },
      distanceKm: 1.4,
      distanceText: "1.4 km",
      radarX: 33,
      radarY: 24,
      latOffset: 0.0072,
      lngOffset: -0.0068,
      rating: 4.8,
      reviews: 195,
      responseTime: "~15 mins",
      isFree: false,
      priceText: { en: "₹149", hi: "₹149", ur: "₹149", bn: "₹১৪৯" },
      priceSubtext: { en: "Transparent Base Charge", hi: "पारदर्शी न्यूनतम शुल्क", ur: "شفاف بنیادی فیس", bn: "স্বচ্ছ প্রাথমিক চার্জ" },
      verifiedId: "Aadhaar & Skill India Verified",
      isPro: true,
      tags: ["plumber", "pipe", "leak", "tap", "water", "motor", "bathroom", "repair"],
      bio: {
        en: "Fast resolution for leaking taps, jammed valves, water tank overflow, and geyser connections.",
        hi: "टपकते नल, जाम वाल्व, पानी की टंकी ओवरफ़्लो और गीज़र कनेक्शन का तेज़ समाधान।",
        ur: "ٹپکتے نل، جام والو، پانی کی ٹنکی اوور فلو اور گیزر کنکشن کا فوری حل۔",
        bn: "কল থেকে জল পড়া, জ্যাম ভালভ, জলের ট্যাঙ্ক ওভারফ্লো এবং গিজার কানেকশনের দ্রুত সমাধান।"
      }
    },
    {
      id: "h-303",
      name: "Manojit Barman",
      initials: "MB",
      role: {
        en: "AC, Fridge & Washing Machine Technician",
        hi: "AC, फ्रिज और वाशिंग मशीन तकनीशियन",
        ur: "AC، فریج اور واشنگ مشین ٹیکنیشن",
        bn: "AC, ফ্রিজ ও ওয়াশিং মেশিন টেকনিশিয়ান"
      },
      category: "maintenance",
      categoryLabel: { en: "Home Maintenance", hi: "घरेलू रखरखाव", ur: "گھریلو مرمت", bn: "গৃহস্থালি রক্ষণাবেক্ষণ" },
      distanceKm: 2.9,
      distanceText: "2.9 km",
      radarX: 78,
      radarY: 32,
      latOffset: 0.0094,
      lngOffset: 0.0112,
      rating: 4.7,
      reviews: 132,
      responseTime: "~20 mins",
      isFree: false,
      priceText: { en: "₹199", hi: "₹199", ur: "₹199", bn: "₹১৯৯" },
      priceSubtext: { en: "Diagnostic Visit", hi: "डायग्नोस्टिक विज़िट", ur: "معائنہ وزٹ", bn: "পরিদর্শন ফি" },
      verifiedId: "Aadhaar & Trade License KYC",
      isPro: false,
      tags: ["ac", "fridge", "appliance", "electrician", "cooling", "repair"],
      bio: {
        en: "Multi-brand home appliance specialist with transparent spare-part billing and 30-day service warranty.",
        hi: "पारदर्शी स्पेयर-पार्ट बिलिंग और 30-दिन की सर्विस वारंटी के साथ मल्टी-ब्रांड घरेलू उपकरण विशेषज्ञ।",
        ur: "شفاف اسپیئر پارٹ بلنگ اور 30 دن کی سروس وارنٹی کے ساتھ گھریلو آلات کے ماہر۔",
        bn: "স্বচ্ছ স্পেয়ার-পার্ট বিলিং এবং ৩০ দিনের সার্ভিস ওয়ারেন্টি সহ মাল্টি-ব্র্যান্ড হোম অ্যাপ্লায়েন্স বিশেষজ্ঞ।"
      }
    },

    // 4. Affordable Local Tutors (Starting ₹299/hr)
    {
      id: "h-401",
      name: "Ananya Deshmukh",
      initials: "AD",
      role: {
        en: "B.Tech Gold Medalist • Class 8–12 Maths & Science",
        hi: "B.Tech गोल्ड मेडलिस्ट • कक्षा 8–12 गणित और विज्ञान",
        ur: "B.Tech گولڈ میڈلسٹ • جماعت 8–12 ریاضی اور سائنس",
        bn: "B.Tech স্বর্ণপদকপ্রাপ্ত • অষ্টম–দ্বাদশ শ্রেণী গণিত ও বিজ্ঞান"
      },
      category: "tutors",
      categoryLabel: { en: "Affordable Local Tutors", hi: "किफ़ायती लोकल ट्यूटर", ur: "کم خرچ مقامی ٹیوٹر", bn: "সাশ্রয়ী স্থানীয় শিক্ষক" },
      distanceKm: 1.1,
      distanceText: "1.1 km",
      radarX: 52,
      radarY: 74,
      latOffset: -0.0074,
      lngOffset: 0.0014,
      rating: 5.0,
      reviews: 94,
      responseTime: "~12 mins",
      isFree: false,
      priceText: { en: "₹299/hr", hi: "₹299/घंटा", ur: "₹299/گھنٹہ", bn: "₹২৯৯/ঘণ্টা" },
      priceSubtext: { en: "Home or Online 1-on-1", hi: "घर पर या ऑनलाइन 1-on-1", ur: "گھر پر یا آن لائن 1-on-1", bn: "বাড়িতে বা অনলাইন ১-অন-১" },
      verifiedId: "University ID & Aadhaar KYC",
      isPro: true,
      tags: ["tutor", "maths", "science", "physics", "class 10", "cbse", "icse", "teacher", "गणित", "গণিত", "ریاضی"],
      bio: {
        en: "Makes CBSE/ICSE Mathematics & Physics intuitive with weekly doubt-clearing tests for Classes 8 to 12.",
        hi: "कक्षा 8 से 12 तक CBSE/ICSE गणित और भौतिकी को आसान उदाहरणों और साप्ताहिक टेस्ट के साथ पढ़ाती हैं।",
        ur: "جماعت 8 سے 12 تک CBSE/ICSE ریاضی اور فزکس کو آسان مثالوں اور ہفتہ وار ٹیسٹ کے ساتھ پڑھاتی ہیں۔",
        bn: "অষ্টম থেকে দ্বাদশ শ্রেণীর CBSE/ICSE গণিত ও পদার্থবিদ্যা সহজ উদাহরণ ও সাপ্তাহিক পরীক্ষার মাধ্যমে পড়ান।"
      }
    },
    {
      id: "h-402",
      name: "Prof. Subhashish Sen",
      initials: "SS",
      role: {
        en: "Retired English & Digital Literacy Mentor",
        hi: "सेवानिवृत्त अंग्रेज़ी और डिजिटल साक्षरता मार्गदर्शक",
        ur: "ریٹائرڈ انگریزی اور ڈیجیٹل خواندگی رہنما",
        bn: "অবসরপ্রাপ্ত ইংরেজি ও ডিজিটাল সাক্ষরতা মেন্টর"
      },
      category: "tutors",
      categoryLabel: { en: "Affordable Local Tutors", hi: "किफ़ायती लोकल ट्यूटर", ur: "کم خرچ مقامی ٹیوٹر", bn: "সাশ্রয়ী স্থানীয় শিক্ষক" },
      distanceKm: 1.6,
      distanceText: "1.6 km",
      radarX: 20,
      radarY: 36,
      latOffset: 0.0038,
      lngOffset: -0.0092,
      rating: 4.9,
      reviews: 163,
      responseTime: "~15 mins",
      isFree: false,
      priceText: { en: "₹299/hr", hi: "₹299/घंटा", ur: "₹299/گھنٹہ", bn: "₹২৯৯/ঘণ্টা" },
      priceSubtext: { en: "Students & Senior Smartphone Help", hi: "छात्रों और बुज़ुर्गों की स्मार्टफोन मदद", ur: "طلباء اور بزرگوں کی اسمارٹ فون رہنمائی", bn: "ছাত্র ও প্রবীণদের স্মার্টফোন সহায়তা" },
      verifiedId: "Govt Pensioner & Aadhaar KYC",
      isPro: false,
      tags: ["tutor", "english", "smartphone", "computer", "senior", "teacher", "spoken"],
      bio: {
        en: "Teaches school English grammar as well as patient 1-on-1 smartphone, UPI & video-call lessons for senior citizens.",
        hi: "स्कूल अंग्रेज़ी ग्रामर के साथ-साथ वरिष्ठ नागरिकों को धैर्यपूर्वक स्मार्टफोन, UPI और वीडियो कॉल सिखाते हैं।",
        ur: "اسکول انگریزی گرامر کے ساتھ بزرگ شہریوں کو اسمارٹ فون، UPI اور ویڈیو کال استعمال کرنا سکھاتے ہیں۔",
        bn: "স্কুল ইংরেজি গ্রামারের পাশাপাশি প্রবীণ নাগরিকদের ধৈর্য ধরে স্মার্টফোন, UPI ও ভিডিও কল শেখান।"
      }
    }
  ],

  parentMedicineSchedules: [
    {
      id: "med-1",
      title: "Telma-40 (BP) & Glycomet-500 Monthly Strip",
      pharmacy: "Apollo 24x7 Pharmacy (750m)",
      schedule: "Today, 5:30 PM • Assigned to Aarav Kulkarni",
      status: "Scheduled",
      cost: "₹0 Delivery (100% Free Volunteer)"
    },
    {
      id: "med-2",
      title: "Weekly Blood Pressure & Blood Sugar Check",
      pharmacy: "Home Visit by Sister Meenakshi Iyer",
      schedule: "Every Sunday, 10:00 AM",
      status: "Active Recurring",
      cost: "₹0 (Free Community Care)"
    }
  ],

  parentCheckIns: [
    {
      id: "chk-1",
      volunteer: "Aarav Kulkarni (NSS Volunteer)",
      task: "Delivered Eye Drops & Fresh Fruits from Local Market",
      time: "Yesterday, 6:15 PM",
      otpVerified: "OTP #4912 Verified at Door",
      note: "Uncle & Aunty both doing well. Placed medicines in weekly organizer."
    },
    {
      id: "chk-2",
      volunteer: "Sister Meenakshi Iyer (Retired Nurse)",
      task: "Routine BP & Pulse Oximeter Wellness Check",
      time: "15 Nov 2026, 10:30 AM",
      otpVerified: "OTP #8204 Verified at Door",
      note: "BP: 124/80 mmHg (Normal), SpO2: 98%. Advised regular evening walk."
    }
  ],

  initialBookings: [
    {
      bookingId: "HH-9482",
      helperId: "h-101",
      helperName: "Aarav Kulkarni",
      helperRole: "NSS Student Volunteer • Medicine Runner",
      categoryLabel: "Senior Citizen Care",
      verifiedId: "Aadhaar & College NSS KYC",
      distanceText: "650m",
      priceText: "100% FREE",
      isFree: true,
      otp: "4829",
      otpVerified: false,
      step: 2,
      familyShared: true,
      note: "Urgent BP medicine strip from Apollo Pharmacy",
      messages: [
        { sender: "helper", text: "Namaste! Apollo Pharmacy se BP medicine pick kar li hai. 4 mins me gate pe pahunch raha hoon." }
      ],
      createdAt: "Just now"
    }
  ]
};

function getLocalizedField(field, lang) {
  if (!field) return "";
  if (typeof field === "string") return field;
  return field[lang] || field.en || "";
}
