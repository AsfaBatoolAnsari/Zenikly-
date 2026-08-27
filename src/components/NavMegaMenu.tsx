import { products, categories, img, type Product } from '../data/products';

const occasions = ['Daily Wear', 'Office', 'Dinner', 'Wedding', 'Date Night', 'Travel'];
const styleOpts = ['Minimal', 'Elegant', 'Classic', 'Trendy', 'Luxe'];

const newArrivals = products.filter((p) => p.tag === 'NEW').slice(0, 4);
const bestSellers = products.filter((p) => p.tag === 'BEST SELLER').slice(0, 4);
const bagsFeatured = products.filter((p) => p.category === 'Bags').slice(0, 2);
const shoesFeatured = products.filter((p) => p.category === 'Shoes').slice(0, 2);
const jewelryFeatured = products.filter((p) => p.category === 'Jewelry').slice(0, 2);
const findCatImg = (name: string) => categories.find((c) => c.name === name)?.img;

const genderFeaturedImages: Record<string, { newIn: string | undefined; bestSellers: string | undefined }> = {
  Women: { newIn: findCatImg('New In'), bestSellers: findCatImg('Bags') },
  Men: { newIn: img('1617137968427-85924c800a22', 700), bestSellers: img('1473188588951-666fce8e7c68', 700) },
  Kids: { newIn: img('1590480598135-3be152c87913', 700), bestSellers: img('1622218286192-95f6a20083c7', 700) },
};

type MegaMenuContent = {
  columns?: { title: string; links: { label: string; to: string }[] }[];
  featuredProducts?: Product[];
  featuredTiles?: { label: string; sub: string; img?: string; to: string }[];
  heading?: string;
  cta?: { label: string; to: string };
  note?: string;
};

function makeGenderShopContent(gender: string): MegaMenuContent {
  return {
    columns: [
      {
        title: 'Shop by Category',
        links: [
          { label: 'Dresses', to: `/shop?category=Dresses&gender=${gender}` },
          { label: 'Bags', to: `/shop?category=Bags&gender=${gender}` },
          { label: 'Shoes', to: `/shop?category=Shoes&gender=${gender}` },
          { label: 'Outerwear', to: `/shop?category=Outerwear&gender=${gender}` },
          { label: 'Jewelry', to: `/shop?category=Jewelry&gender=${gender}` },
          { label: 'Shop All', to: `/shop?gender=${gender}` },
        ],
      },
      {
        title: 'Shop by Occasion',
        links: occasions.map((o) => ({ label: o, to: `/shop?occasion=${encodeURIComponent(o)}&gender=${gender}` })),
      },
    ],
    featuredTiles: [
      { label: 'New In', sub: 'Just dropped', img: genderFeaturedImages[gender]?.newIn, to: `/shop?gender=${gender}` },
      { label: 'Best Sellers', sub: 'Customer favorites', img: genderFeaturedImages[gender]?.bestSellers, to: `/shop?gender=${gender}` },
    ],
  };
}

export const megaMenus: Record<string, MegaMenuContent> = {
  Women: makeGenderShopContent('Women'),
  Men: makeGenderShopContent('Men'),
  Kids: makeGenderShopContent('Kids'),
  'New In': {
    heading: 'Fresh Arrivals',
    featuredProducts: newArrivals,
    cta: { label: 'Shop All New In', to: '/shop' },
  },
  'Best Sellers': {
    heading: 'Customer Favorites',
    featuredProducts: bestSellers,
    cta: { label: 'Shop All Best Sellers', to: '/shop' },
  },
  Bags: {
    columns: [
      { title: 'Shop by Style', links: styleOpts.map((s) => ({ label: s, to: `/shop?category=Bags&style=${s}` })) },
    ],
    featuredProducts: bagsFeatured,
    cta: { label: 'Shop All Bags', to: '/shop?category=Bags' },
  },
  Shoes: {
    columns: [
      { title: 'Shop by Style', links: styleOpts.map((s) => ({ label: s, to: `/shop?category=Shoes&style=${s}` })) },
    ],
    featuredProducts: shoesFeatured,
    cta: { label: 'Shop All Shoes', to: '/shop?category=Shoes' },
  },
  Accessories: {
    columns: [
      { title: 'Shop by Style', links: styleOpts.map((s) => ({ label: s, to: `/shop?category=Jewelry&style=${s}` })) },
    ],
    featuredProducts: jewelryFeatured,
    cta: { label: 'Shop All Jewelry', to: '/shop?category=Jewelry' },
  },
};

