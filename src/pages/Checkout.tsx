import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { byId } from '../data/products';

const checkoutSteps = [
  { num: '1', label: 'Shipping' },
  { num: '2', label: 'Payment' },
  { num: '3', label: 'Review' },
];

const deliveryOptions = [
  { key: 'standard', name: 'Standard Delivery', eta: '2–4 business days', price: 8 },
  { key: 'express', name: 'Express Delivery', eta: '1–2 business days', price: 18 },
];

export default function Checkout() {
  const navigate = useNavigate();
  const { lines, subtotal, clear } = useCart();
  const [delivery, setDelivery] = useState('standard');
  const [form, setForm] = useState({
    name: '', email: '', phone: '', address: '', city: '', state: '', zip: '',
    card: '', expiry: '', cvv: '',
  });

  const orderPlaced = useRef(false);

  useEffect(() => {
    if (lines.length === 0 && !orderPlaced.current) navigate('/cart');
  }, [lines, navigate]);

  const shippingCost = deliveryOptions.find((d) => d.key === delivery)?.price ?? 8;
  const total = subtotal + shippingCost;

  const set = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const placeOrder = (e: React.FormEvent) => {
    e.preventDefault();
    orderPlaced.current = true;
    const orderNumber = `#ZNK-${new Date().getFullYear()}-${Math.floor(10000 + Math.random() * 89999)}`;
    const eta = new Date(Date.now() + 5 * 86400000).toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
    navigate('/success', { state: { orderNumber, total, eta, address: `${form.address || '128 Mercer Street'}, ${form.city || 'New York'}` } });
    clear();
  };

  if (lines.length === 0) return null;

  const field = (label: string, key: keyof typeof form, placeholder: string, span = 1) => (
    <div style={{ gridColumn: span === 2 ? 'span 2' : undefined }}>
      <div style={{ fontSize: 12.5, fontWeight: 600, marginBottom: 7 }}>{label}</div>
      <input value={form[key]} onChange={set(key)} placeholder={placeholder} required style={{ width: '100%', border: '1px solid #E5E5E8', borderRadius: 0, padding: '13px 15px', fontSize: 14, outline: 'none' }} />
    </div>
  );

  return (
    <main className="page-enter z-container" style={{ maxWidth: 1160, margin: '0 auto', padding: '36px 40px 90px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: '#6F7177', marginBottom: 24 }}>
        <span onClick={() => navigate('/cart')} style={{ cursor: 'pointer' }}>Bag</span><span>/</span><span style={{ color: '#111' }}>Checkout</span>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 0, marginBottom: 36, maxWidth: 560, flexWrap: 'wrap' }}>
        {checkoutSteps.map((s, i) => (
          <div key={s.num} style={{ display: 'flex', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 11 }}>
              <span style={{ width: 30, height: 30, borderRadius: '50%', background: '#111111', color: '#fff', border: '1px solid #111111', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 700 }}>{s.num}</span>
              <span style={{ fontSize: 14, fontWeight: 600, color: '#111111' }}>{s.label}</span>
            </div>
            {i < checkoutSteps.length - 1 && <div style={{ width: 40, height: 1, background: '#E5E5E8', margin: '0 16px' }} />}
          </div>
        ))}
      </div>

      <form onSubmit={placeOrder} className="split-hero" style={{ gridTemplateColumns: '1fr 380px', alignItems: 'start' }}>
        <div>
          <section style={{ background: '#fff', border: '1px solid #E5E5E8', borderRadius: 0, padding: 28, marginBottom: 18 }}>
            <h2 style={{ fontFamily: "'Plus Jakarta Sans'", fontWeight: 700, fontSize: 19, marginBottom: 20 }}>Shipping Details</h2>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
              {field('Full Name', 'name', 'Amara Lewis', 2)}
              {field('Email', 'email', 'amara@email.com')}
              {field('Phone', 'phone', '+1 (555) 014-2280')}
              {field('Address', 'address', '128 Mercer Street, Apt 4B', 2)}
              {field('City', 'city', 'New York')}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                {field('State', 'state', 'NY')}
                {field('Zip Code', 'zip', '10012')}
              </div>
            </div>
          </section>

          <section style={{ background: '#fff', border: '1px solid #E5E5E8', borderRadius: 0, padding: 28, marginBottom: 18 }}>
            <h2 style={{ fontFamily: "'Plus Jakarta Sans'", fontWeight: 700, fontSize: 19, marginBottom: 8 }}>Delivery Options</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 12 }}>
              {deliveryOptions.map((d) => {
                const sel = delivery === d.key;
                return (
                  <div key={d.key} onClick={() => setDelivery(d.key)} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', border: `1px solid ${sel ? '#111111' : '#E5E5E8'}`, borderRadius: 0, padding: '16px 18px', cursor: 'pointer', background: sel ? '#FAFAFA' : '#fff' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 13 }}>
                      <span style={{ width: 18, height: 18, borderRadius: '50%', border: `1px solid ${sel ? '#111111' : '#C9CCD3'}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <span style={{ width: 9, height: 9, borderRadius: '50%', background: sel ? '#111111' : 'transparent' }} />
                      </span>
                      <div><div style={{ fontWeight: 600, fontSize: 14.5 }}>{d.name}</div><div style={{ fontSize: 12.5, color: '#6F7177' }}>{d.eta}</div></div>
                    </div>
                    <div style={{ fontWeight: 700, fontSize: 14.5 }}>${d.price.toFixed(2)}</div>
                  </div>
                );
              })}
            </div>
          </section>

          <section style={{ background: '#fff', border: '1px solid #E5E5E8', borderRadius: 0, padding: 28 }}>
            <h2 style={{ fontFamily: "'Plus Jakarta Sans'", fontWeight: 700, fontSize: 19, marginBottom: 20 }}>Payment</h2>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
              {field('Card Number', 'card', '4242 4242 4242 4242', 2)}
              {field('Expiry', 'expiry', '08 / 28')}
              {field('CVV', 'cvv', '•••')}
            </div>
            <label style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 16, fontSize: 13.5, color: '#3a3a3d', cursor: 'pointer' }}>
              <input type="checkbox" defaultChecked style={{ width: 16, height: 16 }} />Billing address same as shipping
            </label>
          </section>
        </div>

        <aside className="sticky-panel" style={{ position: 'sticky', top: 'calc(var(--header-h, 114px) + 16px)', background: '#fff', border: '1px solid #E5E5E8', borderRadius: 0, padding: 26 }}>
          <h2 style={{ fontFamily: "'Plus Jakarta Sans'", fontWeight: 700, fontSize: 19, marginBottom: 18 }}>Review Order</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 18, paddingBottom: 18, borderBottom: '1px solid #F0F0F2' }}>
            {lines.map((line) => {
              const p = byId(line.productId);
              if (!p) return null;
              return (
                <div key={p.id + line.color} style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                  <div style={{ width: 48, height: 60, borderRadius: 0, overflow: 'hidden', background: '#E5E5E8', flexShrink: 0 }}><div style={{ width: '100%', height: '100%', backgroundImage: `url('${p.img}')`, backgroundSize: 'cover', backgroundPosition: 'center' }} /></div>
                  <div style={{ flex: 1, minWidth: 0 }}><div style={{ fontSize: 13, fontWeight: 600, lineHeight: 1.3 }}>{p.name}</div><div style={{ fontSize: 12, color: '#6F7177' }}>{line.color} · Qty {line.qty}</div></div>
                  <div style={{ fontSize: 13, fontWeight: 700 }}>${(p.price * line.qty).toFixed(2)}</div>
                </div>
              );
            })}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, fontSize: 14, marginBottom: 16 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', color: '#3a3a3d' }}><span>Subtotal</span><span style={{ fontWeight: 600, color: '#111' }}>${subtotal.toFixed(2)}</span></div>
            <div style={{ display: 'flex', justifyContent: 'space-between', color: '#3a3a3d' }}><span>Delivery</span><span style={{ fontWeight: 600, color: '#111' }}>${shippingCost.toFixed(2)}</span></div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 16, borderTop: '1px solid #E5E5E8', marginBottom: 20 }}>
            <span style={{ fontWeight: 700, fontSize: 16 }}>Total</span>
            <span style={{ fontFamily: "'Plus Jakarta Sans'", fontWeight: 800, fontSize: 23 }}>${total.toFixed(2)}</span>
          </div>
          <button type="submit" className="hoverable" style={{ width: '100%', background: '#1A1A1D', color: '#fff', border: 'none', borderRadius: 0, padding: 16, fontSize: 15, fontWeight: 600 }}>Place Order</button>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, marginTop: 14, fontSize: 12, color: '#6F7177' }}>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#6F7177" strokeWidth="1.8"><rect x="5" y="11" width="14" height="9" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></svg>256-bit secure payment
          </div>
        </aside>
      </form>
    </main>
  );
}
