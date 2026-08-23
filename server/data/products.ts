import type { ProductItem, CouponCode, ShippingMethod } from '~/types';

export const PRODUCTS_DATA: ProductItem[] = [
  {
    id: 'prod-001',
    slug: 'chawan-kuro-raku-tea-bowl',
    name: 'Kuro-Raku Black Tea Bowl',
    kanjiName: '黒楽茶碗',
    category: 'tea-ware',
    priceUsd: 260,
    originalPriceUsd: 290,
    badge: 'Masterpiece',
    isFeatured: true,
    shortDescription: 'Hand-carved and fast-fired in an open kiln at 1,200°C. Finished with volcanic mineral black glaze.',
    story: 'Formed entirely by the sensitive palms of 6th-generation potter Kenzo Ogata in Kyoto. The bowl undergoes the legendary Raku technique—extracted glowing red-hot directly from the kiln into natural pine needles to create an intimate tactile texture and rich thermal warmth.',
    clayType: 'Kyoto Red Sandstone Clay',
    glazeTechnique: 'Kuro-Raku Charcoal Glaze',
    kilnType: 'Raku Fast-cool',
    firingHours: 14,
    firingTempCelsius: 1200,
    dimensions: {
      diameterCm: 11.8,
      heightCm: 8.4,
      weightGrams: 320,
      capacityMl: 380
    },
    artisan: {
      name: 'Kenzo Ogata',
      kanji: '緒方 研三',
      region: 'Kyoto',
      prefecture: 'Kyoto Prefecture',
      experienceYears: 42,
      philosophy: 'The bowl is not complete until it rests gently in the hands of the drinker.',
      avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&auto=format&fit=crop&q=80'
    },
    inStock: 4,
    images: {
      hero: 'https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=1000&auto=format&fit=crop&q=85',
      detail: 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?w=1000&auto=format&fit=crop&q=85',
      lifestyle: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=1000&auto=format&fit=crop&q=85',
      alt: 'Handcrafted Kuro-Raku Black Tea Bowl'
    },
    features: [
      'Hand-pinched & hand-carved (Tezukune method)',
      'Extremely high heat retention for ceremonial matcha',
      'Smoothly contoured rim for a serene tea sipping experience',
      'Accompanied by a signed Paulownia wood box (Kiribako)'
    ],
    careInstructions: [
      'Rinse thoroughly with warm water before initial use',
      'Do not use dishwashers, harsh soaps, or abrasive scrubbers',
      'Allow to dry completely in open air before storing'
    ],
    reviewsCount: 38,
    rating: 4.9
  },
  {
    id: 'prod-002',
    slug: 'ara-artisanal-stoneware-vase',
    name: 'ARA Natural Ash Glaze Vase',
    kanjiName: '荒土自然釉花器',
    category: 'vases-vessels',
    priceUsd: 180,
    badge: 'Limited Edition',
    isFeatured: true,
    shortDescription: 'Unfinished raw stoneware with organic pine wood ash deposition and wabi-sabi silhouette.',
    story: 'Fired over 7 continuous days inside an authentic Anagama hill kiln in Shigaraki. Falling wood embers melt organically onto the coarse stoneware clay, creating a natural amber glass dripping effect with no artificial glaze applied.',
    clayType: 'Shigaraki Granular Clay',
    glazeTechnique: 'Natural Wood-Ash Vitrification (Yakishime)',
    kilnType: 'Wood-fired Anagama',
    firingHours: 168,
    firingTempCelsius: 1320,
    dimensions: {
      diameterCm: 16.5,
      heightCm: 24.0,
      weightGrams: 1450
    },
    artisan: {
      name: 'Elena Rossi & Master Takumi',
      kanji: '匠 栄治',
      region: 'Shigaraki',
      prefecture: 'Shiga Prefecture',
      experienceYears: 35,
      philosophy: 'We submit the clay to the wood and flame; nature dictates the ultimate finish.',
      avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80'
    },
    inStock: 6,
    images: {
      hero: 'https://images.unsplash.com/photo-1581783342308-f792dbdd27c5?w=1000&auto=format&fit=crop&q=85',
      detail: 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?w=1000&auto=format&fit=crop&q=85',
      lifestyle: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1000&auto=format&fit=crop&q=85',
      alt: 'ARA Natural Ash Glaze Stoneware Vase'
    },
    features: [
      '100% natural wood-fired surface without synthetic chemicals',
      'Heavy weighted base for floral branches and ikebana stems',
      'Water-tight vitrified ceramic interior'
    ],
    careInstructions: [
      'Wipe clean with a damp microfiber cloth',
      'Never freeze with water inside'
    ],
    reviewsCount: 31,
    rating: 4.8
  },
  {
    id: 'prod-003',
    slug: 'hasami-porcelain-tea-pot-set',
    name: 'Hasami Matte Celadon Kyusu Teapot',
    kanjiName: '波佐見焼青磁急須',
    category: 'tea-ware',
    priceUsd: 145,
    originalPriceUsd: 165,
    badge: 'New Arrival',
    isFeatured: true,
    shortDescription: 'Modern geometry meets 400-year Nagasaki porcelain craft with brass wire handle.',
    story: 'Cast with precision in Hasami using high-purity Amakusa pottery stone blended with soft natural clay. The subtle matte celadon finish pays homage to tranquil morning mists across Mount Aso.',
    clayType: 'Amakusa Crushed Stone Porcelain',
    glazeTechnique: 'Matte Soft Celadon Mist',
    kilnType: 'Gas Reduction',
    firingHours: 22,
    firingTempCelsius: 1280,
    dimensions: {
      diameterCm: 13.0,
      heightCm: 11.5,
      weightGrams: 410,
      capacityMl: 460
    },
    artisan: {
      name: 'Shinji Matsuura',
      kanji: '松浦 慎二',
      region: 'Hasami',
      prefecture: 'Nagasaki Prefecture',
      experienceYears: 28,
      philosophy: 'Clean line discipline combined with everyday functional durability.',
      avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&auto=format&fit=crop&q=80'
    },
    inStock: 9,
    images: {
      hero: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=1000&auto=format&fit=crop&q=85',
      detail: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=1000&auto=format&fit=crop&q=85',
      lifestyle: 'https://images.unsplash.com/photo-1563822249548-9a72b6353cd1?w=1000&auto=format&fit=crop&q=85',
      alt: 'Hasami Matte Celadon Kyusu Teapot'
    },
    features: [
      'Integrated hand-pierced ceramic tea strainer (Sasame mesh)',
      'Removable solid hammered brass overhead handle',
      'Precision drip-free pouring spout'
    ],
    careInstructions: [
      'Hand wash only; remove brass handle before deep cleaning',
      'Dry spout facing downwards'
    ],
    reviewsCount: 45,
    rating: 5.0
  },
  {
    id: 'prod-004',
    slug: 'bizen-tokkuri-sake-flagon-cups',
    name: 'Bizen Fire-Marked Sake Set',
    kanjiName: '備前焼 徳利・ぐい呑み揃え',
    category: 'sake-sets',
    priceUsd: 210,
    badge: 'Masterpiece',
    isFeatured: true,
    shortDescription: 'Unfired Bizen stoneware with reddish Hidasuki rice-straw flame patterns.',
    story: 'Bizen pottery is one of Japan’s Six Ancient Kilns. The sake set is wrapped in salt-soaked rice straw before entering the kiln, producing vivid scarlet vapor trails (Hidasuki) that bring out the aromatic floral nuances of premium junmai daiginjo.',
    clayType: 'Hiyose Iron-Rich Rice-Field Clay',
    glazeTechnique: 'Hidasuki Straw Vapor Painting',
    kilnType: 'Wood-fired Anagama',
    firingHours: 240,
    firingTempCelsius: 1260,
    dimensions: {
      diameterCm: 8.5,
      heightCm: 14.2,
      weightGrams: 360,
      capacityMl: 280
    },
    artisan: {
      name: 'Tatsuo Kaneshige',
      kanji: '金重 辰夫',
      region: 'Bizen',
      prefecture: 'Okayama Prefecture',
      experienceYears: 48,
      philosophy: 'Clay nurtured beneath ancient rice paddies, awakened by twelve days of red pine fire.',
      avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&auto=format&fit=crop&q=80'
    },
    inStock: 5,
    images: {
      hero: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=1000&auto=format&fit=crop&q=85',
      detail: 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?w=1000&auto=format&fit=crop&q=85',
      lifestyle: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=1000&auto=format&fit=crop&q=85',
      alt: 'Bizen Fire-Marked Sake Set'
    },
    features: [
      'Set includes 1 Tokkuri flagon and 2 matching Guinomi sake cups',
      'Micro-porosity softens alcohol acidity for enhanced sweetness',
      'Each piece exhibits an utterly unrepeatable flame pattern'
    ],
    careInstructions: [
      'Warm gently in hot water bath (Yukan) for warm sake serving',
      'Allow natural patina to develop over years of use'
    ],
    reviewsCount: 22,
    rating: 4.9
  },
  {
    id: 'prod-005',
    slug: 'mino-yaki-shino-serving-platter',
    name: 'Mino-Yaki Snow Shino Platter',
    kanjiName: '美濃焼 志野大皿',
    category: 'tableware',
    priceUsd: 135,
    badge: 'Rare Clay',
    isFeatured: false,
    shortDescription: 'Thick feldspathic white glaze with pinholes (Yuzuhada) and delicate iron brush strokes.',
    story: 'Shino ware was the first white glaze developed in Japan during the Momoyama period. Its milk-white feldspar crust and soft citrus-peel texture create an exquisite stage for culinary plating.',
    clayType: 'Mogusa White Mountain Clay',
    glazeTechnique: 'Snow Shino Feldspar Glaze',
    kilnType: 'Noborigama Multi-chamber',
    firingHours: 96,
    firingTempCelsius: 1220,
    dimensions: {
      diameterCm: 28.5,
      heightCm: 3.8,
      weightGrams: 890
    },
    artisan: {
      name: 'Hiroshi Kato',
      kanji: '加藤 寛',
      region: 'Tajimi',
      prefecture: 'Gifu Prefecture',
      experienceYears: 30,
      philosophy: 'Glaze that breathes like snowfall over mountain rock.',
      avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&auto=format&fit=crop&q=80'
    },
    inStock: 8,
    images: {
      hero: 'https://images.unsplash.com/photo-1590736969955-71cc94801759?w=1000&auto=format&fit=crop&q=85',
      detail: 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?w=1000&auto=format&fit=crop&q=85',
      lifestyle: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1000&auto=format&fit=crop&q=85',
      alt: 'Mino-Yaki Snow Shino Platter'
    },
    features: [
      'Generous 28.5cm diameter for family sharing or artisan omakase presentation',
      'Signature orange flame blush (Hi-iro) along the base',
      'Food-safe durable porcelain-stoneware hybrid'
    ],
    careInstructions: [
      'Dishwasher safe on delicate cycle, hand wash recommended',
      'Avoid sudden thermal shock from oven to ice water'
    ],
    reviewsCount: 19,
    rating: 4.7
  },
  {
    id: 'prod-006',
    slug: 'tanba-tenmoku-iron-droplet-bowl',
    name: 'Tanba Tenmoku Oil-Spot Bowl',
    kanjiName: '丹波焼 油滴天目茶碗',
    category: 'tea-ware',
    priceUsd: 195,
    badge: 'Limited Edition',
    isFeatured: false,
    shortDescription: 'Iridescent metallic crystalline spots suspended in deep obsidian black iron glaze.',
    story: 'Inspired by ancient Song Dynasty Jian ware, this Tanba ceramic bowl captures micro-crystals of iron oxide that bloom like celestial constellations across the pitch-black surface during rapid reduction cooling.',
    clayType: 'Tanba Iron Silt',
    glazeTechnique: 'Oil-Spot Tenmoku Reduction',
    kilnType: 'Noborigama Multi-chamber',
    firingHours: 48,
    firingTempCelsius: 1300,
    dimensions: {
      diameterCm: 12.4,
      heightCm: 7.2,
      weightGrams: 295,
      capacityMl: 320
    },
    artisan: {
      name: 'Yukihiro Ichino',
      kanji: '市野 幸広',
      region: 'Tamba-Sasayama',
      prefecture: 'Hyogo Prefecture',
      experienceYears: 26,
      philosophy: 'A miniature galaxy in the palm of your hand.',
      avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&auto=format&fit=crop&q=80'
    },
    inStock: 3,
    images: {
      hero: 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?w=1000&auto=format&fit=crop&q=85',
      detail: 'https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=1000&auto=format&fit=crop&q=85',
      lifestyle: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=1000&auto=format&fit=crop&q=85',
      alt: 'Tanba Tenmoku Oil-Spot Bowl'
    },
    features: [
      'Glimmering metallic oil-spot crystals shimmering under sunlight',
      'Slender foot ring (Kodai) carved with master signature',
      'Perfect weight and balance for ceremonial matcha whisking'
    ],
    careInstructions: [
      'Wipe with soft cotton towel',
      'Keep away from metal cutlery to preserve crystal sheen'
    ],
    reviewsCount: 16,
    rating: 5.0
  },
  {
    id: 'prod-007',
    slug: 'tokoname-red-clay-kyusu-wood-fired',
    name: 'Tokoname Unglazed Red Clay Teapot',
    kanjiName: '常滑焼 朱泥急須',
    category: 'tea-ware',
    priceUsd: 160,
    badge: 'Masterpiece',
    isFeatured: false,
    shortDescription: 'Pure iron-rich Shudei clay that enhances green tea sweetness with a carved side handle.',
    story: 'Tokoname in Aichi is the tea vessel capital of Japan. The fine mineral structure of red Shudei clay interacts chemically with green tea tannins, removing bitterness and unlocking deep umami taste.',
    clayType: 'Tokoname Shudei Fine Red Clay',
    glazeTechnique: 'Unglazed Polished Burnishing (Migaki)',
    kilnType: 'Gas Reduction',
    firingHours: 18,
    firingTempCelsius: 1150,
    dimensions: {
      diameterCm: 11.0,
      heightCm: 9.0,
      weightGrams: 260,
      capacityMl: 340
    },
    artisan: {
      name: 'Junzo Shimizu',
      kanji: '清水 純三',
      region: 'Tokoname',
      prefecture: 'Aichi Prefecture',
      experienceYears: 40,
      philosophy: 'The teapot is an acoustic and chemical instrument for tea.',
      avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&auto=format&fit=crop&q=80'
    },
    inStock: 7,
    images: {
      hero: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=1000&auto=format&fit=crop&q=85',
      detail: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=1000&auto=format&fit=crop&q=85',
      lifestyle: 'https://images.unsplash.com/photo-1563822249548-9a72b6353cd1?w=1000&auto=format&fit=crop&q=85',
      alt: 'Tokoname Unglazed Red Clay Teapot'
    },
    features: [
      'Ergonomic Japanese side-handle (Yokode Kyusu)',
      'Hand-drilled ceramic ceramic strainer mesh with 180 micro holes',
      'Silky smooth hand-burnished clay exterior'
    ],
    careInstructions: [
      'Rinse with boiling water only—never use soap',
      'Season exclusively with your favorite green tea cultivar'
    ],
    reviewsCount: 29,
    rating: 4.9
  },
  {
    id: 'prod-008',
    slug: 'echizen-sculptural-crater-vase',
    name: 'Echizen Ash Crater Sculptural Vessel',
    kanjiName: '越前焼 灰被り造形花器',
    category: 'sculptural',
    priceUsd: 340,
    originalPriceUsd: 390,
    badge: 'Masterpiece',
    isFeatured: true,
    shortDescription: 'Monolithic sculptural stoneware vessel with jagged crater rim and charcoal vitrification.',
    story: 'Positioned right at the fire mouth of an anagama kiln where temperatures surpass 1,350°C. Flaming pine logs smash directly into the vessel wall during the final hours of firing, giving birth to dramatic volcanic crater surfaces.',
    clayType: 'Echizen Ancient Feldspar Clay',
    glazeTechnique: 'Raw Ash Fusion & Fire-Mouth Scorching',
    kilnType: 'Wood-fired Anagama',
    firingHours: 192,
    firingTempCelsius: 1350,
    dimensions: {
      diameterCm: 21.0,
      heightCm: 32.0,
      weightGrams: 3200
    },
    artisan: {
      name: 'Kenjiro Yamagishi',
      kanji: '山岸 健次郎',
      region: 'Echizen',
      prefecture: 'Fukui Prefecture',
      experienceYears: 51,
      philosophy: 'A dialogue between primeval clay and untamed mountain fire.',
      avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&auto=format&fit=crop&q=80'
    },
    inStock: 2,
    images: {
      hero: 'https://images.unsplash.com/photo-1581783342308-f792dbdd27c5?w=1000&auto=format&fit=crop&q=85',
      detail: 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?w=1000&auto=format&fit=crop&q=85',
      lifestyle: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1000&auto=format&fit=crop&q=85',
      alt: 'Echizen Ash Crater Sculptural Vessel'
    },
    features: [
      'One-of-a-kind gallery centerpiece with numbered certificate',
      'Deep textural topography with natural green glass pooling',
      'Solid heavy museum-grade display presence'
    ],
    careInstructions: [
      'Dust with a soft brush',
      'Interior is sealed for holding water and dry floral arrangements'
    ],
    reviewsCount: 14,
    rating: 5.0
  },
  {
    id: 'prod-009',
    slug: 'kyoto-oribe-cloud-tapas-plates',
    name: 'Kyoto Oribe Cloud Glaze Plates (Set of 4)',
    kanjiName: '京焼 織部雲型小皿揃',
    category: 'tableware',
    priceUsd: 120,
    badge: 'New Arrival',
    isFeatured: false,
    shortDescription: 'Luminous emerald copper-green glaze dripping over asymmetric earthen cloud shapes.',
    story: 'Oribe ware celebrates avant-garde asymmetry and joyful non-conformity. Named after 16th-century tea master Furuta Oribe, the plates feature cascading emerald glaze over geometric iron-painted motifs.',
    clayType: 'Kyoto Fine Silt White Clay',
    glazeTechnique: 'Green Copper Oribe Glaze',
    kilnType: 'Gas Reduction',
    firingHours: 16,
    firingTempCelsius: 1240,
    dimensions: {
      diameterCm: 15.2,
      heightCm: 2.2,
      weightGrams: 210
    },
    artisan: {
      name: 'Ayumi Nonaka',
      kanji: '野中 あゆみ',
      region: 'Gojo-zaka, Kyoto',
      prefecture: 'Kyoto Prefecture',
      experienceYears: 22,
      philosophy: 'Playfulness and asymmetry bring vitality to every meal.',
      avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80'
    },
    inStock: 12,
    images: {
      hero: 'https://images.unsplash.com/photo-1590736969955-71cc94801759?w=1000&auto=format&fit=crop&q=85',
      detail: 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?w=1000&auto=format&fit=crop&q=85',
      lifestyle: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1000&auto=format&fit=crop&q=85',
      alt: 'Kyoto Oribe Cloud Glaze Plates'
    },
    features: [
      'Set of 4 uniquely glazed artisanal tapas and dessert plates',
      'Rich emerald translucency over iron underglaze patterns',
      'Comfortable stackable rim profile'
    ],
    careInstructions: [
      'Hand wash with mild detergent',
      'Avoid stacking without felt protectors'
    ],
    reviewsCount: 27,
    rating: 4.8
  },
  {
    id: 'prod-010',
    slug: 'hagi-kohiki-cafe-au-lait-mugs',
    name: 'Hagi Kohiki Fluted Coffee Tumblers (Pair)',
    kanjiName: '萩焼 粉引面取フリーカップ揃',
    category: 'tableware',
    priceUsd: 95,
    badge: 'New Arrival',
    isFeatured: false,
    shortDescription: 'Warm ivory slip with soft fine crackle glaze (Kannyu) that ages gracefully over time.',
    story: 'Hagi pottery is celebrated for the concept of "Nanabake" (seven transformations). Over decades of brewing pour-over coffee and matcha, tea tannins slowly penetrate the micro-crackle glaze, imbuing the cups with a warm personal antique history.',
    clayType: 'Hagi Daido White Feldspar Clay',
    glazeTechnique: 'Kohiki White Slip & Translucent Ash',
    kilnType: 'Noborigama Multi-chamber',
    firingHours: 36,
    firingTempCelsius: 1210,
    dimensions: {
      diameterCm: 8.2,
      heightCm: 10.5,
      weightGrams: 230,
      capacityMl: 310
    },
    artisan: {
      name: 'Masayuki Sakata',
      kanji: '坂田 正行',
      region: 'Hagi',
      prefecture: 'Yamaguchi Prefecture',
      experienceYears: 33,
      philosophy: 'Ceramics are living entities that evolve with their owner.',
      avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&auto=format&fit=crop&q=80'
    },
    inStock: 15,
    images: {
      hero: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=1000&auto=format&fit=crop&q=85',
      detail: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=1000&auto=format&fit=crop&q=85',
      lifestyle: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=1000&auto=format&fit=crop&q=85',
      alt: 'Hagi Kohiki Fluted Coffee Tumblers'
    },
    features: [
      'Ergonomic hand-faceted fluted vertical ridges for secure grip',
      'Living crackle glaze that deepens in patina with every pour',
      'Gift boxed in handmade washi paper packaging'
    ],
    careInstructions: [
      'Pre-soak in clean water for 2 minutes before pouring dark liquids',
      'Never microwave dry'
    ],
    reviewsCount: 41,
    rating: 4.9
  },
  {
    id: 'prod-011',
    slug: 'karatsu-tri-glaze-sake-carafe',
    name: 'Karatsu Iron Brushwork Katakuchi Carafe',
    kanjiName: '唐津焼 絵唐津片口',
    category: 'sake-sets',
    priceUsd: 175,
    badge: 'Rare Clay',
    isFeatured: false,
    shortDescription: 'Spouted rustic sake and dressing server featuring spontaneous iron grass brushstrokes.',
    story: 'Traditional E-Karatsu (Painted Karatsu) style crafted in Saga prefecture. The spouted Katakuchi shape allows smooth aeration of chilled sake, spring water, or artisan sesame oils.',
    clayType: 'Karatsu Sandy Iron Clay',
    glazeTechnique: 'Wood-Ash Rice Straw Feldspar',
    kilnType: 'Noborigama Multi-chamber',
    firingHours: 42,
    firingTempCelsius: 1270,
    dimensions: {
      diameterCm: 14.0,
      heightCm: 9.8,
      weightGrams: 380,
      capacityMl: 420
    },
    artisan: {
      name: 'Koji Nakano',
      kanji: '中野 浩二',
      region: 'Karatsu',
      prefecture: 'Saga Prefecture',
      experienceYears: 37,
      philosophy: 'Unpretentious natural beauty drawn with a single swift brushstroke.',
      avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&auto=format&fit=crop&q=80'
    },
    inStock: 4,
    images: {
      hero: 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?w=1000&auto=format&fit=crop&q=85',
      detail: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=1000&auto=format&fit=crop&q=85',
      lifestyle: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=1000&auto=format&fit=crop&q=85',
      alt: 'Karatsu Iron Brushwork Katakuchi Carafe'
    },
    features: [
      'Sculpted pouring lip with 100% drip-free flow termination',
      'Subtle crackle ground highlighting expressive brush calligraphy',
      'Dual use as a sake vessel or culinary sauce dispenser'
    ],
    careInstructions: [
      'Hand wash with soft sponge and warm water',
      'Air dry thoroughly'
    ],
    reviewsCount: 18,
    rating: 4.8
  },
  {
    id: 'prod-012',
    slug: 'zen-minimalist-incense-burner-chamber',
    name: 'Wabi-Sabi Charcoal Incense Koro',
    kanjiName: '炭黒釉 香炉',
    category: 'sculptural',
    priceUsd: 110,
    badge: 'Limited Edition',
    isFeatured: true,
    shortDescription: 'Minimalist dome incense chamber crafted from heavy basalt-infused clay.',
    story: 'Designed for meditative tea ceremonies and living spaces. The geometric dome lid features slotted vents that disperse aromatic agarwood and sandalwood smoke in calming spiraling ribbons.',
    clayType: 'Iga Heat-Resistant Basalt Clay',
    glazeTechnique: 'Matte Charcoal Carbon Smoke Fuming',
    kilnType: 'Wood-fired Anagama',
    firingHours: 30,
    firingTempCelsius: 1230,
    dimensions: {
      diameterCm: 10.5,
      heightCm: 8.8,
      weightGrams: 450
    },
    artisan: {
      name: 'Kenzo Ogata',
      kanji: '緒方 研三',
      region: 'Kyoto',
      prefecture: 'Kyoto Prefecture',
      experienceYears: 42,
      philosophy: 'Silence made tangible in stone and smoke.',
      avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&auto=format&fit=crop&q=80'
    },
    inStock: 8,
    images: {
      hero: 'https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=1000&auto=format&fit=crop&q=85',
      detail: 'https://images.unsplash.com/photo-1581783342308-f792dbdd27c5?w=1000&auto=format&fit=crop&q=85',
      lifestyle: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=1000&auto=format&fit=crop&q=85',
      alt: 'Wabi-Sabi Charcoal Incense Koro'
    },
    features: [
      'Includes brass interior incense holder for stick and cone incense',
      'Heat-insulating heavy earthen base safe on all wood furniture',
      'Minimalist Japanese silhouette suited for modern interiors'
    ],
    careInstructions: [
      'Empty ash periodically using a small dry brush',
      'Wipe exterior with a dry cloth'
    ],
    reviewsCount: 35,
    rating: 4.9
  }
];

