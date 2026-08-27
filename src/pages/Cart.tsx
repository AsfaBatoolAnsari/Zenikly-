import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { byId, products } from '../data/products';

const FREE_SHIPPING_THRESHOLD = 150;
const SHIPPING_COST = 8;

export default function Cart() {
  const navigate = useNavigate();
  const { lines, subtotal, setQty, remove, add } = useCart();
  const [promo, setPromo] = useState('');
  const [applied, setApplied] = useState(false);

  const discount = applied ? subtotal * 0.1 : 0;
  const shipping = lines.length === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_COST;
  const total = subtotal + shipping - discount;
  const remainingForFree = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const shippingProgress = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));

  const cartProductIds = new Set(lines.map((l) => l.productId));
  const suggestions = products.filter((p) => !cartProductIds.has(p.id)).slice(0, 2);

  if (lines.length === 0) {
    return (
      <main className="page-enter z-container" style={{ padding: '90px 40px', textAlign: 'center' }}>
        <h1 style={{ fontFamily: "'Plus Jakarta Sans'", fontWeight: 800, fontSize: 32, marginBottom: 12 }}>Your bag is empty</h1>
        <p style={{ fontSize: 15, color: '#6F7177', marginBottom: 26 }}>Discover pieces curated for your style, or let our AI stylist pick for you.</p>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
          <button onClick={() => navigate('/shop')} style={{ background: '#1A1A1D', color: '#fff', border: 'none', borderRadius: 0, padding: '15px 28px', fontSize: 14, fontWeight: 600 }}>Shop Now</button>
          <button onClick={() => navigate('/ai')} style={{ background: '#fff', color: '#111', border: '1px solid #E5E5E8', borderRadius: 0, padding: '15px 28px', fontSize: 14, fontWeight: 600 }}>Ask AI Stylist</button>
        </div>
      </main>
    );
  }

  return (
    <main className="page-enter z-container" style={{ maxWidth: 1200, margin: '0 auto', padding: '40px 40px 90px' }}>
      <h1 style={{ fontFamily: "'Plus Jakarta Sans'", fontWeight: 800, fontSize: 36, letterSpacing: '-.02em', marginBottom: 4 }}>Shopping Bag</h1>
      <p style={{ fontSize: 15, color: '#6F7177', marginBottom: 28 }}>{lines.reduce((a, l) => a + l.qty, 0)} items in your bag</p>

      <div className="split-hero" style={{ gridTemplateColumns: '1fr 380px', alignItems: 'start' }}>
        <div>
          <div style={{ background: '#FAFAFA', border: '1px solid #E5E5E8', borderRadius: 0, padding: '18px 20px', marginBottom: 20 }}>
            <div style={{ fontSize: 13.5, marginBottom: 10 }}>
              {remainingForFree > 0 ? <><span style={{ fontWeight: 700 }}>You're ${remainingForFree.toFixed(0)} away</span> from free shipping.</> : <span style={{ fontWeight: 700 }}>You've unlocked free shipping!</span>}
            </div>
            <div style={{ height: 7, borderRadius: 0, background: '#E5E5E8', overflow: 'hidden' }}>
              <div style={{ width: `${shippingProgress}%`, height: '100%', background: 'linear-gradient(90deg,#1A1A1D,#4A0F2C 34%,#C41E5C 60%,#E0407D 84%,#FF8FB8)' }} />
            </div>
          </div>

          <div style={{ border: '1px solid #E5E5E8', borderRadius: 0, overflow: 'hidden' }}>
            {lines.map((line) => {
              const p = byId(line.productId);
              if (!p) return null;
              return (
                <div key={p.id + line.color} style={{ display: 'flex', gap: 18, padding: 20, borderBottom: '1px solid #F0F0F2' }}>
                  <div onClick={() => navigate(`/product/${p.id}`)} style={{ width: 96, height: 120, borderRadius: 0, overflow: 'hidden', background: '#E5E5E8', flexShrink: 0, cursor: 'pointer' }}>
                    <div style={{ width: '100%', height: '100%', backgroundImage: `url('${p.img}')`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 }}>
                      <div>
                        <div style={{ fontSize: 11.5, color: '#6F7177', marginBottom: 3 }}>{p.category}</div>
                        <div style={{ fontFamily: "'Plus Jakarta Sans'", fontWeight: 600, fontSize: 16, marginBottom: 6 }}>{p.name}</div>
                      </div>
                      <div style={{ fontFamily: "'Plus Jakarta Sans'", fontWeight: 700, fontSize: 16, whiteSpace: 'nowrap' }}>${(p.price * line.qty).toFixed(2)}</div>
                    </div>
                    <div style={{ fontSize: 13, color: '#6F7177', marginBottom: 14 }}>Color: {line.color}</div>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <div style={{ display: 'flex', alignItems: 'center', border: '1px solid #E5E5E8', borderRadius: 0, overflow: 'hidden' }}>
                        <button onClick={() => setQty(p.id, line.color, line.qty - 1)} style={{ width: 34, height: 34, border: 'none', background: '#fff', fontSize: 16 }}>−</button>
                        <div style={{ width: 36, textAlign: 'center', fontWeight: 600, fontSize: 14 }}>{line.qty}</div>
                        <button onClick={() => setQty(p.id, line.color, line.qty + 1)} style={{ width: 34, height: 34, border: 'none', background: '#fff', fontSize: 16 }}>+</button>
                      </div>
                      <span onClick={() => remove(p.id, line.color)} style={{ fontSize: 13, color: '#6F7177', cursor: 'pointer', textDecoration: 'underline' }}>Remove</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {suggestions.length > 0 && (
            <div style={{ marginTop: 32 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
                <span style={{ width: 7, height: 7, borderRadius: '50%', background: 'linear-gradient(135deg,#C41E5C,#FF8FB8)' }} />
                <h2 style={{ fontFamily: "'Plus Jakarta Sans'", fontWeight: 700, fontSize: 20 }}>You May Also Like</h2>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                {suggestions.map((p) => (
                  <div key={p.id} onClick={() => navigate(`/product/${p.id}`)} className="hoverable" style={{ cursor: 'pointer', display: 'flex', gap: 14, background: '#fff', border: '1px solid #E5E5E8', borderRadius: 0, padding: 14 }}>
                    <div style={{ width: 72, height: 88, borderRadius: 0, overflow: 'hidden', background: '#E5E5E8', flexShrink: 0 }}><div style={{ width: '100%', height: '100%', backgroundImage: `url('${p.img}')`, backgroundSize: 'cover', backgroundPosition: 'center' }} /></div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 11, color: '#6F7177', marginBottom: 3 }}>{p.category}</div>
                      <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 5 }}>{p.name}</div>
                      <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 8 }}>${p.price}</div>
                      <button onClick={(e) => { e.stopPropagation(); add(p, p.colors[0]?.name ?? 'Default'); }} style={{ background: '#111', color: '#fff', border: 'none', borderRadius: 0, padding: '7px 13px', fontSize: 12, fontWeight: 600 }}>Add</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <aside className="sticky-panel" style={{ position: 'sticky', top: 'calc(var(--header-h, 114px) + 16px)', background: '#fff', border: '1px solid #E5E5E8', borderRadius: 0, padding: 26 }}>
          <h2 style={{ fontFamily: "'Plus Jakarta Sans'", fontWeight: 700, fontSize: 20, marginBottom: 20 }}>Order Summary</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, fontSize: 14.5, marginBottom: 18 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', color: '#3a3a3d' }}><span>Subtotal</span><span style={{ fontWeight: 600, color: '#111' }}>${subtotal.toFixed(2)}</span></div>
            <div style={{ display: 'flex', justifyContent: 'space-between', color: '#3a3a3d' }}><span>Shipping</span><span style={{ fontWeight: 600, color: '#111' }}>{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span></div>
            {applied && <div style={{ display: 'flex', justifyContent: 'space-between', color: '#3a3a3d' }}><span>Discount (WELCOME10)</span><span style={{ fontWeight: 600, color: '#111' }}>− ${discount.toFixed(2)}</span></div>}
          </div>
          <div style={{ display: 'flex', gap: 8, marginBottom: 18 }}>
            <input value={promo} onChange={(e) => setPromo(e.target.value)} placeholder="Promo code" style={{ flex: 1, border: '1px solid #E5E5E8', borderRadius: 0, padding: '12px 14px', fontSize: 14, outline: 'none' }} />
            <button onClick={() => setApplied(promo.trim().toUpperCase() === 'WELCOME10')} style={{ background: '#F0F0F2', border: '1px solid #E5E5E8', borderRadius: 0, padding: '0 18px', fontSize: 13, fontWeight: 600 }}>Apply</button>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 18, borderTop: '1px solid #E5E5E8', marginBottom: 20 }}>
            <span style={{ fontWeight: 700, fontSize: 17 }}>Total</span>
            <span style={{ fontFamily: "'Plus Jakarta Sans'", fontWeight: 800, fontSize: 24 }}>${total.toFixed(2)}</span>
          </div>
          <button onClick={() => navigate('/checkout')} className="hoverable" style={{ width: '100%', background: '#1A1A1D', color: '#fff', border: 'none', borderRadius: 0, padding: 16, fontSize: 15, fontWeight: 600, marginBottom: 12 }}>Checkout</button>
          <button onClick={() => navigate('/shop')} className="hoverable" style={{ width: '100%', background: '#fff', color: '#111', border: '1px solid #E5E5E8', borderRadius: 0, padding: 14, fontSize: 14, fontWeight: 600 }}>Continue Shopping</button>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, marginTop: 16, fontSize: 12, color: '#6F7177' }}>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#6F7177" strokeWidth="1.8"><rect x="5" y="11" width="14" height="9" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></svg>Secure encrypted checkout
          </div>
        </aside>
      </div>
    </main>
  );
}
