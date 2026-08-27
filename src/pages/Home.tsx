import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import TextLoop from '../components/TextLoop';
import { byId, categories, editorial, modelIds, products, testimonials, img } from '../data/products';

const previewGenders = ['Women', 'Men', 'Kids'] as const;
const previewOccasions = ['Dinner', 'Office', 'Travel'];
const previewCategories: Array<'Dresses' | 'Bags' | 'Shoes' | 'Jewelry'> = ['Dresses', 'Bags', 'Shoes', 'Jewelry'];
const previewMatches = [98, 95, 91, 88];

function pickPreviewProducts(occasion: string) {
  return previewCategories.map((cat) => {
    const inCat = products.filter((p) => p.category === cat);
    const match = inCat.find((p) => p.occasions.includes(occasion)) ?? inCat[0];
    return { id: match.id, name: match.name, price: match.price, img: match.img };
  });
}

const menPreviewItems = [
  { name: 'Tailored Suit Jacket', price: 245, img: img('1617137968427-85924c800a22', 700) },
  { name: 'Leather Satchel Bag', price: 210, img: img('1473188588951-666fce8e7c68', 700) },
  { name: 'Classic Sneakers', price: 128, img: img('1542291026-7eec264c27ff', 700) },
  { name: 'Steel Chronograph Watch', price: 189, img: img('1547996160-81dfa63595aa', 700) },
];
const kidsPreviewItems = [
  { name: 'Everyday Zip Jacket', price: 58, img: img('1596870230751-ebdfce98ec42', 700) },
  { name: 'Floral Sun Set', price: 42, img: img('1590480598135-3be152c87913', 700) },
  { name: 'Playful Polka Blouse', price: 36, img: img('1518831959646-742c3a14ebf7', 700) },
  { name: 'Everyday Essentials Set', price: 49, img: img('1622218286192-95f6a20083c7', 700) },
];

const heroTrust = ['Personalized AI Picks', 'Premium Quality', 'Secure Checkout', 'Fast Delivery'];
const usps = [
  {
    icon: (
      <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 3h12l3 5-9 13L3 8l3-5Z" />
        <path d="M3 8h18M9 3l3 5 3-5M12 8l-2.5 13M12 8l2.5 13" />
      </svg>
    ),
    title: 'Premium Quality',
    text: 'Crafted materials and finishes, vetted for everyday luxury.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="#fff">
        <path d="M12 2.5l2.1 6.4 6.4 2.1-6.4 2.1-2.1 6.4-2.1-6.4-6.4-2.1 6.4-2.1L12 2.5Z" />
      </svg>
    ),
    title: 'AI Personal Styling',
    text: 'Recommendations tuned to your taste, budget and occasion.',
  },
  {
    icon: (
      <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <rect x="1" y="7" width="13" height="9" rx="1" />
        <path d="M14 10h4l3 3v3h-7z" />
        <circle cx="6" cy="18" r="1.6" />
        <circle cx="17" cy="18" r="1.6" />
      </svg>
    ),
    title: 'Fast & Secure Delivery',
    text: 'Tracked, insured shipping with protected checkout.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 12a9 9 0 1 0 3-6.7" />
        <path d="M3 4v5h5" />
      </svg>
    ),
    title: 'Easy Returns',
    text: '30-day hassle-free returns on every order.',
  },
];
const newArrivalIds = ['structured-leather-handbag', 'satin-slip-dress', 'pointed-leather-heels', 'tailored-wool-blazer'];
const bestSellerIds = ['quilted-crossbody-bag', 'gold-layered-necklace', 'soft-leather-tote', 'strappy-block-heels'];
const aiFeatures = ['Smart product recommendations', 'Complete look suggestions', 'AI match scoring', 'Faster decision-making'];

const categoryParamMap: Record<string, string> = {
  Bags: 'Bags',
  Dresses: 'Dresses',
  Shoes: 'Shoes',
  Blazers: 'Outerwear',
  Jewelry: 'Jewelry',
};
const categoryParam = (name: string) => categoryParamMap[name] ?? '';

