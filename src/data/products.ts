export type Product = {
  id: string;
  name: string;
  category: 'Bags' | 'Dresses' | 'Shoes' | 'Outerwear' | 'Jewelry';
  price: number;
  rating: number;
  tag?: 'BEST SELLER' | 'NEW';
  img: string;
  gallery: string[];
  colors: { name: string; hex: string }[];
  description: string;
  occasions: string[];
  styles: string[];
  colorFamily: string[];
};

const u = (id: string, w = 900) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

const bagIds = ['1584917865442-de89df76afd3', '1591561954557-26941169b49e', '1548036328-c9fa89d128fa', '1566150905458-1bf1fc113f0d', '1559563458-527698bf5295', '1564422170194-896b89110ef8'];
const heelIds = ['1543163521-1bf539c55dd2', '1560769629-975ec94e6a86'];
const dressIds = ['1595777457583-95e059d581b8', '1572804013309-59a88b7e92f1'];
const blazerId = '1591047139829-d91aecb6caea';
const jewelIds = ['1515562141207-7a88fb7ce338', '1611652022419-a9419f74343d'];
export const modelIds = ['1485462537746-965f33f7f6a7', '1483985988355-763728e1935b', '1469334031218-e382a71b716b', '1492707892479-7bc8d5a4ee93', '1539109136881-3be0616acf4b'];

export const img = u;

