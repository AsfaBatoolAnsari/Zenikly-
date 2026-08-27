import { useNavigate, useSearchParams } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { byId, modelIds, products, img } from '../data/products';

const lookChips = ['More Affordable', 'More Premium', 'Different Color', 'Similar Style'];

export default function CompleteTheLook() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const { add } = useCart();

  const anchorId = params.get('anchor');
  const anchor = anchorId ? byId(anchorId) : products[0];
  if (!anchor) return null;

  const complements = products.filter((p) => p.category !== anchor.category).slice(0, 4);
  const lookItems = [anchor, ...complements];
  const subtotal = lookItems.reduce((a, p) => a + p.price, 0);
  const saving = Math.round(subtotal * 0.1);
  const total = subtotal - saving;

  const addAllToBag = () => {
    lookItems.forEach((p) => add(p, p.colors[0]?.name ?? 'Default'));
    navigate('/cart');
  };

  return (
    <main className="page-enter z-container" style={{ padding: '36px 40px 90px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: '#6F7177', marginBottom: 22 }}>
        <span onClick={() => navigate(`/product/${anchor.id}`)} style={{ cursor: 'pointer' }}>{anchor.name}</span><span>/</span><span style={{ color: '#111' }}>Complete the Look</span>
      </div>
      <div className="split-hero" style={{ gridTemplateColumns: '1fr 1.05fr', alignItems: 'start' }}>
        <div className="sticky-panel" style={{ position: 'sticky', top: 'calc(var(--header-h, 114px) + 16px)' }}>
          <div style={{ position: 'relative', aspectRatio: '4/5', borderRadius: 0, overflow: 'hidden', background: '#111' }}>
            <div style={{ width: '100%', height: '100%', filter: 'grayscale(.25)', backgroundImage: `url('${img(modelIds[3], 900)}')`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg,transparent 50%,rgba(17,17,17,.72))' }} />
            <div style={{ position: 'absolute', left: 24, right: 24, bottom: 24, color: '#fff' }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 7, background: 'rgba(255,255,255,.16)', border: '1px solid rgba(255,255,255,.25)', borderRadius: 0, padding: '6px 12px', fontSize: 11.5, fontWeight: 600, marginBottom: 12 }}>
                <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#fff' }} />AI Styled Look
              </div>
              <div style={{ fontFamily: "'Plus Jakarta Sans'", fontWeight: 700, fontSize: 24 }}>The Polished Day-to-Evening Edit</div>
            </div>
          </div>
        </div>
        <div>
          <h1 style={{ fontFamily: "'Plus Jakarta Sans'", fontWeight: 800, fontSize: 36, letterSpacing: '-.02em', marginBottom: 8 }}>Complete Your Look</h1>
          <p style={{ fontSize: 16, color: '#6F7177', marginBottom: 18 }}>Curated by Zenikly AI to complement your selected product.</p>
          <div style={{ background: 'linear-gradient(135deg,#1A1A1D,#4A0F2C 30%,#C41E5C 55%,#E0407D 78%,#FF8FB8 160%)', borderRadius: 0, padding: '16px 18px', color: '#fff', fontSize: 14, lineHeight: 1.5, marginBottom: 22, display: 'flex', gap: 11, alignItems: 'flex-start' }}>
            <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#fff', boxShadow: '0 0 8px #fff', marginTop: 5, flexShrink: 0 }} />
            <span><span style={{ fontWeight: 700 }}>Zenikly AI:</span> Curated for a polished day-to-evening look.</span>
          </div>

          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 22 }}>
            {lookChips.map((c) => <span key={c} className="hoverable" style={{ border: '1px solid #E5E5E8', background: '#fff', borderRadius: 0, padding: '9px 15px', fontSize: 13, fontWeight: 500, cursor: 'pointer' }}>{c}</span>)}
          </div>

          <div style={{ border: '1px solid #E5E5E8', borderRadius: 0, overflow: 'hidden', marginBottom: 22 }}>
            {lookItems.map((p, i) => (
              <div key={p.id} style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '16px 18px', borderBottom: '1px solid #F0F0F2', background: i === 0 ? '#FAFAFA' : '#fff' }}>
                <div onClick={() => navigate(`/product/${p.id}`)} style={{ width: 64, height: 80, borderRadius: 0, overflow: 'hidden', background: '#E5E5E8', flexShrink: 0, cursor: 'pointer' }}>
                  <div style={{ width: '100%', height: '100%', backgroundImage: `url('${p.img}')`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  {i === 0 && <div style={{ fontSize: 10.5, fontWeight: 700, letterSpacing: '.05em', color: '#6F7177', marginBottom: 3 }}>YOUR PIECE</div>}
                  <div style={{ fontSize: 11.5, color: '#6F7177', marginBottom: 2 }}>{p.category}</div>
                  <div style={{ fontFamily: "'Plus Jakarta Sans'", fontWeight: 600, fontSize: 15 }}>{p.name}</div>
                  <div style={{ fontWeight: 700, fontSize: 14, marginTop: 3 }}>${p.price}</div>
                </div>
                {i > 0 && <button style={{ border: '1px solid #E5E5E8', background: '#fff', borderRadius: 0, padding: '9px 14px', fontSize: 12.5, fontWeight: 600, whiteSpace: 'nowrap' }}>Replace</button>}
              </div>
            ))}
          </div>

          <div style={{ background: '#FAFAFA', border: '1px solid #E5E5E8', borderRadius: 0, padding: '20px 22px', marginBottom: 20 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: 14, color: '#6F7177', marginBottom: 8 }}><span>Look subtotal</span><span>${subtotal}</span></div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: 14, color: '#6F7177', marginBottom: 8 }}><span>Bundle saving</span><span style={{ color: '#111', fontWeight: 600 }}>− ${saving}</span></div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: 12, borderTop: '1px solid #E5E5E8' }}><span style={{ fontWeight: 700, fontSize: 16 }}>Total look price</span><span style={{ fontFamily: "'Plus Jakarta Sans'", fontWeight: 800, fontSize: 24 }}>${total}</span></div>
          </div>

          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <button onClick={addAllToBag} className="hoverable" style={{ flex: 1, minWidth: 200, background: '#1A1A1D', color: '#fff', border: 'none', borderRadius: 0, padding: 16, fontSize: 15, fontWeight: 600 }}>Add Full Look to Bag</button>
            <button onClick={() => navigate('/ai/results')} className="hoverable" style={{ background: '#fff', color: '#111', border: '1px solid #E5E5E8', borderRadius: 0, padding: '16px 24px', fontSize: 15, fontWeight: 600 }}>Customize Look</button>
          </div>
        </div>
      </div>
    </main>
  );
}
