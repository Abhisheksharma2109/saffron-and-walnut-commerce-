export type Product = {
  slug: string;
  medusaVariantId?: string;
  name: string;
  category: string;
  origin: string;
  price: number;
  compareAt?: number;
  weight: string;
  badge?: string;
  rating: number;
  image: string;
  description: string;
  details: string[];
};

export const products: Product[] = [
  {
    slug: "kashmiri-mamra-almonds",
    name: "Kashmiri Mamra Almonds",
    category: "Premium Nuts",
    origin: "Pulwama, Kashmir",
    price: 3450,
    compareAt: 4200,
    weight: "250g",
    badge: "Hand-Sorted",
    rating: 4.5,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCHUJyvMyIN4dxtXrgudtXUqOVmviZwHkOiVMMelAeKvsIId5afjEGfZt1nHiPM328rAwyNptVQvvHyPT-4ZPw1bHKZBI7gVrEi11KVXEt_9sfhwTPh4U4D8-Hn3fkhcwQl8fF--p3r_bHDH4QmaDcw9UQS-zQO_QvWqwAqPJ2ErKjZcKLCViZtBIpTS0CE4RvI6fSRO8JDc-Y_jkXJAmhSfiVoLXf40mnOBML6e9g-MmlfsDGq1Qf5L06vXKcebblyXccrrMuo-_t-",
    description: "Oil-rich Mamra almonds grown in limited quantities using traditional Kashmiri cultivation methods.",
    details: ["100% organic", "Lab tested", "Gift wrap available", "Heritage sourced"]
  },
  {
    slug: "heritage-saffron-vials",
    name: "Heritage Saffron Vials",
    category: "Heritage Spices",
    origin: "Pampore, Kashmir",
    price: 1950,
    weight: "10g",
    badge: "New Arrival",
    rating: 5,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDEYR2ZXICK1A-sQWSMGXbjU0jxPTug0VS_zsxiPs2XXq7_-yP6XJVthUixbquy4Vz0vPFDVII6ObjA0rgFKGBwT2o2Ri9xhSWbfVOvTnLwAFtFLieYTuSnJNqxvn3_6CEBCkUZuWdOa5ysRHxMF6DUny5iHDKeQeqUXmWaePGmSQR9FgDm97AOcWV3YYYZlYALRBd3w6rjeMP-EA2VzAGUwZ45TkrCWzRnBiYwRHB48i1xbsmPc3C2SlZoBBWMhoakOwyUCG8WZkOy",
    description: "Grade A++ Mogra saffron threads, hand-picked and air-dried for aroma, color, and potency.",
    details: ["Grade A++", "Glass vial", "Single-origin", "Limited harvest"]
  },
  {
    slug: "royal-mughal-box",
    name: "The Royal Mughal Box",
    category: "Gift Hampers",
    origin: "Curated in India",
    price: 4850,
    weight: "Large gift box",
    badge: "Bestseller",
    rating: 5,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAaB7SsAV66jA6RBhKUBbP-gU-X5Z-34xPpZs9B2pc6Bqf2-1Tj4Z3aU7UNZeruR3VOMrUpQyy28W7dOderDjEUu07e5IFAwtqmo6weHF42RfWap83QSCNe6KJX6pm1qKcSJMLl58890uRZwv7QjDDOexR65vj2AFmUgIPTX6cDHoQXcqbEcWW9bRc4KizCc5WOaCdynRi_jTK8WLZkAJ8Yl94oS2Yi9BeGDYVvqSy8enrkwXLbuwjkWWIfSjvWwEBw0rU-Kd3SPFr1",
    description: "A curated trio of Persian dates, saffron-infused honey, and Jumbo Mamra almonds.",
    details: ["Walnut-finish box", "Handmade paper", "Custom note", "Corporate bulk ready"]
  },
  {
    slug: "silk-road-assortment",
    name: "Silk Road Assortment",
    category: "Exotic Fruits",
    origin: "Ladakh and Kashmir",
    price: 3200,
    weight: "750g",
    rating: 4,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCTWxEmVikuQyoS2mLEgLZxKLbBawGFjx6R89W46vWXvRAVqHE3RqSz3tYd6B-y6TaNOkxXqrunco_zF1BQy8DDaGuUR_cY2u0owhZINFWMWy_pV-ThS8I_JHk0DRy7aaXUqxGQOTSTAIvOsHDIREQXd-Ys6uAXL73K6t-_6WokK3qJU0jLJ0vgxDMXjMf55hwT0aSjvrjXRlMD1RN_f0MLCS13AAELSgEn33ILdY2sYGuob7cECkI5dPBAFNIADZQU8cf69lRUISqQ",
    description: "Sun-dried apricots from Ladakh paired with hand-shelled walnut halves.",
    details: ["No added sugar", "Small batch", "Natural drying", "Reusable tray"]
  },
  {
    slug: "wild-himalayan-honey",
    name: "Wild Himalayan Honey",
    category: "Artisanal Honey",
    origin: "Himalayan foothills",
    price: 1450,
    weight: "350g",
    rating: 4,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBespNOHYXbsoHjfyiHhZgIiXqYHLnEw_1rhQ6mrif7erfQS9pv9Nd5nLVq4mErd9Fj44MyWPlmKxlVxheEp_RyHE9hleVxLWldAbvqTO6jwwKvtWsqRX_hGCxM7bBneIQjxeUt_VZtybzHp1LCDd4XxfBp4LIKH9h14mYaEC9GXWDzrFjQGtIUsjSq57iYsXpf8xivEwOiBePiop6VoWbvS7Js1AzLKvdIk8eF9sdrlAbMK3E7CfBCyUCRUvuJZylM33SajHTtoL42",
    description: "Raw amber honey gathered from high-altitude wildflower forests.",
    details: ["Raw and unfiltered", "Glass jar", "Amber profile", "Seasonal batch"]
  },
  {
    slug: "executive-ritual",
    name: "The Executive Ritual",
    category: "Corporate Gifting",
    origin: "Bespoke",
    price: 9200,
    weight: "Corporate set",
    badge: "Corporate",
    rating: 5,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDqCvcGSpZkrEVbhgMTEEsf4WDwPJpAHuuljxSnmWLY73xNCdvwvb3893W6EA4FmzFmn7zGCccQPr1U9ZvxRQRLt5mXF2-53-FMBZRZSZkPQh1zomRwcoOevdEFHc-Dft43N7FT67YmHqndgjDn841sTJYr5XF5X3scvtM9Mlkpq1WLQXAGRuV4okAeJxNVGsCx7-R2vZhc566-3682IrB6PiArZfICWqRkzIZSEfrY84gXH-mTV6SKLnm1GsVZcdVwKm8MtxtFgdSb",
    description: "Artisanal tea blends paired with handcrafted ceramics and a premium desk ritual set.",
    details: ["Logo personalization", "Bulk pricing", "White glove delivery", "Global dispatch"]
  }
];

export const categories = ["Kashmiri Walnuts", "Saffron Threads", "Iranian Dates", "Floral Teas", "Exotic Drys", "Bespoke Boxes"];

export function formatPrice(value: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(value);
}

export function getProduct(slug: string) {
  return products.find((product) => product.slug === slug);
}
