export type Category = 'women' | 'men' | 'festive';
export type Subcategory =
  | 'Kurta Sets' | 'Anarkali' | 'Co-ord Sets' | 'Suits' | 'Palazzo Sets'
  | 'Shirts' | 'Kurtas' | 'Waistcoats' | 'Co-ords'
  | 'Wedding' | 'Festive Sets';

export interface Product {
  slug: string;
  name: string;
  price: number;
  originalPrice?: number;
  category: Category;
  subcategory: Subcategory;
  sizes: string[];
  images: string[];
  description: string;
  fabric: string;
  care: string;
  isNew?: boolean;
  sourceInstagramUrl?: string;
}

export const products: Product[] = [
  // ── WOMEN ──────────────────────────────────────────────────
  {
    slug: 'pink-kurta-palazzo-dupatta',
    name: 'Pink Embroidered Kurta Palazzo Set',
    price: 1299,
    category: 'women',
    subcategory: 'Palazzo Sets',
    sizes: ['S', 'M', 'L', 'XL'],
    images: ['/products/pink-kurta-palazzo.jpg'],
    description: 'Pure elegance in every detail. This beautiful pink kurta palazzo set with dupatta features heavy embroidery, a premium feel and classy finish — ekdum royal touch. Perfect for festive occasions and special gatherings.',
    fabric: 'Poly Georgette with Embroidery',
    care: 'Dry clean recommended. Store folded.',
    isNew: true,
    sourceInstagramUrl: 'https://www.instagram.com/p/DX4RzklR0BF',
  },
  {
    slug: 'anarkali-suit-light',
    name: 'Sage Green Anarkali Suit with Dupatta',
    price: 1299,
    category: 'women',
    subcategory: 'Anarkali',
    sizes: ['S', 'M', 'L', 'XL'],
    images: ['/products/anarkali-suit.jpg'],
    description: 'Light on the body, rich in feel. This Anarkali suit with dupatta features a flowing flared silhouette with subtle floral print — ideal for small functions, festive moments or day events.',
    fabric: 'Light Georgette',
    care: 'Hand wash cold, dry in shade.',
    sourceInstagramUrl: 'https://www.instagram.com/p/DXjurffAZSe',
  },
  {
    slug: 'womens-coordset-printed',
    name: 'Indigo Block Print Co-ord Set',
    price: 999,
    category: 'women',
    subcategory: 'Co-ord Sets',
    sizes: ['S', 'M', 'L', 'XL'],
    images: ['/products/womens-coordset.jpg'],
    description: 'Art you can wear. This unique co-ord set is a perfect blend of traditional prints and modern style. Every detail tells a story, every step radiates confidence. Perfect for casual outings or standing out effortlessly.',
    fabric: 'Cotton with Hand Block Print',
    care: 'Machine wash gentle, cold water.',
    isNew: true,
    sourceInstagramUrl: 'https://www.instagram.com/p/DX_9vO6x7my',
  },
  {
    slug: 'special-occasion-suit',
    name: 'Teal Embroidered Occasion Suit',
    price: 2499,
    category: 'women',
    subcategory: 'Suits',
    sizes: ['S', 'M', 'L', 'XL'],
    images: ['/products/special-occasion-suit.jpg'],
    description: 'For the moments that matter the most. Elegance, grace and confidence in one outfit. Make every moment unforgettable with this timeless designer suit, perfect for parties and formal gatherings.',
    fabric: 'Silk Blend with Zari Embroidery',
    care: 'Dry clean only.',
    sourceInstagramUrl: 'https://www.instagram.com/p/DX9zqhrnVRy',
  },
  {
    slug: 'kurta-palazzo-daily',
    name: 'Sage Cotton Kurta Palazzo with Dupatta',
    price: 899,
    category: 'women',
    subcategory: 'Palazzo Sets',
    sizes: ['S', 'M', 'L', 'XL'],
    images: ['/products/kurta-palazzo-daily.jpg'],
    description: 'Traditional yet stylish. Light, comfortable and effortlessly classy — just the kind of outfit that makes you feel confident all day. The kurta-palazzo with dupatta is your everyday ethnic companion.',
    fabric: 'Pure Cotton',
    care: 'Machine wash cold, iron medium heat.',
    sourceInstagramUrl: 'https://www.instagram.com/p/DXmYysck2Rv',
  },
  {
    slug: 'embroidered-chikankari-kurta',
    name: 'Peach Chikankari Embroidered Kurta',
    price: 1199,
    category: 'women',
    subcategory: 'Kurta Sets',
    sizes: ['S', 'M', 'L', 'XL'],
    images: ['/products/embroidered-kurta.jpg'],
    description: 'Graceful chikankari embroidery on soft peach cotton gives this kurta its timeless charm. Straight cut with side slits, paired beautifully with white palazzo. A staple for every ethnic wardrobe.',
    fabric: 'Cotton with Chikankari Embroidery',
    care: 'Hand wash cold in mild detergent.',
    isNew: true,
  },
  {
    slug: 'cotton-salwar-kameez',
    name: 'Mauve Geometric Cotton Salwar Kameez',
    price: 799,
    category: 'women',
    subcategory: 'Suits',
    sizes: ['S', 'M', 'L', 'XL'],
    images: ['/products/cotton-salwar.jpg'],
    description: 'Comfortable everyday cotton salwar kameez in soft mauve with subtle geometric print. Three-quarter sleeves and a relaxed silhouette make it ideal for office, college or casual daily wear.',
    fabric: 'Pure Cotton',
    care: 'Machine wash cold.',
  },
  {
    slug: 'block-print-kurta',
    name: 'Indigo Rajasthani Block Print Kurta',
    price: 849,
    category: 'women',
    subcategory: 'Kurta Sets',
    sizes: ['S', 'M', 'L', 'XL'],
    images: ['/products/block-print-kurta.jpg'],
    description: 'Celebrating the artisan craft of Jaipur — this classic indigo block print kurta features hand-stamped floral motifs by Rajasthani artisans. A-line silhouette with three-quarter sleeves.',
    fabric: 'Cotton with Hand Block Print',
    care: 'Hand wash cold, dry in shade to preserve print.',
    isNew: true,
  },
  {
    slug: 'mirror-work-anarkali',
    name: 'Mustard Mirror Work Festive Anarkali',
    price: 1799,
    category: 'women',
    subcategory: 'Anarkali',
    sizes: ['S', 'M', 'L', 'XL'],
    images: ['/products/mirror-anarkali.jpg'],
    description: 'Vibrant mustard Anarkali adorned with colorful mirror embellishments and hand embroidery. Floor-length flared silhouette with contrast dupatta — your go-to for weddings and festive celebrations.',
    fabric: 'Georgette with Mirror Work Embroidery',
    care: 'Dry clean only.',
  },

  // ── MEN ──────────────────────────────────────────────────
  {
    slug: 'sanganeri-shirt-classic',
    name: 'Sanganeri Block Print Cotton Shirt',
    price: 350,
    originalPrice: 450,
    category: 'men',
    subcategory: 'Shirts',
    sizes: ['S', 'M', 'L', 'XL'],
    images: ['/products/sanganeri-shirt.jpg'],
    description: 'The iconic Sanganeri print shirt — a Jaipur classic. Lightweight breathable cotton with traditional hand-block floral print. Classy designs that instantly upgrade your everyday look. Premium quality at an unbeatable price.',
    fabric: 'Pure Cotton, Hand Block Print',
    care: 'Machine wash cold, do not bleach.',
    isNew: true,
    sourceInstagramUrl: 'https://www.instagram.com/p/DX12awwHcuH',
  },
  {
    slug: 'checkered-summer-shirt',
    name: 'Classic Checks Summer Casual Shirt',
    price: 499,
    category: 'men',
    subcategory: 'Shirts',
    sizes: ['S', 'M', 'L', 'XL'],
    images: ['/products/sanganeri-shirt.jpg'],
    description: 'Classic checks, relaxed fit and effortless vibes — your everyday outfit just got upgraded. Perfect for casual outings, college or a relaxed day out. Keep your style sharp without trying too hard.',
    fabric: 'Cotton Blend',
    care: 'Machine wash warm.',
    sourceInstagramUrl: 'https://www.instagram.com/p/DYHt21rRS5J',
  },
  {
    slug: 'printed-shirt-pant-set',
    name: 'Printed Co-ord Shirt & Pant Set',
    price: 799,
    category: 'men',
    subcategory: 'Co-ords',
    sizes: ['S', 'M', 'L', 'XL'],
    images: ['/products/printed-shirt-pant.jpg'],
    description: 'Complete your summer look from head to toe. Trendy printed shirt paired with comfortable matching pant — the perfect combo for casual hangouts, vacations or a day out. Cool, confident and stylish.',
    fabric: 'Cotton Blend',
    care: 'Machine wash cold, iron low heat.',
    isNew: true,
    sourceInstagramUrl: 'https://www.instagram.com/p/DYCeXmYnaio',
  },
  {
    slug: 'waistcoat-formal',
    name: 'Navy Brocade Formal Waistcoat',
    price: 1499,
    category: 'men',
    subcategory: 'Waistcoats',
    sizes: ['S', 'M', 'L', 'XL'],
    images: ['/products/waistcoat.jpg'],
    description: 'Timeless style with a modern edge. This classic waistcoat embodies confidence, elegance and effortless charm. Perfect for weddings, festive occasions and formal gatherings — because the right outfit defines your presence.',
    fabric: 'Brocade Weave, Polyester Lining',
    care: 'Dry clean only.',
    sourceInstagramUrl: 'https://www.instagram.com/p/DXuGQgyAbNC',
  },
  {
    slug: 'summer-coordset-men',
    name: 'Terracotta Geometric Summer Co-ord Set',
    price: 899,
    category: 'men',
    subcategory: 'Co-ords',
    sizes: ['S', 'M', 'L', 'XL'],
    images: ['/products/mens-coordset.jpg'],
    description: 'Designed for comfort and effortless style. This breezy matching co-ord set in soft breathable cotton with a geometric print is perfect for daily wear, office or casual outings. Stay cool, look elegant all day.',
    fabric: 'Pure Cotton',
    care: 'Machine wash cold.',
    isNew: true,
    sourceInstagramUrl: 'https://www.instagram.com/p/DXraDYuASjr',
  },
  {
    slug: 'linen-mandarin-shirt',
    name: 'Natural Linen Mandarin Collar Shirt',
    price: 699,
    category: 'men',
    subcategory: 'Shirts',
    sizes: ['S', 'M', 'L', 'XL'],
    images: ['/products/sanganeri-shirt.jpg'],
    description: 'Premium natural linen shirt with a smart mandarin collar. Minimalist design and soft texture make it perfect for a sophisticated casual look. Pairs beautifully with chinos or kurta pyjamas.',
    fabric: '100% Linen',
    care: 'Hand wash or gentle machine cycle, iron while slightly damp.',
  },
  {
    slug: 'plain-white-kurta-set',
    name: 'White Pintuck Cotton Kurta Pyjama Set',
    price: 599,
    category: 'men',
    subcategory: 'Kurtas',
    sizes: ['S', 'M', 'L', 'XL'],
    images: ['/products/printed-shirt-pant.jpg'],
    description: 'A classic white kurta pyjama set is the cornerstone of every ethnic wardrobe. Featuring subtle pintuck detailing on the chest, this lightweight cotton set is perfect for puja, festive occasions or everyday wear.',
    fabric: 'Pure Cotton',
    care: 'Machine wash white cycle.',
  },

  // ── FESTIVE ──────────────────────────────────────────────────
  {
    slug: 'festive-kurta-men',
    name: 'Burgundy Silk Festive Kurta Set',
    price: 1799,
    category: 'festive',
    subcategory: 'Festive Sets',
    sizes: ['S', 'M', 'L', 'XL'],
    images: ['/products/waistcoat.jpg'],
    description: 'Rich burgundy silk kurta with golden zari embroidery on collar and cuffs. Paired with cream churidar for a complete festive look. Perfect for weddings, Eid, Diwali and all celebration occasions.',
    fabric: 'Art Silk with Zari Embroidery',
    care: 'Dry clean only.',
    isNew: true,
  },
  {
    slug: 'mothers-day-special-suit',
    name: "Mother's Day Special Embroidered Suit",
    price: 1499,
    category: 'festive',
    subcategory: 'Suits',
    sizes: ['S', 'M', 'L', 'XL'],
    images: ['/products/special-occasion-suit.jpg'],
    description: "Gift her something as beautiful as her love. This special Mother's Day suit features elegant embroidery and a graceful silhouette. Make her smile with an outfit she'll truly adore — for the woman who deserves the world.",
    fabric: 'Georgette with Embroidery',
    care: 'Dry clean recommended.',
    isNew: true,
    sourceInstagramUrl: 'https://www.instagram.com/p/DYJe-w_RgRE',
  },
  {
    slug: 'festive-mirror-lehenga',
    name: 'Festive Mirror Work Lehenga Set',
    price: 2999,
    category: 'festive',
    subcategory: 'Wedding',
    sizes: ['S', 'M', 'L', 'XL'],
    images: ['/products/mirror-anarkali.jpg'],
    description: 'Resplendent mirror work lehenga with heavy embroidery and a rich dupatta. Deep jewel tones with gold zari detailing make this a showstopper for weddings and grand festive occasions.',
    fabric: 'Velvet and Net with Mirror Embroidery',
    care: 'Dry clean only. Handle with care.',
  },
  {
    slug: 'wedding-waistcoat-set',
    name: 'Royal Wedding Waistcoat Set',
    price: 2499,
    category: 'festive',
    subcategory: 'Wedding',
    sizes: ['S', 'M', 'L', 'XL'],
    images: ['/products/waistcoat.jpg'],
    description: 'Dress for the wedding of the year. This royal waistcoat set in rich brocade with ornate buttons pairs with a white kurta for a look that commands attention at every wedding and reception.',
    fabric: 'Brocade and Silk Blend',
    care: 'Dry clean only.',
    sourceInstagramUrl: 'https://www.instagram.com/p/DXuGQgyAbNC',
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find(p => p.slug === slug);
}

export function getRelatedProducts(product: Product, count = 4): Product[] {
  return products
    .filter(p => p.slug !== product.slug && p.category === product.category)
    .slice(0, count);
}

export function getNewArrivals(count = 4): Product[] {
  return products.filter(p => p.isNew).slice(0, count);
}
