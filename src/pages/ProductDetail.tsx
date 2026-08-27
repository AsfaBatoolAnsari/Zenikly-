import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { byId, products } from '../data/products';
import { useGoHome } from '../context/SplashContext';

const detailFeatures = [
  {
    icon: (
      <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 3h12l3 5-9 13L3 8l3-5Z" />
        <path d="M3 8h18M9 3l3 5 3-5M12 8l-2.5 13M12 8l2.5 13" />
      </svg>
    ),
    title: 'Premium Materials',
    text: 'Carefully sourced finishes that age beautifully with wear.',
  },
  {
    icon: (
      <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2 2 7l10 5 10-5-10-5Z" />
        <path d="M2 12l10 5 10-5" />
      </svg>
    ),
    title: 'Considered Design',
    text: 'Built for real use, not just the shelf.',
  },
  {
    icon: (
      <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20.2 12.2a6 6 0 0 0-8.5-8.5L5 10.5V19h8.5l6.7-6.8Z" />
        <path d="M16 8 3 21" />
      </svg>
    ),
    title: 'Lightweight Feel',
    text: 'Structured yet comfortable for all-day wear.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="#fff">
        <path d="M12 2.5l2.1 6.4 6.4 2.1-6.4 2.1-2.1 6.4-2.1-6.4-6.4-2.1 6.4-2.1L12 2.5Z" />
      </svg>
    ),
    title: 'Elegant Details',
    text: 'Refined hardware and finishing, built to last.',
  },
];
const fitsInside = [{ icon: '📱', name: 'Phone' }, { icon: '👛', name: 'Wallet' }, { icon: '🔑', name: 'Keys' }, { icon: '💄', name: 'Lipstick' }, { icon: '🕶️', name: 'Sunglasses' }];
const reviewBars = [{ star: '5', pct: 82 }, { star: '4', pct: 12 }, { star: '3', pct: 4 }, { star: '2', pct: 1 }, { star: '1', pct: 1 }];
const reviewTags = ['Great quality', 'Elegant look', 'Perfect size', 'Worth the price'];
const reviewCards = [
  { name: 'Mariam A.', text: 'The quality is exceptional and it goes from desk to dinner effortlessly. Worth every penny.', img: 'https://images.unsplash.com/photo-1485462537746-965f33f7f6a7?auto=format&fit=crop&w=120&q=80' },
  { name: 'Priya N.', text: 'Perfect size — holds everything without looking bulky. Feels genuinely premium.', img: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=120&q=80' },
  { name: 'Hannah K.', text: 'Elegant, well-made, and surprisingly versatile. Already my most-used piece.', img: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=120&q=80' },
];
const faqData = [
  { title: 'Delivery', body: 'Free standard shipping on orders over $150 (2–4 business days). Express delivery available at checkout (1–2 business days). All orders are tracked and insured.' },
  { title: 'Returns', body: 'Enjoy 30-day hassle-free returns. Items must be unused with original tags. Return shipping is free for store credit, or a flat $6 for refunds to original payment.' },
  { title: 'Care Instructions', body: 'Wipe with a soft dry cloth. Avoid prolonged exposure to moisture and direct sunlight. Condition periodically to maintain its finish.' },
  { title: 'Product Details', body: 'Premium materials, considered construction, imported. See the description above for piece-specific details.' },
];

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const goHome = useGoHome();
  const { add } = useCart();
  const product = id ? byId(id) : undefined;

  const [activeThumb, setActiveThumb] = useState(0);
  const [color, setColor] = useState(product?.colors[0]?.name ?? '');
  const [qty, setQty] = useState(1);
  const [openFaq, setOpenFaq] = useState('Delivery');

  if (!product) {
    return (
      <main className="page-enter z-container" style={{ padding: '80px 40px', textAlign: 'center' }}>
        <h1>Product not found</h1>
        <button onClick={() => navigate('/shop')} style={{ marginTop: 16, background: '#111', color: '#fff', border: 'none', borderRadius: 0, padding: '14px 26px', fontSize: 14, fontWeight: 600 }}>Back to shop</button>
      </main>
    );
  }

  const styleWith = products.filter((p) => p.category !== product.category).slice(0, 4);
  const gallery = product.gallery.length ? product.gallery : [product.img];

  return (
    <main className="page-enter z-container" style={{ padding: '32px 40px 90px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: '#6F7177', marginBottom: 24 }}>
        <span onClick={goHome} style={{ cursor: 'pointer' }}>Home</span><span>/</span>
        <span onClick={() => navigate(`/shop?category=${product.category}`)} style={{ cursor: 'pointer' }}>{product.category}</span><span>/</span>
        <span style={{ color: '#111' }}>{product.name}</span>
      </div>

      <div className="split-hero" style={{ gridTemplateColumns: '1.1fr 1fr', marginBottom: 80 }}>
        <div style={{ display: 'flex', gap: 14 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {gallery.map((g, i) => (
              <div key={g} onClick={() => setActiveThumb(i)} style={{ width: 74, height: 92, borderRadius: 0, overflow: 'hidden', background: '#E5E5E8', border: `1px solid ${activeThumb === i ? '#111111' : '#E5E5E8'}`, cursor: 'pointer' }}>
                <div style={{ width: '100%', height: '100%', backgroundImage: `url('${g}')`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
              </div>
            ))}
          </div>
          <div style={{ flex: 1, aspectRatio: '4/5', borderRadius: 0, overflow: 'hidden', background: '#E5E5E8' }}>
            <div style={{ width: '100%', height: '100%', backgroundImage: `url('${gallery[activeThumb]}')`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
          </div>
        </div>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14, flexWrap: 'wrap' }}>
            {product.tag && <span style={{ background: '#111', color: '#fff', fontSize: 10.5, fontWeight: 700, letterSpacing: '.05em', padding: '5px 10px', borderRadius: 0 }}>{product.tag}</span>}
            <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 13, color: '#6F7177' }}><span style={{ color: '#111' }}>★ {product.rating}</span><span>· 214 reviews</span></div>
          </div>
          <h1 style={{ fontFamily: "'Plus Jakarta Sans'", fontWeight: 800, fontSize: 34, letterSpacing: '-.01em', marginBottom: 12 }}>{product.name}</h1>
          <div style={{ fontFamily: "'Plus Jakarta Sans'", fontWeight: 800, fontSize: 28, marginBottom: 18 }}>${product.price}</div>
          <p style={{ fontSize: 15.5, color: '#6F7177', lineHeight: 1.6, marginBottom: 26 }}>{product.description}</p>

          <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 10 }}>Color — <span style={{ color: '#6F7177', fontWeight: 500 }}>{color}</span></div>
          <div style={{ display: 'flex', gap: 10, marginBottom: 24 }}>
            {product.colors.map((c) => (
              <div key={c.name} onClick={() => setColor(c.name)} title={c.name} style={{ width: 40, height: 40, borderRadius: 0, background: c.hex, border: `2px solid ${color === c.name ? '#111111' : '#E5E5E8'}`, cursor: 'pointer', boxShadow: 'inset 0 0 0 2px #fff' }} />
            ))}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 22, flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', alignItems: 'center', border: '1px solid #E5E5E8', borderRadius: 0, overflow: 'hidden' }}>
              <button onClick={() => setQty((q) => Math.max(1, q - 1))} style={{ width: 44, height: 46, border: 'none', background: '#fff', fontSize: 18 }}>−</button>
              <div style={{ width: 46, textAlign: 'center', fontWeight: 600 }}>{qty}</div>
              <button onClick={() => setQty((q) => q + 1)} style={{ width: 44, height: 46, border: 'none', background: '#fff', fontSize: 18 }}>+</button>
            </div>
            <div style={{ fontSize: 13, color: '#6F7177' }}>In stock · ships in 1–2 days</div>
          </div>

          <div style={{ display: 'flex', gap: 12, marginBottom: 14, flexWrap: 'wrap' }}>
            <button onClick={() => { add(product, color, qty); navigate('/cart'); }} className="hoverable" style={{ flex: 1, minWidth: 140, background: '#1A1A1D', color: '#fff', border: 'none', borderRadius: 0, padding: 16, fontSize: 15, fontWeight: 600 }}>Add to Bag</button>
            <button onClick={() => { add(product, color, qty); navigate('/checkout'); }} className="hoverable" style={{ flex: 1, minWidth: 120, background: '#fff', color: '#111', border: '1px solid #111', borderRadius: 0, padding: 16, fontSize: 15, fontWeight: 600 }}>Buy Now</button>
            <button style={{ width: 54, border: '1px solid #E5E5E8', background: '#fff', borderRadius: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#111" strokeWidth="1.6"><path d="M12 20s-7-4.6-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.4-7 10-7 10z" /></svg>
            </button>
          </div>

          <div style={{ background: 'linear-gradient(135deg,#1A1A1D 0%,#4A0F2C 30%,#C41E5C 55%,#E0407D 78%,#FF8FB8 150%)', borderRadius: 0, padding: 22, color: '#fff', marginTop: 14 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, fontWeight: 700 }}><span style={{ width: 7, height: 7, borderRadius: '50%', background: '#fff', boxShadow: '0 0 8px #fff' }} />Why Zenikly AI Picked This</div>
              <div style={{ fontFamily: "'Plus Jakarta Sans'", fontWeight: 800, fontSize: 18 }}>{Math.round(90 + product.rating)}%</div>
            </div>
            <p style={{ fontSize: 14, lineHeight: 1.55, color: 'rgba(255,255,255,.82)' }}>
              This piece matches a {product.styles[0]?.toLowerCase() ?? 'refined'} style, works for {product.occasions[0]?.toLowerCase() ?? 'everyday wear'}, and fits a mid-range budget.
            </p>
          </div>
        </div>
      </div>

      <section style={{ marginBottom: 80 }}>
        <h2 style={{ fontFamily: "'Plus Jakarta Sans'", fontWeight: 700, fontSize: 28, letterSpacing: '-.01em', marginBottom: 6 }}>In the Detail</h2>
        <p style={{ fontSize: 15, color: '#6F7177', marginBottom: 26 }}>Crafted to be looked at closely.</p>
        <div className="grid-4">
          {gallery.slice(0, 4).map((g, i) => (
            <div key={g + i} style={{ borderRadius: 0, overflow: 'hidden', background: '#E5E5E8', position: 'relative', aspectRatio: '1' }}>
              <div style={{ width: '100%', height: '100%', backgroundImage: `url('${g}')`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
              <div style={{ position: 'absolute', inset: 'auto 0 0 0', background: 'linear-gradient(transparent,rgba(17,17,17,.7))', padding: '24px 16px 14px', color: '#fff', fontSize: 13, fontWeight: 600 }}>
                {['Texture', 'Detail', 'Hardware', 'Interior'][i] ?? 'Detail'}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section style={{ marginBottom: 80 }}>
        <div className="grid-4">
          {detailFeatures.map((f) => (
            <div key={f.title} className="usp-card" style={{ borderRadius: 0, padding: '26px 22px' }}>
              <div className="usp-card__bar" />
              <div className="usp-card__icon" style={{ width: 44, height: 44, borderRadius: 0, marginBottom: 16 }}>{f.icon}</div>
              <div style={{ fontFamily: "'Plus Jakarta Sans'", fontWeight: 700, fontSize: 15.5, marginBottom: 6 }}>{f.title}</div>
              <div style={{ fontSize: 13, color: '#6F7177', lineHeight: 1.6 }}>{f.text}</div>
            </div>
          ))}
        </div>
      </section>

      {product.category === 'Bags' && (
        <section style={{ background: 'linear-gradient(135deg,#F5F5F6,#EDEFF3)', border: '1px solid #E5E5E8', borderRadius: 0, padding: 40, marginBottom: 80, display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: 40, alignItems: 'center' }} className="split-hero">
          <div>
            <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: '.07em', color: '#6F7177', marginBottom: 12 }}>EVERYDAY READY</div>
            <h2 style={{ fontFamily: "'Plus Jakarta Sans'", fontWeight: 700, fontSize: 28, letterSpacing: '-.01em', marginBottom: 12 }}>What Fits Inside</h2>
            <p style={{ fontSize: 15, color: '#6F7177', lineHeight: 1.55 }}>A deceptively spacious interior keeps your essentials organized — from phone to sunglasses, with room to spare.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5,1fr)', gap: 14 }}>
            {fitsInside.map((f) => (
              <div key={f.name} style={{ textAlign: 'center' }}>
                <div style={{ aspectRatio: '1', background: '#fff', border: '1px solid #E5E5E8', borderRadius: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 30, marginBottom: 10 }}>{f.icon}</div>
                <div style={{ fontSize: 12.5, fontWeight: 600 }}>{f.name}</div>
              </div>
            ))}
          </div>
        </section>
      )}

      <section style={{ marginBottom: 80 }}>
        <h2 style={{ fontFamily: "'Plus Jakarta Sans'", fontWeight: 700, fontSize: 28, letterSpacing: '-.01em', marginBottom: 26 }}>Customer Reviews</h2>
        <div style={{ display: 'grid', gridTemplateColumns: '280px 1fr', gap: 40, alignItems: 'start' }} className="split-hero">
          <div style={{ background: '#FAFAFA', border: '1px solid #E5E5E8', borderRadius: 0, padding: 28, textAlign: 'center' }}>
            <div style={{ fontFamily: "'Plus Jakarta Sans'", fontWeight: 800, fontSize: 48, lineHeight: 1 }}>{product.rating}</div>
            <div style={{ color: '#111', fontSize: 15, letterSpacing: 2, margin: '8px 0 4px' }}>★★★★★</div>
            <div style={{ fontSize: 13, color: '#6F7177', marginBottom: 20 }}>Based on 214 reviews</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {reviewBars.map((b) => (
                <div key={b.star} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12 }}>
                  <span style={{ width: 10, color: '#6F7177' }}>{b.star}</span>
                  <div style={{ flex: 1, height: 6, borderRadius: 0, background: '#E5E5E8', overflow: 'hidden' }}><div style={{ width: `${b.pct}%`, height: '100%', background: '#111' }} /></div>
                  <span style={{ width: 30, textAlign: 'right', color: '#6F7177' }}>{b.pct}%</span>
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7, marginTop: 20, justifyContent: 'center' }}>
              {reviewTags.map((t) => <span key={t} style={{ background: '#fff', border: '1px solid #E5E5E8', borderRadius: 0, padding: '6px 11px', fontSize: 12, fontWeight: 500 }}>{t}</span>)}
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {reviewCards.map((r) => (
              <div key={r.name} style={{ background: '#fff', border: '1px solid #E5E5E8', borderRadius: 0, padding: '22px 24px' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <div style={{ width: 40, height: 40, borderRadius: '50%', background: '#E5E5E8', overflow: 'hidden' }}><div style={{ width: '100%', height: '100%', backgroundImage: `url('${r.img}')`, backgroundSize: 'cover', backgroundPosition: 'center' }} /></div>
                    <div><div style={{ fontWeight: 600, fontSize: 14 }}>{r.name}</div><div style={{ fontSize: 11.5, color: '#6F7177' }}>Verified Purchase</div></div>
                  </div>
                  <div style={{ color: '#111', fontSize: 12, letterSpacing: 1 }}>★★★★★</div>
                </div>
                <p style={{ fontSize: 14, color: '#2A2B31', lineHeight: 1.6 }}>"{r.text}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ marginBottom: 80 }}>
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 24, flexWrap: 'wrap', gap: 12 }}>
          <div>
            <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: '.07em', color: '#6F7177', marginBottom: 8 }}>CURATED BY ZENIKLY AI</div>
            <h2 style={{ fontFamily: "'Plus Jakarta Sans'", fontWeight: 700, fontSize: 28, letterSpacing: '-.01em' }}>Style It With</h2>
          </div>
          <button onClick={() => navigate(`/look?anchor=${product.id}`)} className="hoverable" style={{ background: '#1A1A1D', color: '#fff', border: 'none', borderRadius: 0, padding: '13px 24px', fontSize: 14, fontWeight: 600 }}>Complete the Look →</button>
        </div>
        <div className="grid-4">
          {styleWith.map((p) => (
            <div key={p.id} onClick={() => navigate(`/look?anchor=${product.id}`)} className="hoverable" style={{ cursor: 'pointer', background: '#fff', border: '1px solid #E5E5E8', borderRadius: 0, overflow: 'hidden' }}>
              <div style={{ aspectRatio: '3/4', background: '#E5E5E8' }}><div style={{ width: '100%', height: '100%', backgroundImage: `url('${p.img}')`, backgroundSize: 'cover', backgroundPosition: 'center' }} /></div>
              <div style={{ padding: '13px 15px 16px' }}>
                <div style={{ fontSize: 11.5, color: '#6F7177', marginBottom: 3 }}>{p.category}</div>
                <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 4 }}>{p.name}</div>
                <div style={{ fontWeight: 700, fontSize: 14 }}>${p.price}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 style={{ fontFamily: "'Plus Jakarta Sans'", fontWeight: 700, fontSize: 28, letterSpacing: '-.01em', marginBottom: 22 }}>Delivery, Returns & Details</h2>
        <div style={{ maxWidth: 820 }}>
          {faqData.map((f) => {
            const open = openFaq === f.title;
            return (
              <div key={f.title} style={{ borderBottom: '1px solid #E5E5E8' }}>
                <div onClick={() => setOpenFaq(open ? '' : f.title)} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '20px 4px', cursor: 'pointer', fontFamily: "'Plus Jakarta Sans'", fontWeight: 600, fontSize: 16 }}>
                  {f.title}<span style={{ fontSize: 20, color: '#6F7177' }}>{open ? '−' : '+'}</span>
                </div>
                {open && <div style={{ padding: '0 4px 22px', fontSize: 14.5, color: '#6F7177', lineHeight: 1.6 }}>{f.body}</div>}
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}
