import { Product } from '../types/product';

export const PRODUCTS: Product[] = [
  {
    id: 'fasel-cairo-hoodie-01',
    nameEn: 'FASEL Cairo Oversized Heavy Hoodie',
    nameAr: 'هودي كايرو أوفرسايز ثقيل - فاصل',
    slug: 'cairo-oversized-heavy-hoodie',
    price: 1450,
    originalPrice: 1750,
    category: 'hoodies',
    categoryAr: 'هوديز',
    isNewArrival: true,
    isBestSeller: true,
    featured: true,
    images: [
      'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1509967419530-da38b4704bc6?auto=format&fit=crop&w=1000&q=85'
    ],
    colors: [
      { name: 'Pure Onyx', nameAr: 'أسود فحمي', hex: '#0a0a0c' },
      { name: 'Concrete Grey', nameAr: 'رمادي خرساني', hex: '#3a3a42' },
      { name: 'Raw Olive', nameAr: 'زيتي غامق', hex: '#2b3027' }
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    descriptionAr: 'هودي أوفرسايز مصنوع من قطن مصري 100% ميلتون ثقيل (450 GSM). تصميم عصري ببطانة دافئة وقَصّة فاصل المميزة. قطعة أساسية للفصل عن العادي في الشارع المصري.',
    descriptionEn: 'Heavyweight 450 GSM 100% Egyptian cotton oversized hoodie. Signature FASEL cut with brushed inner fleece and reinforced double-stitched hood.',
    materialAr: '100% قطن مصري 450 GSM ميلتون مشطوف من الداخل',
    materialEn: '100% Egyptian Cotton, 450 GSM Heavy Fleece',
    careAr: 'غسيل بمياه باردة مع ألوان مماثلة، يُمنع استخدام المبيضات، الكي على درجة حرارة متوسطة من الداخل.',
    careEn: 'Cold machine wash with like colors. Do not bleach. Tumble dry low. Warm iron inside out.',
    inStock: true,
    rating: 4.9,
    reviewsCount: 48,
    reviews: [
      {
        id: 'rev-1',
        userName: 'عمر التميمي',
        rating: 5,
        date: '٢٤ أغسطس ٢٠٢٦',
        commentAr: 'الخامة بجد تقيلة ومحترمة جداً! التقفيل والقصة الأوفرسايز مظبوطة بالملي. عاش فاصل 🔥',
        commentEn: 'Insane quality! The 450 GSM fabric feels premium and the oversized fit is spot on.',
        verified: true
      },
      {
        id: 'rev-2',
        userName: 'كريم زكي',
        rating: 5,
        date: '١٨ أغسطس ٢٠٢٦',
        commentAr: 'وصلني في القاهرة خلال أقل من ٢٤ ساعة. الدفع عند الاستلام والتغليف يفتح النفس.',
        commentEn: 'Delivered to Cairo in less than 24 hours. Great packaging and hassle-free COD.',
        verified: true
      }
    ]
  },
  {
    id: 'fasel-district-tee-02',
    nameEn: 'District 01 Heavyweight Oversized Tee',
    nameAr: 'تيشيرت ديستريكت 01 أوفرسايز ثقيل',
    slug: 'district-01-heavyweight-tee',
    price: 690,
    originalPrice: 850,
    category: 'tees',
    categoryAr: 'تيشيرتات',
    isNewArrival: true,
    isBestSeller: true,
    featured: true,
    images: [
      'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&w=1000&q=85'
    ],
    colors: [
      { name: 'Obsidian Black', nameAr: 'أسود مط', hex: '#111115' },
      { name: 'Chalk White', nameAr: 'أبيض طباشيري', hex: '#f0f0ee' },
      { name: 'Washer Slate', nameAr: 'رمادي مغسول', hex: '#484950' }
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    descriptionAr: 'تيشيرت أوفرسايز بخامة قطن مصري ممشط 260 GSM. طباعة سيليكون بارزة لشعار فاصل على الصدر والظهر، ياقة متينة مقاومة للتمدد.',
    descriptionEn: '260 GSM 100% Combed Egyptian Cotton oversized tee. Features raised high-density silicone logo print and reinforced drop-shoulder design.',
    materialAr: '100% قطن مصري ممشط 260 GSM سنجل جيرسي ثقيل',
    materialEn: '100% Combed Cotton Heavy Jersey 260 GSM',
    careAr: 'غسيل بماء بارد، يفضل الكي من الناحية الخلفية للحفاظ على الطباعة.',
    careEn: 'Machine wash cold inside out. Do not iron over direct print.',
    inStock: true,
    rating: 4.8,
    reviewsCount: 62,
    reviews: [
      {
        id: 'rev-3',
        userName: 'سارة خالد',
        rating: 5,
        date: '١٥ أغسطس ٢٠٢٦',
        commentAr: 'القصة على الجسم خطيرة ووفية لمفهوم الشارع المصري بدون مبالغة. حبيت!',
        commentEn: 'Absolute masterpiece. The drop-shoulder cut is super flattering.',
        verified: true
      }
    ]
  },
  {
    id: 'fasel-tactical-cargo-03',
    nameEn: 'Tactical Urban Cargo Pants - Pure Black',
    nameAr: 'بنطلون كارجو تاكتيكال أسود - فاصل',
    slug: 'tactical-urban-cargo-pants',
    price: 1250,
    originalPrice: 1500,
    category: 'pants',
    categoryAr: 'بناطيل',
    isNewArrival: false,
    isBestSeller: true,
    featured: true,
    images: [
      'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1517445312882-bc9910d016b7?auto=format&fit=crop&w=1000&q=85'
    ],
    colors: [
      { name: 'Midnight Black', nameAr: 'أسود ليلي', hex: '#0d0d10' },
      { name: 'Desert Sand', nameAr: 'بيج صحراوي', hex: '#8a7e6b' }
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    descriptionAr: 'بنطلون كارجو عصري بتصميم عسكري بأكثر من 6 جيوب ورباط سفلي قابل للتعديل لتغيير القَصّة من مستقيمة لستريت إلى تابريد.',
    descriptionEn: 'Urban tactical cargo pants engineered with 6 functional pockets, heavy-duty zippers, and adjustable drawstring cuffs for customizable styling.',
    materialAr: 'خامة جبردين مصري ثقيل متين مقاوم للتآكل 98% قطن 2% ليكرا',
    materialEn: 'Heavy Egyptian Cotton Gabardine with 2% Elastane Flex',
    careAr: 'غسيل مقلوب بالماء البارد، الكي عند الحاجة.',
    careEn: 'Wash inside out with cold water. Tumble dry medium.',
    inStock: true,
    rating: 4.9,
    reviewsCount: 39
  },
  {
    id: 'fasel-noise-zipup-04',
    nameEn: 'Noise Heavyweight Zip-Up Hoodie',
    nameAr: 'سويت شيرت نويز بسوستة - فاصل',
    slug: 'noise-heavyweight-zip-up',
    price: 1550,
    originalPrice: 1850,
    category: 'sweatshirts',
    categoryAr: 'سويت شيرت',
    isNewArrival: true,
    isBestSeller: false,
    featured: true,
    images: [
      'https://images.unsplash.com/photo-1548883354-7622d03aca27?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=1000&q=85'
    ],
    colors: [
      { name: 'Acid Washed Charcoal', nameAr: 'رمادي أسيد', hex: '#26262d' },
      { name: 'Pitch Black', nameAr: 'أسود مطلق', hex: '#09090b' }
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    descriptionAr: 'جاكيت بسوستة معدنية ثنائية YKK وسويت شيرت ببطانة ثقيلة 480 GSM. غسيل أسيد مميز يعطي انطباعاً فريداً لكل قطعة.',
    descriptionEn: '480 GSM acid-washed full zip hoodie featuring custom YKK 2-way metallic zipper and double-layered ribbed waist.',
    materialAr: '100% قطن مصري غسيل أسيد 480 GSM',
    materialEn: '100% Egyptian Cotton Acid Wash 480 GSM',
    careAr: 'غسيل منفصل أول مرة، يمنع الكي المباشر على المعدن.',
    careEn: 'Wash separately on first wash. Cold wash recommended.',
    inStock: true,
    rating: 5.0,
    reviewsCount: 19
  },
  {
    id: 'fasel-desert-bomber-05',
    nameEn: 'Desert Storm Padded Bomber Jacket',
    nameAr: 'جاكيت بومبر ديزرت ستورم - فاصل',
    slug: 'desert-storm-padded-bomber',
    price: 1950,
    originalPrice: 2400,
    category: 'jackets',
    categoryAr: 'جواكت',
    isNewArrival: true,
    isBestSeller: true,
    featured: true,
    images: [
      'https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1516257984-b1b4d707412e?auto=format&fit=crop&w=1000&q=85'
    ],
    colors: [
      { name: 'Matte Stealth Black', nameAr: 'أسود ستيلث', hex: '#131317' },
      { name: 'Urban Sage', nameAr: 'زيتي عصري', hex: '#373f36' }
    ],
    sizes: ['M', 'L', 'XL', 'XXL'],
    descriptionAr: 'جاكيت بومبر تقيل معالج مقاوم للماء والهواء. مبطن حرارياً، مزود بجيب الذراع التاكتيكال وشعار فاصل المعدني.',
    descriptionEn: 'Weatherproof padded bomber jacket with metallic brand bar badge, utility sleeve pocket, and storm-proof ribbing.',
    materialAr: 'نايلون عالي الكثافة مقاوم للماء + بطانة حرارية بوليستر 100%',
    materialEn: 'High-density Water-resistant Nylon shell, Thermal Poly-fill',
    careAr: 'تنظيف جاف فقط.',
    careEn: 'Dry clean recommended.',
    inStock: true,
    rating: 4.9,
    reviewsCount: 31
  },
  {
    id: 'fasel-nightshift-crewneck-06',
    nameEn: 'Zamalek Night Shift Crewneck',
    nameAr: 'كرو نك الزمالك نايت شيفت',
    slug: 'zamalek-night-shift-crewneck',
    price: 1100,
    originalPrice: 1350,
    category: 'sweatshirts',
    categoryAr: 'سويت شيرت',
    isNewArrival: false,
    isBestSeller: true,
    featured: false,
    images: [
      'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1509967419530-da38b4704bc6?auto=format&fit=crop&w=1000&q=85'
    ],
    colors: [
      { name: 'Charcoal Black', nameAr: 'أسود رمادي', hex: '#1c1c22' },
      { name: 'Off White', nameAr: 'أوف وايت', hex: '#eae8e1' }
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    descriptionAr: 'سويت شيرت كرو نك بياقة دائرية مريحة، قَصّة مستقيمة واسعة بدون هودي. مناسب للارتداء اليومي تحت الجواكت أو بمفرده.',
    descriptionEn: 'Relaxed fit crewneck sweatshirt without hood. Minimalist streetwear tailored for daily layering.',
    materialAr: '80% قطن مصري 20% بوليستر عالي الجودة 380 GSM',
    materialEn: '80% Egyptian Cotton 20% Poly 380 GSM',
    careAr: 'غسيل بماء بارد.',
    careEn: 'Machine wash cold inside out.',
    inStock: true,
    rating: 4.7,
    reviewsCount: 27
  }
];
