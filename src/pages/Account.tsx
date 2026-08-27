import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Account() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) navigate('/login');
  }, [user, navigate]);

  if (!user) return null;

  return (
    <main className="page-enter z-container" style={{ padding: '64px 40px 90px', maxWidth: 560 }}>
      <h1 style={{ fontFamily: "'Plus Jakarta Sans'", fontWeight: 800, fontSize: 34, letterSpacing: '-.02em', marginBottom: 8 }}>My Account</h1>
      <p style={{ fontSize: 15, color: '#6F7177', marginBottom: 32 }}>Manage your Zenikly profile.</p>

      <div style={{ background: '#FAFAFA', border: '1px solid #E5E5E8', padding: 28, marginBottom: 20 }}>
        <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: '.04em', color: '#6F7177', marginBottom: 6 }}>NAME</div>
        <div style={{ fontFamily: "'Plus Jakarta Sans'", fontWeight: 600, fontSize: 17, marginBottom: 20 }}>{user.name}</div>
        <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: '.04em', color: '#6F7177', marginBottom: 6 }}>EMAIL</div>
        <div style={{ fontFamily: "'Plus Jakarta Sans'", fontWeight: 600, fontSize: 17 }}>{user.email}</div>
      </div>

      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
        <button onClick={() => navigate('/ai')} style={{ background: 'linear-gradient(120deg,#1A1A1D,#4A0F2C 55%,#C41E5C)', color: '#fff', border: 'none', padding: '14px 26px', fontSize: 14, fontWeight: 700 }}>Ask AI Stylist</button>
        <button onClick={() => { logout(); navigate('/'); }} style={{ background: '#fff', color: '#111', border: '1px solid #E5E5E8', padding: '14px 26px', fontSize: 14, fontWeight: 600 }}>Log Out</button>
      </div>
    </main>
  );
}
