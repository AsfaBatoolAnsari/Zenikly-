import { useNavigate } from 'react-router-dom';
import { byId } from '../../data/products';
import { useGoHome } from '../../context/SplashContext';

const introInfo = [
  { icon: '%', title: 'AI Match Scoring', text: 'See how well each item fits your profile.' },
  { icon: '✦', title: 'Personalized Picks', text: 'Curated to your taste, not the masses.' },
  { icon: '◆', title: 'Complete Looks', text: 'Full outfits assembled around your piece.' },
  { icon: '≡', title: 'Smart Filters', text: 'Budget, occasion and style, handled.' },
];

const previewIds: [string, string][] = [
  ['structured-leather-handbag', '98%'],
  ['satin-slip-dress', '95%'],
  ['pointed-leather-heels', '92%'],
];

export default function AiIntro() {
  const navigate = useNavigate();
  const goHome = useGoHome();

  return (
    <main className="page-enter z-container" style={{ padding: '56px 40px 90px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: '#6F7177', marginBottom: 28 }}>
        <span onClick={goHome} style={{ cursor: 'pointer' }}>Home</span><span>/</span><span style={{ color: '#111' }}>AI Stylist</span>
      </div>
      <div className="split-hero" style={{ gridTemplateColumns: '1.05fr 1fr', alignItems: 'stretch' }}>
        <div style={{ background: 'radial-gradient(120% 80% at 82% -8%,rgba(224,64,125,.34),transparent 55%),linear-gradient(135deg,#1A1A1D 0%,#4A0F2C 30%,#C41E5C 55%,#E0407D 78%,#FF8FB8 140%)', borderRadius: 0, padding: '52px 48px', color: '#fff', display: 'flex', flexDirection: 'column', justifyContent: 'center', boxShadow: 'inset 0 1px 0 rgba(224,64,125,.45)' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(255,255,255,.12)', border: '1px solid rgba(255,255,255,.2)', borderRadius: 0, padding: '7px 14px', fontSize: 12, fontWeight: 600, marginBottom: 26, width: 'fit-content' }}>
            <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#fff', boxShadow: '0 0 8px #fff' }} />6 quick questions · under a minute
          </div>
          <h1 style={{ fontFamily: "'Plus Jakarta Sans'", fontWeight: 800, fontSize: 46, lineHeight: 1.08, letterSpacing: '-.02em', marginBottom: 18 }}>Meet Your AI<br />Personal Shopper</h1>
          <p style={{ fontSize: 17, lineHeight: 1.6, color: 'rgba(255,255,255,.8)', maxWidth: 440, marginBottom: 32 }}>
            Answer a few quick questions and get personalized product recommendations curated for your style, category, budget, and occasion.
          </p>
          <button onClick={() => navigate('/ai/questions')} className="hoverable" style={{ background: '#fff', color: '#111', border: 'none', borderRadius: 0, padding: '16px 30px', fontSize: 15, fontWeight: 700, width: 'fit-content', display: 'flex', alignItems: 'center', gap: 9 }}>
            Start Styling <span>→</span>
          </button>
          <div style={{ display: 'flex', gap: 8, marginTop: 34 }}>
            <div style={{ width: 34, height: 4, borderRadius: 0, background: '#fff' }} />
            {[1, 2, 3, 4].map((i) => <div key={i} style={{ width: 14, height: 4, borderRadius: 0, background: 'rgba(255,255,255,.3)' }} />)}
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
            {introInfo.map((c) => (
              <div key={c.title} className="hoverable" style={{ background: '#FAFAFA', border: '1px solid #E5E5E8', borderRadius: 0, padding: 20 }}>
                <div style={{ width: 36, height: 36, borderRadius: 0, background: '#111', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 15, marginBottom: 12 }}>{c.icon}</div>
                <div style={{ fontFamily: "'Plus Jakarta Sans'", fontWeight: 700, fontSize: 15, marginBottom: 5 }}>{c.title}</div>
                <div style={{ fontSize: 13, color: '#6F7177', lineHeight: 1.45 }}>{c.text}</div>
              </div>
            ))}
          </div>
          <div style={{ background: '#fff', border: '1px solid #E5E5E8', borderRadius: 0, padding: 18, flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
              <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: '.06em', color: '#6F7177' }}>SAMPLE SUGGESTIONS</div>
              <div style={{ fontSize: 11, fontWeight: 700, color: '#111', background: '#F0F0F2', borderRadius: 0, padding: '4px 9px' }}>AI PREVIEW</div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12 }}>
              {previewIds.map(([id, match]) => {
                const p = byId(id);
                if (!p) return null;
                return (
                  <div key={id} onClick={() => navigate(`/product/${p.id}`)} className="hoverable" style={{ cursor: 'pointer' }}>
                    <div style={{ position: 'relative', aspectRatio: '3/4', borderRadius: 0, overflow: 'hidden', background: '#E5E5E8' }}>
                      <div style={{ width: '100%', height: '100%', backgroundImage: `url('${p.img}')`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
                      <span style={{ position: 'absolute', top: 8, left: 8, background: 'rgba(17,17,17,.9)', color: '#fff', fontSize: 10, fontWeight: 700, padding: '4px 7px', borderRadius: 0 }}>{match}</span>
                    </div>
                    <div style={{ fontSize: 12.5, fontWeight: 600, marginTop: 8 }}>{p.name}</div>
                    <div style={{ fontSize: 12.5, color: '#6F7177' }}>${p.price}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
