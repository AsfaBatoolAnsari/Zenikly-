import { useNavigate } from 'react-router-dom';

const shop = ['New In', 'Best Sellers', 'Bags', 'Shoes', 'Sale'];
const care = ['Shipping', 'Returns', 'Order Tracking', 'Size Guide', 'Contact'];
const about = ['Our Story', 'Sustainability', 'Careers', 'Press', 'AI Stylist'];

export default function Footer() {
  const navigate = useNavigate();
  return (
    <footer style={{ background: 'radial-gradient(120% 70% at 92% -10%,rgba(196,30,92,.4),transparent 55%),radial-gradient(90% 70% at 4% 115%,rgba(224,64,125,.32),transparent 55%),#0D0D10', color: 'rgba(255,255,255,.85)', overflow: 'hidden' }}>
      <div className="z-container footer-grid" style={{ padding: '64px 40px 32px' }}>
        <div>
          <div style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: 800, fontSize: 21, letterSpacing: '.14em', marginBottom: 14, backgroundImage: 'linear-gradient(115deg,#fff 0%,#fff 55%,#FF8FB8 100%)', WebkitBackgroundClip: 'text', backgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>ZENIKLY</div>
          <p style={{ fontSize: 13.5, lineHeight: 1.6, color: 'rgba(255,255,255,.6)', maxWidth: 280 }}>
            Premium fashion, intelligently personal. AI-powered styling for a smarter shopping experience.
          </p>
          <div style={{ display: 'flex', gap: 10, marginTop: 20 }}>
            {['IG', 'PIN', 'TT', 'YT'].map((s) => (
              <span key={s} style={{ width: 32, height: 32, borderRadius: '50%', border: '1px solid rgba(255,255,255,.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, fontWeight: 700, cursor: 'pointer' }}>{s}</span>
            ))}
          </div>
        </div>
        <FooterCol title="Shop" items={shop} onClick={() => navigate('/shop')} />
        <FooterCol title="Care" items={care} onClick={() => {}} />
        <FooterCol title="About" items={about} onClick={(item) => navigate(item === 'AI Stylist' ? '/ai' : '/')} />
      </div>
      <div className="z-container" style={{ borderTop: '1px solid rgba(255,255,255,.12)', padding: '22px 40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
        <span style={{ fontSize: 12.5, color: 'rgba(255,255,255,.5)' }}>© 2026 Zenikly. All rights reserved.</span>
        <div style={{ display: 'flex', gap: 10 }}>
          {['VISA', 'MC', 'AMEX', 'PAY'].map((p) => (
            <span key={p} style={{ fontSize: 10.5, fontWeight: 700, color: 'rgba(255,255,255,.55)', border: '1px solid rgba(255,255,255,.18)', borderRadius: 0, padding: '4px 8px' }}>{p}</span>
          ))}
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, items, onClick }: { title: string; items: string[]; onClick: (item: string) => void }) {
  return (
    <div>
      <div style={{ fontSize: 12.5, fontWeight: 700, letterSpacing: '.05em', color: 'rgba(255,255,255,.9)', marginBottom: 16 }}>{title.toUpperCase()}</div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 11 }}>
        {items.map((it) => (
          <span key={it} onClick={() => onClick(it)} style={{ fontSize: 13.5, color: 'rgba(255,255,255,.62)', cursor: 'pointer' }}>{it}</span>
        ))}
      </div>
    </div>
  );
}