export const products: Product[] = [
  {
    id: 'structured-leather-handbag', name: 'Structured Leather Handbag', category: 'Bags', price: 189, rating: 4.8, tag: 'BEST SELLER',
    img: u(bagIds[0]), gallery: [bagIds[0], bagIds[1], bagIds[5], bagIds[2], bagIds[4]].map((i) => u(i, 700)),
    colors: [{ name: 'Charcoal', hex: '#2A2B31' }, { name: 'Black', hex: '#111111' }, { name: 'Tan', hex: '#B79B7E' }, { name: 'Cream', hex: '#E8E2D6' }],
    description: 'Full-grain leather exterior with cotton-twill lining. A structured everyday carry that goes from desk to dinner.',
    occasions: ['Daily Wear', 'Office', 'Dinner'], styles: ['Elegant', 'Classic'], colorFamily: ['Black', 'Neutral', 'Brown'],
  },
  {
    id: 'quilted-crossbody-bag', name: 'Quilted Crossbody Bag', category: 'Bags', price: 175, rating: 4.9,
    img: u(bagIds[1]), gallery: [bagIds[1], bagIds[0], bagIds[3]].map((i) => u(i, 700)),
    colors: [{ name: 'Black', hex: '#111111' }, { name: 'Tan', hex: '#B79B7E' }],
    description: 'A quilted crossbody sized for the essentials, finished with brushed gold hardware.',
    occasions: ['Daily Wear', 'Travel', 'Date Night'], styles: ['Trendy', 'Elegant'], colorFamily: ['Black', 'Brown'],
  },
  {
    id: 'soft-leather-tote', name: 'Soft Leather Tote', category: 'Bags', price: 210, rating: 4.9, tag: 'NEW',
    img: u(bagIds[3]), gallery: [bagIds[3], bagIds[1], bagIds[0]].map((i) => u(i, 700)),
    colors: [{ name: 'Charcoal', hex: '#2A2B31' }, { name: 'Cream', hex: '#E8E2D6' }],
    description: 'Roomy daily carry in supple leather that reads polished for the office and beyond.',
    occasions: ['Office', 'Daily Wear'], styles: ['Minimal', 'Classic'], colorFamily: ['Black', 'Neutral'],
  },
  {
    id: 'mini-top-handle-bag', name: 'Mini Top-Handle Bag', category: 'Bags', price: 148, rating: 4.7,
    img: u(bagIds[5]), gallery: [bagIds[5], bagIds[2]].map((i) => u(i, 700)),
    colors: [{ name: 'Black', hex: '#111111' }, { name: 'Tan', hex: '#B79B7E' }],
    description: 'A compact top-handle silhouette with a detachable strap for hands-free evenings.',
    occasions: ['Dinner', 'Date Night'], styles: ['Elegant', 'Luxe'], colorFamily: ['Black'],
  },
  {
    id: 'everyday-bucket-bag', name: 'Everyday Bucket Bag', category: 'Bags', price: 132, rating: 4.6,
    img: u(bagIds[2]), gallery: [bagIds[2], bagIds[4]].map((i) => u(i, 700)),
    colors: [{ name: 'Tan', hex: '#B79B7E' }, { name: 'Cream', hex: '#E8E2D6' }],
    description: 'Relaxed bucket shape with a drawstring close, built for everyday movement.',
    occasions: ['Daily Wear', 'Travel'], styles: ['Minimal', 'Trendy'], colorFamily: ['Brown', 'Neutral'],
  },
  {
    id: 'evening-clutch', name: 'Evening Clutch', category: 'Bags', price: 98, rating: 4.8, tag: 'BEST SELLER',
    img: u(bagIds[4]), gallery: [bagIds[4], bagIds[3]].map((i) => u(i, 700)),
    colors: [{ name: 'Black', hex: '#111111' }, { name: 'Metallic', hex: '#B9BDC7' }],
    description: 'A slim envelope clutch with a metallic clasp, made for evening occasions.',
    occasions: ['Dinner', 'Wedding', 'Date Night'], styles: ['Luxe', 'Elegant'], colorFamily: ['Black', 'Metallic'],
  },
  {
    id: 'slouch-shoulder-bag', name: 'Slouch Shoulder Bag', category: 'Bags', price: 198, rating: 4.7, tag: 'NEW',
    img: u(bagIds[1], 900), gallery: [bagIds[1], bagIds[5]].map((i) => u(i, 700)),
    colors: [{ name: 'Charcoal', hex: '#2A2B31' }],
    description: 'Soft-structured shoulder bag with a relaxed drape and roomy interior.',
    occasions: ['Daily Wear', 'Office'], styles: ['Trendy', 'Classic'], colorFamily: ['Black', 'Neutral'],
  },
  {
    id: 'woven-leather-tote', name: 'Woven Leather Tote', category: 'Bags', price: 245, rating: 4.9,
    img: u(bagIds[3], 900), gallery: [bagIds[3], bagIds[0]].map((i) => u(i, 700)),
    colors: [{ name: 'Tan', hex: '#B79B7E' }],
    description: 'Hand-woven leather panels on a structured tote silhouette — statement craftsmanship.',
    occasions: ['Travel', 'Daily Wear'], styles: ['Luxe', 'Classic'], colorFamily: ['Brown'],
  },
  {
    id: 'compact-camera-bag', name: 'Compact Camera Bag', category: 'Bags', price: 115, rating: 4.5,
    img: u(bagIds[2], 900), gallery: [bagIds[2], bagIds[4]].map((i) => u(i, 700)),
    colors: [{ name: 'Black', hex: '#111111' }],
    description: 'Small-format crossbody with an adjustable strap, sized for essentials on the move.',
    occasions: ['Daily Wear', 'Travel'], styles: ['Minimal', 'Trendy'], colorFamily: ['Black'],
  },
  {
    id: 'satin-slip-dress', name: 'Satin Slip Dress', category: 'Dresses', price: 148, rating: 4.8,
    img: u(dressIds[0]), gallery: [dressIds[0], dressIds[1]].map((i) => u(i, 700)),
    colors: [{ name: 'Charcoal', hex: '#2A2B31' }, { name: 'Black', hex: '#111111' }],
    description: 'A bias-cut satin slip dress that falls with fluid movement — evening-ready.',
    occasions: ['Dinner', 'Date Night', 'Wedding'], styles: ['Elegant', 'Luxe'], colorFamily: ['Black', 'Neutral'],
  },
  {
    id: 'draped-midi-dress', name: 'Draped Midi Dress', category: 'Dresses', price: 176, rating: 4.7, tag: 'NEW',
    img: u(dressIds[1]), gallery: [dressIds[1], dressIds[0]].map((i) => u(i, 700)),
    colors: [{ name: 'Slate', hex: '#5B5E68' }, { name: 'Black', hex: '#111111' }],
    description: 'Soft draped midi with a fitted waist — equally at home at the office or dinner.',
    occasions: ['Office', 'Dinner'], styles: ['Classic', 'Elegant'], colorFamily: ['Neutral', 'Black'],
  },
  {
    id: 'pointed-leather-heels', name: 'Pointed Leather Heels', category: 'Shoes', price: 165, rating: 4.7, tag: 'BEST SELLER',
    img: u(heelIds[0]), gallery: [heelIds[0], heelIds[1]].map((i) => u(i, 700)),
    colors: [{ name: 'Black', hex: '#111111' }, { name: 'Tan', hex: '#B79B7E' }],
    description: 'A sculpted point-toe pump in supple leather with a comfort-balanced heel.',
    occasions: ['Dinner', 'Office', 'Wedding'], styles: ['Elegant', 'Classic'], colorFamily: ['Black', 'Brown'],
  },
  {
    id: 'strappy-block-heels', name: 'Strappy Block Heels', category: 'Shoes', price: 158, rating: 4.7, tag: 'NEW',
    img: u(heelIds[1]), gallery: [heelIds[1], heelIds[0]].map((i) => u(i, 700)),
    colors: [{ name: 'Black', hex: '#111111' }],
    description: 'Strappy block heel built for all-day wear without giving up the silhouette.',
    occasions: ['Dinner', 'Date Night'], styles: ['Trendy', 'Elegant'], colorFamily: ['Black'],
  },
  {
    id: 'tailored-wool-blazer', name: 'Tailored Wool Blazer', category: 'Outerwear', price: 235, rating: 4.9,
    img: u(blazerId), gallery: [blazerId].map((i) => u(i, 700)),
    colors: [{ name: 'Black', hex: '#1A1A1D' }, { name: 'Charcoal', hex: '#2A2B31' }],
    description: 'A structured wool blazer with a single-button close — the layering piece that elevates everything.',
    occasions: ['Office', 'Daily Wear'], styles: ['Classic', 'Minimal'], colorFamily: ['Black', 'Neutral'],
  },
  {
    id: 'relaxed-linen-blazer', name: 'Relaxed Linen Blazer', category: 'Outerwear', price: 198, rating: 4.6,
    img: u(modelIds[3]), gallery: [modelIds[3]].map((i) => u(i, 700)),
    colors: [{ name: 'Sand', hex: '#8A8072' }],
    description: 'Unstructured linen blazer with a soft drape, made for warm-weather layering.',
    occasions: ['Travel', 'Daily Wear'], styles: ['Minimal', 'Trendy'], colorFamily: ['Neutral', 'Brown'],
  },
  {
    id: 'gold-layered-necklace', name: 'Gold Layered Necklace', category: 'Jewelry', price: 92, rating: 4.8, tag: 'BEST SELLER',
    img: u(jewelIds[0]), gallery: [jewelIds[0], jewelIds[1]].map((i) => u(i, 700)),
    colors: [{ name: 'Gold', hex: '#C9A24B' }],
    description: 'A trio of layered gold-plated chains that dress up any neckline.',
    occasions: ['Dinner', 'Date Night', 'Wedding'], styles: ['Elegant', 'Luxe'], colorFamily: ['Metallic'],
  },
  {
    id: 'minimal-pendant-chain', name: 'Minimal Pendant Chain', category: 'Jewelry', price: 78, rating: 4.7,
    img: u(jewelIds[1]), gallery: [jewelIds[1], jewelIds[0]].map((i) => u(i, 700)),
    colors: [{ name: 'Silver', hex: '#B9BDC7' }],
    description: 'A single fine chain with a minimal pendant, built for everyday layering.',
    occasions: ['Daily Wear', 'Office'], styles: ['Minimal'], colorFamily: ['Metallic'],
  },
];

