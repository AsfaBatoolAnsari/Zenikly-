import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import type { Product } from '../data/products';

export default function ProductCard({ product, matchPct }: { product: Product; matchPct?: string }) {
  const navigate = useNavigate();
  const { add } = useCart();
  const [wished, setWished] = useState(false);

  const quickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    add(product, product.colors[0]?.name ?? 'Default');
  };

  return (
    <div onClick={() => navigate(`/product/${product.id}`)} className="product-card">
      <div className="product-card__media">
        <div className="product-card__img" style={{ backgroundImage: `url('${product.img}')` }} />
        {product.tag && (
          <span style={{ position: 'absolute', top: 12, left: 12, background: '#111', color: '#fff', fontSize: 10.5, fontWeight: 700, letterSpacing: '.05em', padding: '6px 10px' }}>{product.tag}</span>
        )}
        {matchPct && (
          <span style={{ position: 'absolute', top: 12, left: product.tag ? undefined : 12, bottom: product.tag ? 12 : undefined, right: product.tag ? 12 : undefined, background: 'rgba(255,255,255,.95)', border: '1px solid #E5E5E8', padding: '5px 9px', fontSize: 11, fontWeight: 800, display: 'flex', alignItems: 'center', gap: 4 }}>
            <span style={{ width: 5, height: 5, borderRadius: '50%', background: 'linear-gradient(135deg,#C41E5C,#FF8FB8)' }} />{matchPct}
          </span>
        )}
        <button className="product-card__wish" onClick={(e) => { e.stopPropagation(); setWished((v) => !v); }} aria-label="Toggle wishlist">
          <svg width="16" height="16" viewBox="0 0 24 24" fill={wished ? '#C41E5C' : 'none'} stroke={wished ? '#C41E5C' : '#111'} strokeWidth="1.6"><path d="M12 20s-7-4.6-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.4-7 10-7 10z" /></svg>
        </button>
        <button className="product-card__quickadd" onClick={quickAdd}>Quick Add</button>
      </div>
      <div style={{ padding: '14px 16px 18px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginBottom: 5 }}>
          <span style={{ fontSize: 12, color: '#111' }}>★</span>
          <span style={{ fontSize: 12, color: '#6F7177' }}>{product.rating}</span>
        </div>
        <div style={{ fontFamily: "'Plus Jakarta Sans'", fontWeight: 600, fontSize: 15, marginBottom: 6 }}>{product.name}</div>
        <div style={{ fontWeight: 700, fontSize: 15 }}>${product.price}</div>
      </div>
    </div>
  );
}