export const COUPONS_DATA: CouponCode[] = [
  {
    code: 'WABI20',
    discountPercent: 20,
    minPurchaseUsd: 100,
    description: '20% off for orders over $100'
  },
  {
    code: 'KOZAN10',
    discountPercent: 10,
    description: '10% welcome discount on any purchase'
  },
  {
    code: 'ARTISAN15',
    discountPercent: 15,
    minPurchaseUsd: 150,
    description: '15% master collection discount'
  }
];

export const SHIPPING_METHODS_DATA: ShippingMethod[] = [
  {
    id: 'standard-insured',
    name: 'Standard Insured Airmail',
    deliveryDays: '5–8 business days',
    priceUsd: 15,
    freeAboveUsd: 150,
    description: 'Trackable air shipment with shock-proof custom foam packaging & full insurance coverage.'
  },
  {
    id: 'priority-express',
    name: 'Priority DHL / FedEx Express',
    deliveryDays: '2–4 business days',
    priceUsd: 35,
    description: 'Direct courier delivery with guaranteed climate control and priority customs clearance.'
  },
  {
    id: 'artisan-courier',
    name: 'White-Glove Collector Courier',
    deliveryDays: '1–3 business days',
    priceUsd: 75,
    description: 'Personal hand delivery in handcrafted Paulownia wood crates with certificate of authenticity.'
  }
];
