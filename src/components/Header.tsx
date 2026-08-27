import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useGoHome } from '../context/SplashContext';
import { megaMenus, MegaMenuPanel } from './NavMegaMenu';

const navLinks = ['Women', 'Men', 'Kids', 'New In', 'Best Sellers', 'Bags', 'Shoes', 'Accessories'];

export default function Header() {
  const navigate = useNavigate();
  const goHome = useGoHome();
  const { count } = useCart();
  const { user } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const [openMega, setOpenMega] = useState<string | null>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;
    const setHeight = () => {
      document.documentElement.style.setProperty('--header-h', `${el.offsetHeight}px`);
    };
    setHeight();
    const observer = new ResizeObserver(setHeight);
    observer.observe(el);
    return () => observer.disconnect();
  }, [menuOpen]);

  useEffect(() => {
    if (!openMega) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpenMega(null); };
    const onClick = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) setOpenMega(null);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onClick);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onClick);
    };
  }, [openMega]);

  const goTo = (to: string) => {
    setOpenMega(null);
    setMenuOpen(false);
    navigate(to);
  };

  const handleNavClick = (label: string) => {
    if (megaMenus[label]) setOpenMega((cur) => (cur === label ? null : label));
    else goTo('/shop');
  };

  return (
    <div ref={wrapperRef} style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 60 }}>
      <div className="announce-bar">
        <div className="announce-bar__track">
          {[0, 1].map((i) => (
            <span className="announce-bar__group" key={i} aria-hidden={i === 1}>
              <span>Free shipping on orders over $150</span>
              <span className="announce-bar__dot">/</span>
              <span>New arrivals just dropped</span>
              <span className="announce-bar__dot">/</span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}>
                <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'linear-gradient(135deg,#fff,#FF8FB8)' }} />
                AI styling now available
              </span>
              <span className="announce-bar__dot">/</span>
            </span>
          ))}
        </div>
      </div>

      <header style={{ position: 'relative', background: 'rgba(255,255,255,.9)', backdropFilter: 'blur(14px)', borderBottom: '1px solid #E5E5E8' }}>
        <div className="z-container-wide" style={{ height: 74, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 20 }}>
          <div onClick={goHome} style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: 800, fontSize: 23, letterSpacing: '.14em', cursor: 'pointer', flexShrink: 0 }}>
            ZENIKLY
          </div>
          <nav className="desktop-nav" style={{ display: 'flex', gap: 24, fontSize: 13.5, fontWeight: 500, color: '#3a3a3d', flexWrap: 'nowrap' }}>
            {navLinks.map((l) => {
              const active = openMega === l;
              return (
                <span
                  key={l}
                  onClick={() => handleNavClick(l)}
                  className={`hoverable nav-link${active ? ' nav-link--active' : ''}`}
                  style={{ cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 5, color: active ? '#111' : '#3a3a3d', fontWeight: active ? 700 : 500 }}
                >
                  {l}
                  <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" style={{ transform: active ? 'rotate(180deg)' : 'none', transition: 'transform .25s ease' }}>
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                </span>
              );
            })}
            <span onClick={() => goTo('/shop')} className="hoverable nav-link" style={{ cursor: 'pointer', color: '#9a3535' }}>Sale</span>
            <span onClick={() => goTo('/ai')} className="hoverable nav-link" style={{ cursor: 'pointer', fontWeight: 600, color: '#111111' }}>AI Stylist</span>
          </nav>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexShrink: 0 }}>
            <svg className="header-icon-optional" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="#111" strokeWidth="1.6" style={{ cursor: 'pointer' }}><circle cx="11" cy="11" r="7" /><line x1="16.5" y1="16.5" x2="21" y2="21" /></svg>
            <svg className="header-icon-optional" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="#111" strokeWidth="1.6" style={{ cursor: 'pointer' }}><path d="M12 20s-7-4.6-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.4-7 10-7 10z" /></svg>
            <div onClick={() => navigate('/cart')} style={{ position: 'relative', cursor: 'pointer' }}>
              <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="#111" strokeWidth="1.6"><path d="M6 8h12l-1 12H7L6 8z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" /></svg>
              <span style={{ position: 'absolute', top: -7, right: -9, background: '#1A1A1D', color: '#fff', fontSize: 10, fontWeight: 700, minWidth: 16, height: 16, borderRadius: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 4px' }}>{count}</span>
            </div>
            <svg onClick={() => navigate(user ? '/account' : '/login')} width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="#111" strokeWidth="1.6" style={{ cursor: 'pointer' }}><circle cx="12" cy="8" r="3.4" /><path d="M5.5 20a6.5 6.5 0 0 1 13 0" /></svg>
            <button
              onClick={() => navigate('/ai')}
              className="hoverable header-ask-ai"
              style={{ background: 'linear-gradient(135deg,#1A1A1D 0%,#4A0F2C 30%,#C41E5C 55%,#E0407D 78%,#FF8FB8 130%)', color: '#fff', border: 'none', borderRadius: 0, padding: '10px 16px', fontSize: 13, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 7 }}
            >
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#fff', boxShadow: '0 0 8px #fff' }} />
              Ask AI
            </button>
            <button
              onClick={() => setMenuOpen((v) => !v)}
              className="mobile-nav-toggle"
              style={{ display: 'none', background: 'none', border: 'none', padding: 4 }}
              aria-label="Menu"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#111" strokeWidth="1.6"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
            </button>
          </div>
        </div>
        {menuOpen && (
          <div style={{ borderTop: '1px solid #E5E5E8', padding: '14px 18px', display: 'flex', flexDirection: 'column', gap: 12, background: '#fff' }}>
            {[...navLinks, 'Sale', 'AI Stylist'].map((l) => (
              <span
                key={l}
                onClick={() => goTo(l === 'AI Stylist' ? '/ai' : '/shop')}
                style={{ fontSize: 14, fontWeight: 500, cursor: 'pointer' }}
              >
                {l}
              </span>
            ))}
          </div>
        )}
        {openMega && megaMenus[openMega] && (
          <div style={{ position: 'absolute', top: '100%', left: 0, right: 0, background: '#fff', borderTop: '1px solid #E5E5E8', borderBottom: '1px solid #E5E5E8', boxShadow: '0 28px 50px rgba(17,17,17,.1)' }}>
            <MegaMenuPanel content={megaMenus[openMega]} onNavigate={goTo} />
          </div>
        )}
      </header>
      {openMega && (
        <div onClick={() => setOpenMega(null)} style={{ position: 'fixed', top: 'var(--header-h, 114px)', left: 0, right: 0, bottom: 0, background: 'rgba(17,17,17,.22)', zIndex: -1 }} />
      )}
    </div>
  );
}
