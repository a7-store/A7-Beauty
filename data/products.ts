import { Product } from '../types/product';

export const PRODUCTS: Product[] = [
  {
    id: 'fasel-tee-black',
    nameEn: 'FASEL "DIFFERENT BY NATURE" Heavyweight Oversized Tee - Onyx Black',
    nameAr: 'تيشيرت فاصل أوفرسايز ثقيل DIFFERENT BY NATURE - أسود',
    slug: 'different-by-nature-oversized-tee-black',
    price: 850,
    originalPrice: 1050,
    category: 'tees',
    categoryAr: 'تيشيرتات',
    isNewArrival: true,
    isBestSeller: true,
    featured: true,
    images: [
      'img/products/black_tee_front.jpg',
      'img/products/black_tee_back.jpg',
      'img/products/tee_black_chest.jpg',
      'img/products/tee_black_print.jpg'
    ],
    colors: [
      { name: 'Onyx Black', nameAr: 'أسود فحمي', hex: '#0a0a0c' },
      { name: 'Chalk White', nameAr: 'أوف وايت', hex: '#f0ede6' },
      { name: 'Charcoal', nameAr: 'رمادي غامق', hex: '#343438' }
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    descriptionAr: 'تيشيرت أوفرسايز بقطن مصري ثقيل 280 GSM. شعار فاصل مطبوع بحجم دقيق على الصدر وطباعة فوتوغرافية مع كتابة DIFFERENT BY NATURE وإحداثيات العلامة التجارية على الظهر.',
    descriptionEn: 'Heavyweight 280 GSM 100% Egyptian cotton oversized tee. Minimal chest FASEL logo and high-density back print with "DIFFERENT BY NATURE" signature seal.',
    materialAr: '100% قطن مصري فاخر 280 GSM سنجل جيرسي ثقيل',
    materialEn: '100% Combed Egyptian Cotton Heavy Jersey 280 GSM',
    careAr: 'غسيل بمياه باردة مقلوب على الظهر، الكي من الداخل فقط للحفاظ على الطباعة.',
    careEn: 'Cold machine wash inside out. Warm iron inside out. Do not iron over direct print.',
    inStock: true,
    rating: 4.9,
    reviewsCount: 54,
    reviews: [
      {
        id: 'rev-1',
        userName: 'عمر التميمي',
        rating: 5,
        date: '٢٨ أغسطس ٢٠٢٦',
        commentAr: 'الخامة بجد تقيلة ومحترمة جداً 280 GSM! قَصّة الأوفرسايز مظبوطة والطباعة على الظهر فخمة.',
        commentEn: 'Insane quality! The 280 GSM fabric feels premium and the back print looks insane.',
        verified: true
      }
    ]
  },
  {
    id: 'fasel-tee-offwhite',
    nameEn: 'FASEL "DIFFERENT BY NATURE" Heavyweight Oversized Tee - Off White',
    nameAr: 'تيشيرت فاصل أوفرسايز ثقيل DIFFERENT BY NATURE - أوف وايت',
    slug: 'different-by-nature-oversized-tee-offwhite',
    price: 850,
    originalPrice: 1050,
    category: 'tees',
    categoryAr: 'تيشيرتات',
    isNewArrival: true,
    isBestSeller: true,
    featured: true,
    images: [
      'img/products/white_tee_front.jpg',
      'img/products/white_tee_back.jpg',
      'img/products/tee_white_chest.jpg',
      'img/products/tee_white_print.jpg'
    ],
    colors: [
      { name: 'Chalk White', nameAr: 'أوف وايت', hex: '#f0ede6' },
      { name: 'Onyx Black', nameAr: 'أسود فحمي', hex: '#0a0a0c' }
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    descriptionAr: 'تيشيرت أوفرسايز بلون أوف وايت فاخر وخامة قطن مصري ثقيلة 280 GSM. طباعة سيليكون عالية الجودة بشعار FASEL ورسالة DIFFERENT BY NATURE على الظهر.',
    descriptionEn: 'High-density 280 GSM Egyptian cotton oversized tee in raw off-white. Features drop-shoulder street fit and iconic back print.',
    materialAr: '100% قطن مصري فاخر 280 GSM سنجل جيرسي ثقيل',
    materialEn: '100% Combed Egyptian Cotton Heavy Jersey 280 GSM',
    careAr: 'غسيل بماء بارد، يفضل الكي من الناحية الخلفية للحفاظ على الطباعة.',
    careEn: 'Machine wash cold inside out. Do not iron over direct print.',
    inStock: true,
    rating: 5.0,
    reviewsCount: 41
  },
  {
    id: 'fasel-tee-charcoal',
    nameEn: 'FASEL Minimal Heavyweight Oversized Tee - Charcoal Grey',
    nameAr: 'تيشيرت فاصل أوفرسايز ثقيل مينيمل - رمادي غامق',
    slug: 'minimal-heavyweight-oversized-tee-charcoal',
    price: 850,
    originalPrice: 1050,
    category: 'tees',
    categoryAr: 'تيشيرتات',
    isNewArrival: true,
    isBestSeller: false,
    featured: true,
    images: [
      'img/products/charcoal_tee_front.jpg',
      'img/products/charcoal_tee_back.jpg'
    ],
    colors: [
      { name: 'Charcoal Grey', nameAr: 'رمادي شاركول', hex: '#3a3a40' }
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    descriptionAr: 'تيشيرت أوفرسايز بلون رمادي شاركول مميز. قطن مصري ثقيل 280 GSM وقَصّة أكتاف مائلة مريحة للمظهر الحضري.',
    descriptionEn: '280 GSM Egyptian cotton oversized tee in charcoal grey wash with drop shoulder aesthetics.',
    materialAr: '100% قطن مصري فاخر 280 GSM',
    materialEn: '100% Combed Egyptian Cotton Heavy Jersey 280 GSM',
    careAr: 'غسيل بماء بارد، يمنع المبيضات.',
    careEn: 'Cold machine wash inside out.',
    inStock: true,
    rating: 4.8,
    reviewsCount: 19
  },
  {
    id: 'fasel-hoodie-black',
    nameEn: 'FASEL 450GSM Heavyweight Milton Oversized Hoodie - Acid Black',
    nameAr: 'هودي فاصل ميلتون ثقيل 450GSM أوفرسايز - أسود أسيد',
    slug: 'heavyweight-milton-hoodie-acid-black',
    price: 1450,
    originalPrice: 1750,
    category: 'hoodies',
    categoryAr: 'هوديز',
    isNewArrival: true,
    isBestSeller: true,
    featured: true,
    images: [
      'img/products/black_hoodie_full.jpg',
      'img/products/black_hoodie_street_front.jpg',
      'img/products/black_hoodie_street_back.jpg',
      'img/products/hoodie_detail.jpg'
    ],
    colors: [
      { name: 'Acid Washed Black', nameAr: 'أسود مغسول أسيد', hex: '#18181c' },
      { name: 'Raw Cream', nameAr: 'أوف وايت', hex: '#f2f0eb' }
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    descriptionAr: 'هودي أوفرسايز بوزن 450 GSM من خامة الميلتون الثقيلة الممتازة. غسيل أسيد راقي مع غطاء رأس مزدوج الطبقات وشعار فاصل الدقيق على الصدر.',
    descriptionEn: 'Heavyweight 450 GSM 100% Egyptian cotton oversized fleece hoodie in vintage acid black wash.',
    materialAr: '100% قطن مصري 450 GSM ميلتون مشطوف دافئ',
    materialEn: '100% Egyptian Cotton, 450 GSM Heavy Fleece',
    careAr: 'غسيل منفصل بمياه باردة، يُمنع استخدام المبيضات.',
    careEn: 'Cold machine wash separately. Tumble dry low.',
    inStock: true,
    rating: 4.9,
    reviewsCount: 68
  },
  {
    id: 'fasel-hoodie-cream',
    nameEn: 'FASEL 450GSM Heavyweight Milton Oversized Hoodie - Raw Cream',
    nameAr: 'هودي فاصل ميلتون ثقيل 450GSM أوفرسايز - أوف وايت كريمي',
    slug: 'heavyweight-milton-hoodie-raw-cream',
    price: 1450,
    originalPrice: 1750,
    category: 'hoodies',
    categoryAr: 'هوديز',
    isNewArrival: true,
    isBestSeller: true,
    featured: true,
    images: [
      'img/products/cream_hoodie_front.jpg',
      'img/products/cream_hoodie_back.jpg'
    ],
    colors: [
      { name: 'Raw Cream', nameAr: 'أوف وايت', hex: '#f2f0eb' },
      { name: 'Acid Washed Black', nameAr: 'أسود أسيد', hex: '#18181c' }
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    descriptionAr: 'هودي كريمي أوفرسايز بخامة ميلتون ثقيلة 450 GSM. مظهر فخم ودبوس فاصل المعدني مع بطانة ناعمة ومريحة.',
    descriptionEn: 'Heavyweight 450 GSM fleece hoodie in raw cream off-white tone.',
    materialAr: '100% قطن مصري 450 GSM ميلتون دافئ',
    materialEn: '100% Egyptian Cotton 450 GSM Fleece',
    careAr: 'غسيل بماء بارد مع ألوان مماثلة.',
    careEn: 'Machine wash cold with like colors.',
    inStock: true,
    rating: 5.0,
    reviewsCount: 32
  },
  {
    id: 'fasel-hoodie-grey',
    nameEn: 'FASEL 450GSM Heavyweight Milton Oversized Hoodie - Melange Grey',
    nameAr: 'هودي فاصل ميلتون ثقيل 450GSM أوفرسايز - رمادي ميلانج',
    slug: 'heavyweight-milton-hoodie-melange-grey',
    price: 1450,
    originalPrice: 1750,
    category: 'hoodies',
    categoryAr: 'هوديز',
    isNewArrival: true,
    isBestSeller: false,
    featured: true,
    images: [
      'img/products/grey_hoodie_front.jpg'
    ],
    colors: [
      { name: 'Melange Grey', nameAr: 'رمادي ميلانج', hex: '#bbb9b5' }
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    descriptionAr: 'هودي رمادي ميلانج بقَصّة الشارع المريحة، خامة 450 GSM قطن مصري دافئ.',
    descriptionEn: 'Melange grey 450 GSM heavyweight fleece hoodie.',
    materialAr: '100% قطن مصري 450 GSM',
    materialEn: '100% Egyptian Cotton 450 GSM Fleece',
    careAr: 'غسيل بمياه باردة.',
    careEn: 'Cold wash recommended.',
    inStock: true,
    rating: 4.8,
    reviewsCount: 15
  },
  {
    id: 'fasel-jacket-zip',
    nameEn: 'FASEL High-Neck Tactical Zip Jacket - Pitch Black',
    nameAr: 'جاكيت فاصل تاكتيكال هاي نِك بسوستة - أسود',
    slug: 'tactical-high-neck-zip-jacket-black',
    price: 1750,
    originalPrice: 2100,
    category: 'jackets',
    categoryAr: 'جواكت',
    isNewArrival: true,
    isBestSeller: true,
    featured: true,
    images: [
      'img/products/black_jacket_front.jpg',
      'img/products/black_jacket_zip.jpg',
      'img/products/hem_tag.jpg'
    ],
    colors: [
      { name: 'Pitch Black', nameAr: 'أسود مطلق', hex: '#0a0a0c' }
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    descriptionAr: 'جاكيت عالي الياقة (High-Neck) بسوستة معدنية ثقيلة وشعار FASEL الفضي المطرز. مقاوم للهواء ومناسب لأجواء الشارع.',
    descriptionEn: 'High-neck tactical full zip jacket with custom metal hardware and embroidered silver brand logo.',
    materialAr: 'خامة مقاومة للرياح والأمطار مع بطانة قطنية ناعمة',
    materialEn: 'Windproof Shell with Breathable Cotton Lining',
    careAr: 'تنظيف جاف أو غسيل بارد خفيف.',
    careEn: 'Dry clean or delicate cold wash.',
    inStock: true,
    rating: 5.0,
    reviewsCount: 29
  },
  {
    id: 'fasel-cargo-black',
    nameEn: 'FASEL Tactical Washed Baggy Cargo Pants - Washed Black',
    nameAr: 'بنطلون كارجو تاكتيكال باجي - أسود مغسول',
    slug: 'tactical-washed-baggy-cargo-pants-black',
    price: 1250,
    originalPrice: 1500,
    category: 'pants',
    categoryAr: 'بناطيل كارجو',
    isNewArrival: true,
    isBestSeller: true,
    featured: true,
    images: [
      'img/products/cargo_black_pocket.jpg',
      'img/products/cargo_black_waist.jpg',
      'img/products/black_tee_washed_front.jpg'
    ],
    colors: [
      { name: 'Washed Black', nameAr: 'أسود مغسول', hex: '#222226' },
      { name: 'Military Olive', nameAr: 'زيتي عسكري', hex: '#3d4233' },
      { name: 'Raw Cream', nameAr: 'أوف وايت', hex: '#e8e6df' }
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    descriptionAr: 'بنطلون كارجو تاكتيكال بقَصّة باجي أوفرسايز. مزود بجيوب جانبية كبيرة مطرزة بشعار فاصل، وزر معدني مخصص وشريط FASEL على الخصر.',
    descriptionEn: 'Urban tactical baggy cargo pants with custom FASEL pocket embroidery, metallic brand button, and vintage wash finish.',
    materialAr: 'جبردين قطن مصري ثقيل 98% قطن 2% ليكرا مرن',
    materialEn: 'Heavy Egyptian Cotton Gabardine with 2% Elastane Flex',
    careAr: 'غسيل مقلوب بالماء البارد، الكي عند الحاجة.',
    careEn: 'Wash inside out with cold water. Tumble dry medium.',
    inStock: true,
    rating: 4.9,
    reviewsCount: 39
  },
  {
    id: 'fasel-cargo-olive',
    nameEn: 'FASEL Tactical Washed Baggy Cargo Pants - Military Olive',
    nameAr: 'بنطلون كارجو تاكتيكال باجي - زيتي عسكري',
    slug: 'tactical-washed-baggy-cargo-pants-olive',
    price: 1250,
    originalPrice: 1500,
    category: 'pants',
    categoryAr: 'بناطيل كارجو',
    isNewArrival: true,
    isBestSeller: true,
    featured: true,
    images: [
      'img/products/white_tee_olive_front.jpg',
      'img/products/white_tee_olive_back.jpg'
    ],
    colors: [
      { name: 'Military Olive', nameAr: 'زيتي عسكري', hex: '#3d4233' },
      { name: 'Washed Black', nameAr: 'أسود مغسول', hex: '#222226' }
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    descriptionAr: 'بنطلون كارجو تاكتيكال بلون زيتي عسكري فاخر. جيب كارجو جانبي مع شارة فاصل القماشية وقَصّة باجي مريحة.',
    descriptionEn: 'Military olive tactical cargo pants in baggy relaxed fit.',
    materialAr: 'جبردين قطن مصري ثقيل 98% قطن 2% ليكرا',
    materialEn: 'Heavy Egyptian Cotton Gabardine',
    careAr: 'غسيل بماء بارد مقلوب.',
    careEn: 'Machine wash cold inside out.',
    inStock: true,
    rating: 4.9,
    reviewsCount: 24
  },
  {
    id: 'fasel-cargo-offwhite',
    nameEn: 'FASEL Tactical Washed Baggy Cargo Pants - Raw Cream',
    nameAr: 'بنطلون كارجو تاكتيكال باجي - أوف وايت كريمي',
    slug: 'tactical-washed-baggy-cargo-pants-cream',
    price: 1250,
    originalPrice: 1500,
    category: 'pants',
    categoryAr: 'بناطيل كارجو',
    isNewArrival: true,
    isBestSeller: false,
    featured: true,
    images: [
      'img/products/pocket_detail.jpg',
      'img/products/sitting_model.jpg'
    ],
    colors: [
      { name: 'Raw Cream', nameAr: 'أوف وايت', hex: '#e8e6df' }
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    descriptionAr: 'بنطلون كارجو أوف وايت بتفاصيل الجيوب التاكتيكال وقَصّة باجي أوفرسايز.',
    descriptionEn: 'Raw cream off-white tactical cargo pants.',
    materialAr: 'جبردين قطن مصري ثقيل 98% قطن 2% ليكرا',
    materialEn: 'Heavy Egyptian Cotton Gabardine',
    careAr: 'غسيل بماء بارد.',
    careEn: 'Machine wash cold.',
    inStock: true,
    rating: 4.8,
    reviewsCount: 27
  },
  {
    id: 'fasel-cap-black',
    nameEn: 'FASEL Signature Embroidered Dad Cap - Stealth Black',
    nameAr: 'كاب فاصل مطرز ستايل الشارع - أسود',
    slug: 'signature-embroidered-dad-cap-black',
    price: 450,
    originalPrice: 600,
    category: 'accessories',
    categoryAr: 'إكسسوارات',
    isNewArrival: true,
    isBestSeller: true,
    featured: true,
    images: [
      'img/products/cap_black.jpg'
    ],
    colors: [
      { name: 'Stealth Black', nameAr: 'أسود ستيلث', hex: '#0a0a0c' }
    ],
    sizes: ['M'],
    descriptionAr: 'كاب قطني عالي الكثافة بشعار FASEL الأبيض المطرز بارزاً على الأمام، مع إبزيم معدني خلفي محفور قابل للتعديل.',
    descriptionEn: '100% Heavy Twill Cotton Cap with 3D embroidered FASEL logo and adjustable custom metal strap.',
    materialAr: '100% تويل قطن ثقيل عالي التحمل',
    materialEn: '100% Heavyweight Cotton Twill',
    careAr: 'تنظيف بقطعة قماش رطبة.',
    careEn: 'Wipe clean with damp cloth.',
    inStock: true,
    rating: 5.0,
    reviewsCount: 36
  },
  {
    id: 'fasel-beanie-black',
    nameEn: 'FASEL Minimal Ribbed Beanie - Onyx Black',
    nameAr: 'آيس كاب / بيني فاصل مضلع - أسود',
    slug: 'minimal-ribbed-beanie-black',
    price: 400,
    originalPrice: 550,
    category: 'accessories',
    categoryAr: 'إكسسوارات',
    isNewArrival: true,
    isBestSeller: true,
    featured: true,
    images: [
      'img/products/beanie_black.jpg'
    ],
    colors: [
      { name: 'Onyx Black', nameAr: 'أسود فحمي', hex: '#0a0a0c' }
    ],
    sizes: ['M'],
    descriptionAr: 'آيس كاب (Beanie) خامة صوف مضلعة ثقيلة ودافئة مع شارة فاصل القماشية المطرزة.',
    descriptionEn: 'Heavyweight ribbed knit beanie with woven FASEL label tag.',
    materialAr: 'أكريليك مصوف ثقيل ناعم ودافئ 100%',
    materialEn: '100% Premium Soft Knit Acrylic',
    careAr: 'غسيل يدوي بمياه باردة.',
    careEn: 'Hand wash cold.',
    inStock: true,
    rating: 4.9,
    reviewsCount: 22
  }
];