export default function Home() {
  const navigate = useNavigate();
  const [previewGender, setPreviewGender] = useState<(typeof previewGenders)[number]>('Women');
  const [previewOccasion, setPreviewOccasion] = useState(previewOccasions[0]);
  const previewProducts = useMemo(() => {
    if (previewGender === 'Men') return menPreviewItems;
    if (previewGender === 'Kids') return kidsPreviewItems;
    return pickPreviewProducts(previewOccasion);
  }, [previewGender, previewOccasion]);
  const previewTotal = previewProducts.reduce((sum, p) => sum + (p?.price ?? 0), 0);

  return (
    <main className="page-enter">
      <section style={{ background: 'linear-gradient(135deg,#FFFFFF 0%,#F5F5F6 45%,#EDEFF3 100%)' }}>
        <div className="z-container split-hero" style={{ minHeight: 560 }}>
          <div style={{ padding: '64px 0' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: '#fff', border: '1px solid #E5E5E8', borderRadius: 0, padding: '7px 14px', fontSize: 12, fontWeight: 600, color: '#2A2B31', marginBottom: 24 }}>
              <span style={{ width: 7, height: 7, borderRadius: '50%', background: 'linear-gradient(135deg,#C41E5C,#FF8FB8)' }} />AI-Powered Personal Styling
            </div>
            <h1 style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: 800, fontSize: 60, lineHeight: 1.04, letterSpacing: '-.02em', marginBottom: 20, backgroundImage: 'linear-gradient(100deg,#111111 0%,#4A0F2C 45%,#C41E5C 75%,#FF4D94 100%)', WebkitBackgroundClip: 'text', backgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              Find Your Perfect<br />Look with AI
            </h1>
            <p style={{ fontSize: 18, lineHeight: 1.6, color: '#6F7177', maxWidth: 480, marginBottom: 32 }}>
              Discover premium fashion, curated collections, and personalized recommendations tailored to your style.
            </p>
            <div style={{ display: 'flex', gap: 14, marginBottom: 30, flexWrap: 'wrap' }}>
              <button onClick={() => navigate('/ai')} className="hoverable" style={{ background: '#1A1A1D', color: '#fff', border: 'none', borderRadius: 0, padding: '16px 28px', fontSize: 15, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 9 }}>
                <span style={{ width: 7, height: 7, borderRadius: '50%', background: 'linear-gradient(135deg,#fff,#FF8FB8)' }} />Start AI Shopping
              </button>
              <button onClick={() => navigate('/shop')} className="hoverable" style={{ background: '#fff', color: '#111', border: '1px solid #E5E5E8', borderRadius: 0, padding: '16px 28px', fontSize: 15, fontWeight: 600 }}>
                Shop New Arrivals
              </button>
            </div>
            <div style={{ display: 'flex', gap: 26, flexWrap: 'wrap' }}>
              {heroTrust.map((t) => (
                <span key={t} style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 13, fontWeight: 500, color: '#3a3a3d' }}><span style={{ color: '#111' }}>✓</span>{t}</span>
              ))}
            </div>
          </div>
          <div style={{ position: 'relative', height: 520 }}>
            <div style={{ position: 'absolute', inset: '40px 0 0 0', borderRadius: 0, overflow: 'hidden', background: '#E5E5E8' }}>
              <div style={{ width: '100%', height: '100%', filter: 'grayscale(.15)', backgroundImage: `url('${img(modelIds[1], 900)}')`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
            </div>
            <div style={{ position: 'absolute', left: -18, bottom: 48, background: '#fff', border: '1px solid #E5E5E8', borderRadius: 0, padding: '16px 18px', boxShadow: '0 18px 50px rgba(17,17,17,.12)', width: 230, animation: 'zpop .6s ease .3s both' }}>
              <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '.06em', color: '#6F7177', marginBottom: 8 }}>AI MATCH</div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
                <span style={{ fontFamily: "'Plus Jakarta Sans'", fontWeight: 700, fontSize: 15 }}>Evening Edit</span>
                <span style={{ fontFamily: "'Plus Jakarta Sans'", fontWeight: 800, fontSize: 18 }}>96%</span>
              </div>
              <div style={{ height: 6, borderRadius: 0, background: '#F0F0F2', overflow: 'hidden' }}><div style={{ width: '96%', height: '100%', background: 'linear-gradient(90deg,#C41E5C,#FF8FB8)' }} /></div>
            </div>
          </div>
        </div>
      </section>

      <section className="z-container" style={{ padding: '64px 40px' }}>
        <div className="grid-4">
          {usps.map((u) => (
            <div key={u.title} className="usp-card" style={{ borderRadius: 0, padding: '28px 24px' }}>
              <div className="usp-card__bar" />
              <div className="usp-card__icon" style={{ borderRadius: 0, marginBottom: 18 }}>{u.icon}</div>
              <div style={{ fontFamily: "'Plus Jakarta Sans'", fontWeight: 700, fontSize: 16.5, marginBottom: 7, letterSpacing: '-.005em' }}>{u.title}</div>
              <div style={{ fontSize: 13.5, color: '#6F7177', lineHeight: 1.6 }}>{u.text}</div>
            </div>
          ))}
        </div>
      </section>

      <SectionHeader eyebrow="CURATED EDITS" title="Shop by Category" onViewAll={() => navigate('/shop')} />
      <section className="z-container" style={{ padding: '0 40px 72px' }}>
        <div className="grid-6">
          {categories.map((c) => (
            <div key={c.name} onClick={() => navigate(`/shop${categoryParam(c.name) ? `?category=${categoryParam(c.name)}` : ''}`)} className="category-tile">
              <div className="category-tile__img" style={{ backgroundImage: `url('${c.img}')` }} />
              <div className="category-tile__scrim" />
              <div style={{ position: 'absolute', left: 14, right: 14, bottom: 14, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, color: '#fff' }}>
                <div>
                  <div style={{ fontFamily: "'Plus Jakarta Sans'", fontWeight: 700, fontSize: 15.5, letterSpacing: '-.005em' }}>{c.name}</div>
                  <div style={{ fontSize: 11, opacity: 0.75, marginTop: 2 }}>Shop the edit</div>
                </div>
                <span className="category-tile__arrow">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section style={{ background: '#FAFAFA', borderTop: '1px solid #E5E5E8', borderBottom: '1px solid #E5E5E8' }}>
        <div className="z-container" style={{ padding: '72px 40px' }}>
          <SectionHeaderInline eyebrow="JUST DROPPED" title="New Arrivals" onViewAll={() => navigate('/shop')} />
          <div className="grid-4">
            {newArrivalIds.map((id) => { const p = byId(id); return p ? <ProductCard key={id} product={p} /> : null; })}
          </div>
        </div>
      </section>

      <section className="z-container" style={{ padding: '72px 40px' }}>
        <SectionHeaderInline eyebrow="LOVED BY MANY" title="Best Sellers" onViewAll={() => navigate('/shop')} />
        <div className="grid-4">
          {bestSellerIds.map((id) => { const p = byId(id); return p ? <ProductCard key={id} product={p} /> : null; })}
        </div>
      </section>

      <section className="z-container" style={{ padding: '24px 40px 88px' }}>
        <div style={{ marginBottom: 32 }}>
          <div style={{ fontSize: 13, fontWeight: 600, letterSpacing: '.08em', color: '#6F7177', marginBottom: 8 }}>TRENDING NOW</div>
          <h2 style={{ fontFamily: "'Plus Jakarta Sans'", fontWeight: 700, fontSize: 40, letterSpacing: '-.01em' }}>The Editorial Collection</h2>
        </div>
        <div className="editorial-grid" style={{ minHeight: 640 }}>
          {editorial.map((e) => (
            <div key={e.name} onClick={() => navigate('/shop')} className="editorial-tile">
              <div className="editorial-tile__img" style={{ backgroundImage: `url('${e.img}')` }} />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg,transparent 35%,rgba(17,17,17,.8))' }} />
              <div style={{ position: 'absolute', left: 28, right: 28, bottom: 28, color: '#fff' }}>
                <div style={{ fontFamily: "'Plus Jakarta Sans'", fontWeight: 800, fontSize: 30, letterSpacing: '-.01em', marginBottom: 16 }}>{e.name}</div>
                <span className="editorial-tile__cta">Explore the edit <span>→</span></span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section style={{ background: 'radial-gradient(120% 90% at 84% -12%,rgba(224,64,125,.32),transparent 56%),linear-gradient(135deg,#1A1A1D 0%,#4A0F2C 30%,#C41E5C 55%,#E0407D 78%,#FF8FB8 135%)', color: '#fff', boxShadow: 'inset 0 1px 0 rgba(224,64,125,.4)' }}>
        <div className="z-container split-even" style={{ padding: '84px 40px', gridTemplateColumns: '1fr 1.1fr' }}>
          <div style={{ background: 'rgba(255,255,255,.06)', border: '1px solid rgba(255,255,255,.16)', borderRadius: 0, padding: 24, backdropFilter: 'blur(8px)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
              <span style={{ width: 9, height: 9, borderRadius: '50%', background: '#fff', boxShadow: '0 0 12px #fff' }} />
              <span style={{ fontSize: 13, fontWeight: 600, letterSpacing: '.05em' }}>ZENIKLY AI</span>
            </div>
            <div style={{ display: 'flex', gap: 16, marginBottom: 16 }}>
              {previewGenders.map((g) => (
                <span
                  key={g}
                  onClick={() => setPreviewGender(g)}
                  className="hoverable"
                  style={{ cursor: 'pointer', fontSize: 12, fontWeight: 700, letterSpacing: '.04em', paddingBottom: 6, borderBottom: previewGender === g ? '2px solid #fff' : '2px solid transparent', color: previewGender === g ? '#fff' : 'rgba(255,255,255,.55)' }}
                >
                  {g.toUpperCase()}
                </span>
              ))}
            </div>
            <div style={{ background: 'rgba(255,255,255,.08)', borderRadius: 0, padding: '14px 16px', fontSize: 14, marginBottom: 12, maxWidth: '80%' }}>What's the occasion?</div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 18 }}>
              {previewOccasions.map((o) => (
                <span
                  key={o}
                  onClick={() => setPreviewOccasion(o)}
                  className="hoverable"
                  style={{ cursor: 'pointer', background: previewOccasion === o ? '#fff' : 'transparent', color: previewOccasion === o ? '#111' : '#fff', border: previewOccasion === o ? 'none' : '1px solid rgba(255,255,255,.3)', borderRadius: 0, padding: '8px 14px', fontSize: 13, fontWeight: previewOccasion === o ? 600 : 500 }}
                >
                  {o}
                </span>
              ))}
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 14 }}>
              {previewProducts.map((p, idx) => p && (
                <div key={p.name} onClick={() => 'id' in p && navigate(`/product/${p.id}`)} className="hoverable" style={{ cursor: 'id' in p ? 'pointer' : 'default', background: 'rgba(255,255,255,.95)', borderRadius: 0, overflow: 'hidden' }}>
                  <div style={{ aspectRatio: '1', background: '#E5E5E8' }}><div style={{ width: '100%', height: '100%', backgroundImage: `url('${p.img}')`, backgroundSize: 'cover', backgroundPosition: 'center' }} /></div>
                  <div style={{ padding: '8px 9px', color: '#111' }}>
                    <div style={{ fontSize: 11.5, fontWeight: 700, marginBottom: 2, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{p.name}</div>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <span style={{ fontSize: 10.5, color: '#6F7177' }}>${p.price}</span>
                      <span style={{ fontSize: 10, fontWeight: 700, color: '#C41E5C' }}>{previewMatches[idx]}%</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: '1px solid rgba(255,255,255,.16)', paddingTop: 14 }}>
              <span style={{ fontSize: 12.5, color: 'rgba(255,255,255,.7)' }}>Total for this edit</span>
              <span style={{ fontSize: 19, fontWeight: 800 }}>${previewTotal}</span>
            </div>
          </div>
          <div>
            <h2 style={{ fontFamily: "'Plus Jakarta Sans'", fontWeight: 800, fontSize: 44, lineHeight: 1.08, letterSpacing: '-.02em', marginBottom: 18 }}>Let Zenikly AI<br />Style You</h2>
            <p style={{ fontSize: 17, lineHeight: 1.6, color: 'rgba(255,255,255,.78)', maxWidth: 480, marginBottom: 28 }}>
              Tell us your occasion, category, and budget. Zenikly AI will recommend the best products and complete looks for you.
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginBottom: 30, maxWidth: 480 }}>
              {aiFeatures.map((f) => (
                <div key={f} style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 14, fontWeight: 500 }}>
                  <span style={{ width: 22, height: 22, borderRadius: 0, background: 'rgba(255,255,255,.16)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12 }}>✓</span>{f}
                </div>
              ))}
            </div>
            <button onClick={() => navigate('/ai')} className="hoverable" style={{ background: '#fff', color: '#111', border: 'none', borderRadius: 0, padding: '16px 30px', fontSize: 15, fontWeight: 700 }}>Ask AI Stylist →</button>
          </div>
        </div>
      </section>

      <section className="z-container split-even" style={{ padding: '84px 40px' }}>
        <div style={{ position: 'relative' }}>
          <div style={{ position: 'absolute', left: -20, top: -20, right: 32, bottom: 32, background: 'linear-gradient(135deg,#1A1A1D 0%,#4A0F2C 45%,#C41E5C 100%)', zIndex: 0 }} />
          <div style={{ position: 'relative', aspectRatio: '4/3', overflow: 'hidden', background: '#E5E5E8', zIndex: 1, boxShadow: '0 30px 70px rgba(17,17,17,.22)' }}>
            <div style={{ width: '100%', height: '100%', filter: 'grayscale(.55) contrast(1.05)', backgroundImage: `url('${img(modelIds[2], 900)}')`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
          </div>
          <div style={{ position: 'absolute', right: -24, bottom: -24, zIndex: 2, background: '#fff', border: '1px solid #E5E5E8', padding: '18px 22px', boxShadow: '0 20px 50px rgba(17,17,17,.16)', display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: 40, height: 40, background: 'linear-gradient(135deg,#1A1A1D,#4A0F2C 55%,#C41E5C)', color: '#fff', fontSize: 16 }}>★</div>
            <div>
              <div style={{ fontFamily: "'Plus Jakarta Sans'", fontWeight: 800, fontSize: 18, lineHeight: 1 }}>4.9 / 5</div>
              <div style={{ fontSize: 11.5, color: '#6F7177', marginTop: 3 }}>from 240K+ customers</div>
            </div>
          </div>
        </div>
        <div>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 13, fontWeight: 600, letterSpacing: '.08em', color: '#6F7177', marginBottom: 16 }}>
            <span style={{ width: 7, height: 7, borderRadius: '50%', background: 'linear-gradient(135deg,#C41E5C,#FF8FB8)' }} />ABOUT ZENIKLY
          </div>
          <h2 style={{ fontFamily: "'Plus Jakarta Sans'", fontWeight: 800, fontSize: 38, letterSpacing: '-.015em', marginBottom: 20, lineHeight: 1.14 }}>Premium fashion,<br />intelligently personal</h2>
          <p style={{ fontSize: 17, lineHeight: 1.7, color: '#6F7177', marginBottom: 34, maxWidth: 460 }}>
            Zenikly blends premium fashion retail with intelligent personalization to create a smarter shopping experience — curated edits, complete looks, and recommendations that actually fit you.
          </p>
          <div style={{ display: 'flex', alignItems: 'stretch' }}>
            <Stat value="240K+" label="Styled customers" />
            <div style={{ width: 1, background: '#E5E5E8', margin: '4px 32px' }} />
            <Stat value="4.9" label="Avg. rating" />
            <div style={{ width: 1, background: '#E5E5E8', margin: '4px 32px' }} />
            <Stat value="98%" label="Match accuracy" />
          </div>
        </div>
      </section>

      <section style={{ background: '#FAFAFA', borderTop: '1px solid #E5E5E8', borderBottom: '1px solid #E5E5E8' }}>
        <div className="z-container" style={{ padding: '72px 40px' }}>
          <div style={{ textAlign: 'center', marginBottom: 40 }}>
            <div style={{ fontSize: 13, fontWeight: 600, letterSpacing: '.08em', color: '#6F7177', marginBottom: 10 }}>REVIEWS</div>
            <h2 style={{ fontFamily: "'Plus Jakarta Sans'", fontWeight: 700, fontSize: 34, letterSpacing: '-.01em' }}>Loved by our community</h2>
          </div>
          <div className="grid-3">
            {testimonials.map((t) => (
              <div key={t.name} style={{ background: '#fff', border: '1px solid #E5E5E8', borderRadius: 0, padding: 26 }}>
                <div style={{ color: '#111', fontSize: 14, letterSpacing: 2, marginBottom: 14 }}>★★★★★</div>
                <p style={{ fontSize: 15, lineHeight: 1.6, color: '#2A2B31', marginBottom: 20 }}>"{t.quote}"</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{ width: 40, height: 40, borderRadius: '50%', background: '#E5E5E8', overflow: 'hidden' }}>
                    <div style={{ width: '100%', height: '100%', backgroundImage: `url('${t.img}')`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
                  </div>
                  <div><div style={{ fontWeight: 600, fontSize: 14 }}>{t.name}</div><div style={{ fontSize: 12, color: '#6F7177' }}>{t.role}</div></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ background: '#0D0D10', textAlign: 'center', color: '#fff', position: 'relative', overflow: 'hidden', padding: '72px 40px 36px' }}>
        <h2 style={{ fontFamily: "'Plus Jakarta Sans'", fontWeight: 800, fontSize: 40, letterSpacing: '-.02em', marginBottom: 14, position: 'relative' }}>Stay in Style</h2>
        <p style={{ fontSize: 17, color: 'rgba(255,255,255,.72)', maxWidth: 520, margin: '0 auto 30px', position: 'relative' }}>
          Sign up to receive new arrivals, exclusive drops, and curated recommendations.
        </p>
        <form onSubmit={(e) => e.preventDefault()} style={{ display: 'flex', gap: 10, maxWidth: 480, margin: '0 auto', position: 'relative', flexWrap: 'wrap' }}>
          <input placeholder="Enter your email" style={{ flex: 1, minWidth: 200, background: 'rgba(255,255,255,.1)', border: '1px solid rgba(255,255,255,.2)', borderRadius: 0, padding: '15px 18px', fontSize: 15, color: '#fff', outline: 'none' }} />
          <button style={{ background: '#fff', color: '#111', border: 'none', borderRadius: 0, padding: '15px 26px', fontSize: 15, fontWeight: 700 }}>Subscribe</button>
        </form>
      </section>

      <section style={{ position: 'relative', zIndex: 5, background: '#0D0D10', overflow: 'hidden' }}>
        <TextLoop
          text="Explore ✦ Ideas"
          shape="wave"
          speed={115}
          direction="forward"
          separator="✦"
          curviness={20}
          fontSize={17}
          fontWeight={900}
          letterSpacing={4}
          uppercase
          gradient={['#4A0F2C', '#C41E5C', '#FF8FB8']}
          ribbon
          ribbonColor="#ffffff"
          ribbonWidth={40}
          pauseOnHover={false}
        />
      </section>
    </main>
  );
}

function SectionHeader({ eyebrow, title, onViewAll }: { eyebrow: string; title: string; onViewAll: () => void }) {
  return (
    <section className="z-container" style={{ padding: '40px 40px 0' }}>
      <SectionHeaderInline eyebrow={eyebrow} title={title} onViewAll={onViewAll} />
    </section>
  );
}

function SectionHeaderInline({ eyebrow, title, onViewAll }: { eyebrow: string; title: string; onViewAll: () => void }) {
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 28, flexWrap: 'wrap', gap: 12 }}>
      <div>
        <div style={{ fontSize: 13, fontWeight: 600, letterSpacing: '.08em', color: '#6F7177', marginBottom: 8 }}>{eyebrow}</div>
        <h2 style={{ fontFamily: "'Plus Jakarta Sans'", fontWeight: 700, fontSize: 34, letterSpacing: '-.01em' }}>{title}</h2>
      </div>
      <span onClick={onViewAll} style={{ fontSize: 14, fontWeight: 600, cursor: 'pointer', borderBottom: '1px solid #111', paddingBottom: 2 }}>View all</span>
    </div>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <div style={{ fontFamily: "'Plus Jakarta Sans'", fontWeight: 800, fontSize: 30 }}>{value}</div>
      <div style={{ fontSize: 13, color: '#6F7177' }}>{label}</div>
    </div>
  );
}
