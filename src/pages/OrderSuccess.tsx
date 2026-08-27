import { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { byId } from '../data/products';

type OrderState = { orderNumber: string; total: number; eta: string; address: string };

const successRecIds = ['pointed-leather-heels', 'satin-slip-dress', 'gold-layered-necklace', 'quilted-crossbody-bag'];

export default function OrderSuccess() {
  const navigate = useNavigate();
  const location = useLocation();
  const state = location.state as OrderState | null;

  useEffect(() => {
    if (!state) navigate('/');
  }, [state, navigate]);

  if (!state) return null;

  const orderDetails = [
    { label: 'ORDER NUMBER', value: state.orderNumber },
    { label: 'ESTIMATED DELIVERY', value: state.eta },
    { label: 'PAYMENT METHOD', value: 'Visa ending 4242' },
    { label: 'DELIVERY ADDRESS', value: state.address },
  ];

  return (
    <main className="page-enter z-container" style={{ maxWidth: 760, margin: '0 auto', padding: '64px 40px 90px', textAlign: 'center' }}>
      <div style={{ width: 84, height: 84, borderRadius: '50%', background: 'linear-gradient(135deg,#1A1A1D,#4A0F2C 30%,#C41E5C 55%,#E0407D 78%,#FF8FB8 160%)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 26px', animation: 'zpop .5s ease' }}>
        <svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.4"><path d="M5 12.5l4.2 4.2L19 7" /></svg>
      </div>
      <h1 style={{ fontFamily: "'Plus Jakarta Sans'", fontWeight: 800, fontSize: 38, letterSpacing: '-.02em', marginBottom: 12 }}>Order Placed Successfully</h1>
      <p style={{ fontSize: 17, color: '#6F7177', maxWidth: 480, margin: '0 auto 36px', lineHeight: 1.55 }}>Your Zenikly order is confirmed and will be delivered soon. Total charged: <strong>${state.total.toFixed(2)}</strong></p>

      <div style={{ background: '#fff', border: '1px solid #E5E5E8', borderRadius: 0, padding: 28, textAlign: 'left', marginBottom: 30 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
          {orderDetails.map((d) => (
            <div key={d.label}>
              <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: '.04em', color: '#6F7177', marginBottom: 6 }}>{d.label}</div>
              <div style={{ fontFamily: "'Plus Jakarta Sans'", fontWeight: 600, fontSize: 15.5 }}>{d.value}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ display: 'flex', gap: 12, justifyContent: 'center', marginBottom: 64, flexWrap: 'wrap' }}>
        <button className="hoverable" style={{ background: '#1A1A1D', color: '#fff', border: 'none', borderRadius: 0, padding: '15px 30px', fontSize: 15, fontWeight: 600 }}>Track Order</button>
        <button onClick={() => navigate('/')} className="hoverable" style={{ background: '#fff', color: '#111', border: '1px solid #E5E5E8', borderRadius: 0, padding: '15px 30px', fontSize: 15, fontWeight: 600 }}>Continue Shopping</button>
      </div>

      <div style={{ textAlign: 'left' }}>
        <h2 style={{ fontFamily: "'Plus Jakarta Sans'", fontWeight: 700, fontSize: 22, marginBottom: 18, textAlign: 'center' }}>You might also love</h2>
        <div className="grid-4" style={{ marginBottom: 40 }}>
          {successRecIds.map((id) => {
            const p = byId(id);
            if (!p) return null;
            return (
              <div key={id} onClick={() => navigate(`/product/${p.id}`)} className="hoverable" style={{ cursor: 'pointer', background: '#fff', border: '1px solid #E5E5E8', borderRadius: 0, overflow: 'hidden' }}>
                <div style={{ aspectRatio: '3/4', background: '#E5E5E8' }}><div style={{ width: '100%', height: '100%', backgroundImage: `url('${p.img}')`, backgroundSize: 'cover', backgroundPosition: 'center' }} /></div>
                <div style={{ padding: '12px 14px 15px' }}><div style={{ fontWeight: 600, fontSize: 13.5, marginBottom: 4 }}>{p.name}</div><div style={{ fontWeight: 700, fontSize: 13.5 }}>${p.price}</div></div>
              </div>
            );
          })}
        </div>
        <div style={{ background: 'linear-gradient(135deg,#1A1A1D,#4A0F2C 30%,#C41E5C 55%,#E0407D 78%,#FF8FB8 160%)', borderRadius: 0, padding: 40, textAlign: 'center', color: '#fff' }}>
          <h3 style={{ fontFamily: "'Plus Jakarta Sans'", fontWeight: 800, fontSize: 26, marginBottom: 10 }}>Create Another Look with AI</h3>
          <p style={{ fontSize: 15, color: 'rgba(255,255,255,.78)', maxWidth: 440, margin: '0 auto 22px' }}>Let Zenikly AI build your next outfit around what you just bought.</p>
          <button onClick={() => navigate('/ai')} className="hoverable" style={{ background: '#fff', color: '#111', border: 'none', borderRadius: 0, padding: '15px 30px', fontSize: 15, fontWeight: 700 }}>Start AI Styling →</button>
        </div>
      </div>
    </main>
  );
}
