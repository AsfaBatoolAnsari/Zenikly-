import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import DriftWall, { type DriftWallItem } from '../components/DriftWall';
import { img, modelIds, products } from '../data/products';
import { useGoHome } from '../context/SplashContext';

type Tab = 'login' | 'signup';

// Placeholder wall images — swap these for the images you send over.
const driftItems: DriftWallItem[] = [
  ...modelIds.map((id) => ({ image: img(id, 400) })),
  ...products.slice(0, 7).map((p) => ({ image: p.img })),
];

export default function AuthPage() {
  const navigate = useNavigate();
  const goHome = useGoHome();
  const location = useLocation();
  const { login, signup } = useAuth();
  const [tab, setTab] = useState<Tab>(location.pathname === '/signup' ? 'signup' : 'login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const switchTab = (t: Tab) => {
    setTab(t);
    setError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    const result = tab === 'login'
      ? await login(email, password)
      : password !== confirm
        ? { ok: false, error: 'Passwords do not match.' }
        : await signup(name, email, password);
    setLoading(false);
    if (!result.ok) { setError(result.error ?? 'Something went wrong.'); return; }
    navigate('/');
  };

  return (
    <main
      className="page-enter"
      style={{
        position: 'relative',
        background: '#0F0F12',
        minHeight: '100vh',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '48px 24px',
      }}
    >
      <div onClick={goHome} style={{ position: 'fixed', top: 28, left: 32, zIndex: 3, fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: 800, fontSize: 20, letterSpacing: '.14em', color: '#fff', cursor: 'pointer' }}>
        ZENIKLY
      </div>

      <div style={{ position: 'fixed', inset: 0, zIndex: 0 }}>
        <DriftWall
          items={driftItems}
          columns={18}
          tileWidth={120}
          tileHeight={144}
          gap={18}
          tilt={-8}
          turn={-5}
          perspective={900}
          depth={200}
          speed={58}
          direction="up"
          variance={0.7}
          parallax={0.4}
          lift={32}
          fade={0.6}
          dim={1}
          overlayColor="#0F0F12"
          radius={0}
          roll={-20}
          pauseOnHover={false}
          grayscale={false}
        />
      </div>

      <div style={{ position: 'relative', zIndex: 2, width: '100%', maxWidth: 460, boxShadow: '0 40px 100px rgba(0,0,0,.6)' }}>
        {/* glass form panel */}
        <div style={{ background: 'rgba(15,15,18,.55)', backdropFilter: 'blur(28px)', WebkitBackdropFilter: 'blur(28px)', border: '1px solid rgba(255,255,255,.14)', padding: '48px 44px', color: '#fff' }}>
          <div style={{ position: 'relative', display: 'flex', background: 'rgba(255,255,255,.06)', border: '1px solid rgba(255,255,255,.12)', padding: 5, marginBottom: 32, overflow: 'hidden' }}>
            <div
              style={{
                position: 'absolute',
                top: 5,
                bottom: 5,
                left: tab === 'login' ? 5 : '50%',
                width: 'calc(50% - 5px)',
                background: 'linear-gradient(120deg,#1A1A1D,#4A0F2C 55%,#C41E5C)',
                boxShadow: '0 6px 18px -4px rgba(196,30,92,.6)',
                transition: 'left .32s cubic-bezier(.22,1,.36,1)',
              }}
            />
            <button
              type="button"
              onClick={() => switchTab('login')}
              style={{ position: 'relative', flex: 1, padding: '13px 0', background: 'transparent', border: 'none', fontSize: 12.5, fontWeight: 700, letterSpacing: '.08em', textTransform: 'uppercase', color: tab === 'login' ? '#fff' : 'rgba(255,255,255,.5)', transition: 'color .2s ease', zIndex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="8" r="3.4" /><path d="M5.5 20a6.5 6.5 0 0 1 13 0" /></svg>
              Log In
            </button>
            <button
              type="button"
              onClick={() => switchTab('signup')}
              style={{ position: 'relative', flex: 1, padding: '13px 0', background: 'transparent', border: 'none', fontSize: 12.5, fontWeight: 700, letterSpacing: '.08em', textTransform: 'uppercase', color: tab === 'signup' ? '#fff' : 'rgba(255,255,255,.5)', transition: 'color .2s ease', zIndex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="8" r="3.4" /><path d="M5.5 20a6.5 6.5 0 0 1 13 0" /><line x1="19" y1="5" x2="19" y2="9" /><line x1="17" y1="7" x2="21" y2="7" /></svg>
              Sign Up
            </button>
          </div>

          <h1 style={{ fontFamily: "'Plus Jakarta Sans'", fontWeight: 800, fontSize: 28, letterSpacing: '-.01em', marginBottom: 6, color: '#fff' }}>
            {tab === 'login' ? 'Welcome back' : 'Create your account'}
          </h1>
          <p style={{ fontSize: 14, color: 'rgba(255,255,255,.6)', marginBottom: 28 }}>
            {tab === 'login' ? 'Log in to view your orders and AI style profile.' : 'Sign up for AI-curated picks and a saved bag.'}
          </p>

          <form key={tab} onSubmit={handleSubmit} style={{ animation: 'zfade .35s ease', display: 'flex', flexDirection: 'column', gap: 16 }}>
            {tab === 'signup' && (
              <Field label="Full Name">
                <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Amara Lewis" required style={inputStyle} />
              </Field>
            )}
            <Field label="Email">
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@email.com" required style={inputStyle} />
            </Field>
            <Field label="Password">
              <PasswordInput value={password} onChange={setPassword} visible={showPassword} onToggle={() => setShowPassword((v) => !v)} />
            </Field>
            {tab === 'signup' && (
              <Field label="Confirm Password">
                <PasswordInput value={confirm} onChange={setConfirm} visible={showConfirm} onToggle={() => setShowConfirm((v) => !v)} />
              </Field>
            )}

            {error && (
              <div style={{ background: 'rgba(196,30,92,.15)', border: '1px solid rgba(224,64,125,.4)', color: '#FF8FB8', fontSize: 13, padding: '10px 12px' }}>{error}</div>
            )}

            <button
              type="submit"
              disabled={loading}
              style={{
                marginTop: 8,
                background: 'linear-gradient(120deg,#1A1A1D,#4A0F2C 55%,#C41E5C)',
                color: '#fff',
                border: 'none',
                padding: 15,
                fontSize: 15,
                fontWeight: 700,
                opacity: loading ? 0.7 : 1,
              }}
            >
              {loading ? 'Please wait…' : tab === 'login' ? 'Log In' : 'Create Account'}
            </button>
          </form>

          <div style={{ textAlign: 'center', marginTop: 22, fontSize: 13.5, color: 'rgba(255,255,255,.6)' }}>
            {tab === 'login' ? (
              <>Don't have an account?{' '}<span onClick={() => switchTab('signup')} style={{ color: '#fff', fontWeight: 700, cursor: 'pointer' }}>Sign up</span></>
            ) : (
              <>Already have an account?{' '}<span onClick={() => switchTab('login')} style={{ color: '#fff', fontWeight: 700, cursor: 'pointer' }}>Log in</span></>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label style={{ display: 'block' }}>
      <div style={{ fontSize: 12.5, fontWeight: 600, marginBottom: 7, color: 'rgba(255,255,255,.85)' }}>{label}</div>
      {children}
    </label>
  );
}

function PasswordInput({ value, onChange, visible, onToggle }: { value: string; onChange: (v: string) => void; visible: boolean; onToggle: () => void }) {
  return (
    <div style={{ position: 'relative' }}>
      <input
        type={visible ? 'text' : 'password'}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="••••••••"
        required
        minLength={4}
        style={{ ...inputStyle, paddingRight: 44 }}
      />
      <button
        type="button"
        onClick={onToggle}
        aria-label={visible ? 'Hide password' : 'Show password'}
        style={{ position: 'absolute', right: 4, top: '50%', transform: 'translateY(-50%)', background: 'transparent', border: 'none', padding: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'rgba(255,255,255,.6)', cursor: 'pointer' }}
      >
        {visible ? (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z" /><circle cx="12" cy="12" r="3" /><line x1="3" y1="21" x2="21" y2="3" /></svg>
        ) : (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z" /><circle cx="12" cy="12" r="3" /></svg>
        )}
      </button>
    </div>
  );
}

const inputStyle: React.CSSProperties = {
  width: '100%',
  background: 'rgba(255,255,255,.06)',
  border: '1px solid rgba(255,255,255,.16)',
  color: '#fff',
  padding: '13px 15px',
  fontSize: 14,
  outline: 'none',
};
