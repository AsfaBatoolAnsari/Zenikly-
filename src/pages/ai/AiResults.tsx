import { useNavigate } from 'react-router-dom';
import { useAiFlow } from '../../context/AiFlowContext';
import { useCart } from '../../context/CartContext';
import { byId } from '../../data/products';

const fallbackIds = ['quilted-crossbody-bag', 'gold-layered-necklace', 'soft-leather-tote', 'strappy-block-heels'];

export default function AiResults() {
  const navigate = useNavigate();
  const { answers, picks, source, error, reset } = useAiFlow();
  const { add } = useCart();

  const effectivePicks = picks.length > 0 ? picks : fallbackIds.map((id, i) => ({ productId: id, matchPct: 90 - i * 2, reason: 'A best seller our customers love.', best: i === 0 }));

  const resultChips = [
    { label: 'FOR', value: answers.gender || 'Women' },
    { label: 'CATEGORY', value: answers.category || 'Bag' },
    { label: 'OCCASION', value: answers.occasion || 'Dinner' },
    { label: 'BUDGET', value: answers.budget || '$100–$250' },
    { label: 'STYLE', value: answers.style || 'Elegant' },
    { label: 'COLORS', value: answers.colors.length ? answers.colors.join(' / ') : 'Black / Neutral' },
  ];

  const lookItems = effectivePicks.slice(0, 4).map((pk) => byId(pk.productId)).filter((p): p is NonNullable<typeof p> => Boolean(p));
  const lookTotal = lookItems.reduce((a, p) => a + p.price, 0);
  const lookOriginal = Math.round(lookTotal * 1.12);

  const addLookToBag = () => {
    lookItems.forEach((p) => add(p, p.colors[0]?.name ?? 'Default'));
    navigate('/cart');
  };

  return (
    <main className="page-enter z-container" style={{ padding: '48px 40px 90px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: '#6F7177', marginBottom: 22 }}>
        <span onClick={() => navigate('/ai')} style={{ cursor: 'pointer' }}>AI Stylist</span><span>/</span><span style={{ color: '#111' }}>Your Results</span>
      </div>
      <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: '#F0F0F2', borderRadius: 0, padding: '7px 14px', fontSize: 12, fontWeight: 700, color: '#2A2B31', marginBottom: 16 }}>
        <span style={{ width: 7, height: 7, borderRadius: '50%', background: 'linear-gradient(135deg,#C41E5C,#FF8FB8)' }} />
        {source === 'ai' ? 'CURATED BY ZENIKLY AI' : 'CURATED FOR YOU'}
      </div>
      <h1 style={{ fontFamily: "'Plus Jakarta Sans'", fontWeight: 800, fontSize: 42, letterSpacing: '-.02em', marginBottom: 10 }}>Your AI-Curated Picks</h1>
      <p style={{ fontSize: 17, color: '#6F7177', marginBottom: 22, maxWidth: 600 }}>
        {error ? error : 'Based on your preferences, Zenikly AI selected the best products for you.'}
      </p>
      <div style={{ display: 'flex', gap: 9, flexWrap: 'wrap', marginBottom: 40 }}>
        {resultChips.map((c) => (
          <span key={c.label} style={{ display: 'inline-flex', alignItems: 'center', gap: 7, background: '#111', color: '#fff', borderRadius: 0, padding: '9px 15px', fontSize: 13, fontWeight: 600 }}>
            <span style={{ opacity: 0.5, fontSize: 11 }}>{c.label}</span>{c.value}
          </span>
        ))}
        <span onClick={() => { reset(); navigate('/ai/questions'); }} className="hoverable" style={{ display: 'inline-flex', alignItems: 'center', gap: 7, background: '#fff', color: '#111', border: '1px solid #E5E5E8', borderRadius: 0, padding: '9px 15px', fontSize: 13, fontWeight: 600, cursor: 'pointer' }}>Edit preferences</span>
      </div>


      <div className="grid-3" style={{ marginBottom: 64 }}>
        {effectivePicks.map((pk) => {
          const p = byId(pk.productId);
          if (!p) return null;
          return (
            <div key={p.id} className="hoverable" style={{ cursor: 'pointer', background: '#fff', border: `1px solid ${pk.best ? '#111111' : '#E5E5E8'}`, borderRadius: 0, overflow: 'hidden', position: 'relative' }}>
              {pk.best && (
                <div style={{ position: 'absolute', top: 0, left: 0, right: 0, background: 'linear-gradient(135deg,#1A1A1D,#4A0F2C 30%,#C41E5C 55%,#E0407D 78%,#FF8FB8)', color: '#fff', fontSize: 11, fontWeight: 700, letterSpacing: '.06em', textAlign: 'center', padding: 7, zIndex: 2 }}>★ BEST MATCH FOR YOU</div>
              )}
              <div onClick={() => navigate(`/product/${p.id}`)} style={{ position: 'relative', aspectRatio: '1/1', background: '#E5E5E8', overflow: 'hidden' }}>
                <div style={{ width: '100%', height: '100%', backgroundImage: `url('${p.img}')`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
                <span style={{ position: 'absolute', top: 12, right: 12, background: 'rgba(255,255,255,.95)', borderRadius: 0, padding: '6px 11px', fontSize: 12, fontWeight: 800, display: 'flex', alignItems: 'center', gap: 5 }}>
                  <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'linear-gradient(135deg,#C41E5C,#FF8FB8)' }} />{Math.round(pk.matchPct)}%
                </span>
              </div>
              <div style={{ padding: '16px 18px 20px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginBottom: 6 }}><span style={{ fontSize: 12 }}>★</span><span style={{ fontSize: 12, color: '#6F7177' }}>{p.rating}</span></div>
                <div style={{ fontFamily: "'Plus Jakarta Sans'", fontWeight: 700, fontSize: 16, marginBottom: 4 }}>{p.name}</div>
                <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 12 }}>${p.price}</div>
                <div style={{ background: '#FAFAFA', border: '1px solid #F0F0F2', borderRadius: 0, padding: '10px 12px', fontSize: 12.5, color: '#2A2B31', lineHeight: 1.45, marginBottom: 14 }}><span style={{ fontWeight: 700 }}>Why this:</span> {pk.reason}</div>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button onClick={() => add(p, p.colors[0]?.name ?? 'Default')} style={{ flex: 1, background: '#111', color: '#fff', border: 'none', borderRadius: 0, padding: 11, fontSize: 13, fontWeight: 600 }}>Add to Bag</button>
                  <button style={{ width: 42, border: '1px solid #E5E5E8', background: '#fff', borderRadius: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#111" strokeWidth="1.6"><path d="M12 20s-7-4.6-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.4-7 10-7 10z" /></svg>
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {lookItems.length > 0 && (
        <div style={{ background: '#FAFAFA', border: '1px solid #E5E5E8', borderRadius: 0, padding: 40, display: 'grid', gridTemplateColumns: '1fr 1.4fr', gap: 40, alignItems: 'center' }} className="split-hero">
          <div>
            <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: '.07em', color: '#6F7177', marginBottom: 12 }}>COMPLETE LOOK RECOMMENDATION</div>
            <h2 style={{ fontFamily: "'Plus Jakarta Sans'", fontWeight: 700, fontSize: 30, letterSpacing: '-.01em', marginBottom: 12 }}>Your AI-Assembled Edit</h2>
            <p style={{ fontSize: 15, color: '#6F7177', lineHeight: 1.55, marginBottom: 22 }}>Zenikly AI assembled a full look around your top match — versatile and within your budget.</p>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, marginBottom: 22 }}>
              <span style={{ fontSize: 13, color: '#6F7177' }}>Total look</span>
              <span style={{ fontFamily: "'Plus Jakarta Sans'", fontWeight: 800, fontSize: 28 }}>${lookTotal}</span>
              <span style={{ fontSize: 13, color: '#6F7177', textDecoration: 'line-through' }}>${lookOriginal}</span>
            </div>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <button onClick={addLookToBag} className="hoverable" style={{ background: '#1A1A1D', color: '#fff', border: 'none', borderRadius: 0, padding: '14px 24px', fontSize: 14, fontWeight: 600 }}>Add Complete Look to Bag</button>
              <button onClick={() => navigate(`/look?anchor=${lookItems[0]?.id ?? ''}`)} className="hoverable" style={{ background: '#fff', color: '#111', border: '1px solid #E5E5E8', borderRadius: 0, padding: '14px 24px', fontSize: 14, fontWeight: 600 }}>Customize Look</button>
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 14 }}>
            {lookItems.map((p) => (
              <div key={p.id} style={{ background: '#fff', border: '1px solid #E5E5E8', borderRadius: 0, overflow: 'hidden' }}>
                <div style={{ aspectRatio: '3/4', background: '#E5E5E8' }}><div style={{ width: '100%', height: '100%', backgroundImage: `url('${p.img}')`, backgroundSize: 'cover', backgroundPosition: 'center' }} /></div>
                <div style={{ padding: 10 }}><div style={{ fontSize: 12, fontWeight: 600, lineHeight: 1.3, marginBottom: 3 }}>{p.name}</div><div style={{ fontSize: 12, color: '#6F7177' }}>${p.price}</div></div>
              </div>
            ))}
          </div>
        </div>
      )}
    </main>
  );
}