export const byId = (id: string) => products.find((p) => p.id === id);
export const byCategory = (cat: Product['category']) => products.filter((p) => p.category === cat);

export const editorial = [
  { name: 'City Edit', img: u(modelIds[0], 900) },
  { name: 'Minimal Luxe', img: u(modelIds[1], 900) },
  { name: 'Monochrome Essentials', img: u(modelIds[4], 900) },
];

export const testimonials = [
  { quote: 'The AI stylist nailed my taste instantly. Every piece felt hand-picked for me.', name: 'Amara Lewis', role: 'Verified Buyer', img: u(modelIds[0], 120) },
  { quote: 'Premium quality and the complete-look feature saved me so much time.', name: 'Sofia Reyes', role: 'Verified Buyer', img: u(modelIds[3], 120) },
  { quote: 'Checkout was seamless and the bag exceeded expectations. My new go-to store.', name: 'Elena Khan', role: 'Verified Buyer', img: u(modelIds[1], 120) },
];

export const categories = [
  { name: 'Bags', img: u(bagIds[0]) },
  { name: 'Dresses', img: u(dressIds[0]) },
  { name: 'Shoes', img: u(heelIds[0]) },
  { name: 'Blazers', img: u(blazerId) },
  { name: 'Jewelry', img: u(jewelIds[0]) },
  { name: 'New In', img: u(modelIds[0]) },
];