export function MegaMenuPanel({ content, onNavigate }: { content: MegaMenuContent; onNavigate: (to: string) => void }) {
  if (content.note) {
    return (
      <div style={{ padding: '44px 40px', textAlign: 'center', maxWidth: 480, margin: '0 auto' }}>
        <div style={{ fontFamily: "'Plus Jakarta Sans'", fontWeight: 700, fontSize: 18, marginBottom: 8 }}>Coming Soon</div>
        <p style={{ fontSize: 14, color: '#6F7177', lineHeight: 1.6, marginBottom: 22 }}>{content.note}</p>
        <button
          onClick={() => onNavigate('/ai')}
          className="hoverable"
          style={{ background: '#1A1A1D', color: '#fff', border: 'none', borderRadius: 0, padding: '12px 24px', fontSize: 13, fontWeight: 600 }}
        >
          Try AI Stylist
        </button>
      </div>
    );
  }

  const hasColumns = !!content.columns?.length;

  return (
    <div className="z-container-wide" style={{ display: 'flex', gap: 56, padding: '36px 40px', alignItems: 'flex-start' }}>
      {content.columns?.map((col) => (
        <div key={col.title} style={{ minWidth: 160 }}>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '.08em', color: '#9a9aa0', marginBottom: 14, textTransform: 'uppercase' }}>{col.title}</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {col.links.map((l) => (
              <span key={l.label} onClick={() => onNavigate(l.to)} className="hoverable menu-link" style={{ fontSize: 14, fontWeight: 500, color: '#2A2B31', cursor: 'pointer', display: 'inline-block' }}>
                {l.label}
              </span>
            ))}
          </div>
        </div>
      ))}

      {(content.featuredProducts || content.featuredTiles) && (
        <div style={{ marginLeft: hasColumns ? 'auto' : 0, flex: hasColumns ? '0 0 auto' : 1 }}>
          {content.heading && (
            <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '.08em', color: '#9a9aa0', marginBottom: 14, textTransform: 'uppercase' }}>{content.heading}</div>
          )}
          <div style={{ display: 'flex', gap: 18 }}>
            {content.featuredProducts?.map((p) => (
              <div key={p.id} onClick={() => onNavigate(`/product/${p.id}`)} className="hoverable" style={{ cursor: 'pointer', width: 148 }}>
                <div style={{ aspectRatio: '3/4', backgroundImage: `url('${p.img}')`, backgroundSize: 'cover', backgroundPosition: 'center', marginBottom: 10 }} />
                <div style={{ fontSize: 12.5, fontWeight: 600, marginBottom: 2, lineHeight: 1.3 }}>{p.name}</div>
                <div style={{ fontSize: 12, color: '#6F7177' }}>${p.price}</div>
              </div>
            ))}
            {content.featuredTiles?.map((t) => (
              <div key={t.label} onClick={() => onNavigate(t.to)} className="hoverable" style={{ position: 'relative', cursor: 'pointer', width: 210, aspectRatio: '4/3', overflow: 'hidden' }}>
                <div style={{ position: 'absolute', inset: 0, backgroundImage: `url('${t.img}')`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg,transparent 40%,rgba(17,17,17,.78))' }} />
                <div style={{ position: 'absolute', left: 14, bottom: 12, color: '#fff' }}>
                  <div style={{ fontWeight: 700, fontSize: 14 }}>{t.label}</div>
                  <div style={{ fontSize: 11.5, opacity: 0.8 }}>{t.sub}</div>
                </div>
              </div>
            ))}
          </div>
          {content.cta && (
            <span onClick={() => onNavigate(content.cta!.to)} className="hoverable" style={{ display: 'inline-block', marginTop: 18, fontSize: 13, fontWeight: 700, color: '#C41E5C', cursor: 'pointer' }}>
              {content.cta.label} →
            </span>
          )}
        </div>
      )}
    </div>
  );
}
