import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { products, type Product } from '../data/products';
import { BUDGET_RANGES } from '../types/ai';
import { useGoHome } from '../context/SplashContext';

const allCategories: (Product['category'] | 'All')[] = ['All', 'Bags', 'Dresses', 'Shoes', 'Outerwear', 'Jewelry'];
const sortOptions = ['Recommended', 'Price: Low to High', 'Price: High to Low', 'Top Rated'];
const aiFilters = ['High AI Match', 'Best for Daily Wear', 'Best for Office', 'Luxe Picks', 'Budget Friendly'];
const filterGroups: { name: 'Price' | 'Occasion' | 'Style'; opts: string[] }[] = [
  { name: 'Price', opts: ['Under $100', '$100–$250', '$250–$500', 'Premium'] },
  { name: 'Occasion', opts: ['Daily Wear', 'Office', 'Dinner', 'Travel', 'Wedding'] },
  { name: 'Style', opts: ['Minimal', 'Elegant', 'Classic', 'Trendy', 'Luxe'] },
];

const possessive = (g: string) => (g === 'Kids' ? "Kids'" : `${g}'s`);

export default function Listing() {
  const navigate = useNavigate();
  const goHome = useGoHome();
  const [params, setParams] = useSearchParams();
  const [sort, setSort] = useState('Recommended');
  const category = (params.get('category') as Product['category'] | null) || 'All';
  const gender = params.get('gender');

  const [selected, setSelected] = useState<{ Price: string[]; Occasion: string[]; Style: string[] }>(() => ({
    Price: [],
    Occasion: params.get('occasion') ? [params.get('occasion') as string] : [],
    Style: params.get('style') ? [params.get('style') as string] : [],
  }));

  const occasionParam = params.get('occasion');
  const styleParam = params.get('style');
  useEffect(() => {
    if (occasionParam) setSelected((s) => (s.Occasion.includes(occasionParam) ? s : { ...s, Occasion: [occasionParam] }));
    if (styleParam) setSelected((s) => (s.Style.includes(styleParam) ? s : { ...s, Style: [styleParam] }));
  }, [occasionParam, styleParam]);

  const toggle = (group: 'Price' | 'Occasion' | 'Style', opt: string) => {
    setSelected((s) => {
      const cur = s[group];
      const next = cur.includes(opt) ? cur.filter((o) => o !== opt) : [...cur, opt];
      return { ...s, [group]: next };
    });
  };

  const clearFilters = () => setSelected({ Price: [], Occasion: [], Style: [] });
  const activeFilterCount = selected.Price.length + selected.Occasion.length + selected.Style.length;

  const filtered = useMemo(() => {
    let list = category === 'All' ? products : products.filter((p) => p.category === category);

    if (selected.Price.length) {
      list = list.filter((p) => selected.Price.some((label) => {
        const range = BUDGET_RANGES[label];
        return range && p.price >= range[0] && p.price <= range[1];
      }));
    }
    if (selected.Occasion.length) {
      list = list.filter((p) => selected.Occasion.some((o) => p.occasions.includes(o)));
    }
    if (selected.Style.length) {
      list = list.filter((p) => selected.Style.some((s) => p.styles.includes(s)));
    }

    if (sort === 'Price: Low to High') list = [...list].sort((a, b) => a.price - b.price);
    else if (sort === 'Price: High to Low') list = [...list].sort((a, b) => b.price - a.price);
    else if (sort === 'Top Rated') list = [...list].sort((a, b) => b.rating - a.rating);
    return list;
  }, [category, sort, selected]);

  const setCategory = (c: string) => {
    if (c === 'All') { params.delete('category'); setParams(params); }
    else setParams(gender ? { category: c, gender } : { category: c });
  };

  return (
    <main className="page-enter z-container" style={{ maxWidth: 1320, margin: '0 auto', padding: '36px 40px 90px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: '#6F7177', marginBottom: 18 }}>
        <span onClick={goHome} style={{ cursor: 'pointer' }}>Home</span><span>/</span>
        {gender && (
          <>
            <span onClick={() => navigate(`/shop?gender=${gender}`)} style={{ cursor: 'pointer' }}>{gender}</span><span>/</span>
          </>
        )}
        <span style={{ color: '#111' }}>{category === 'All' ? 'Shop' : category}</span>
      </div>
      <h1 style={{ fontFamily: "'Plus Jakarta Sans'", fontWeight: 800, fontSize: 40, letterSpacing: '-.02em', marginBottom: 8 }}>
        {gender ? `${possessive(gender)} ${category === 'All' ? 'Shop' : category}` : (category === 'All' ? 'Shop All' : category)}
      </h1>
      <p style={{ fontSize: 16, color: '#6F7177', marginBottom: 24, maxWidth: 560 }}>Explore premium pieces curated for everyday elegance and modern styling.</p>

      <div style={{ background: 'linear-gradient(135deg,#1A1A1D 0%,#4A0F2C 30%,#C41E5C 55%,#E0407D 78%,#FF8FB8 150%)', borderRadius: 0, padding: '20px 26px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 20, marginBottom: 32, color: '#fff', flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <span style={{ width: 38, height: 38, borderRadius: 0, background: 'rgba(255,255,255,.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16 }}>✦</span>
          <div>
            <div style={{ fontFamily: "'Plus Jakarta Sans'", fontWeight: 700, fontSize: 16, marginBottom: 2 }}>Need help finding the right piece?</div>
            <div style={{ fontSize: 13.5, color: 'rgba(255,255,255,.75)' }}>Let Zenikly AI recommend one for your style and occasion.</div>
          </div>
        </div>
        <button onClick={() => navigate('/ai')} className="hoverable" style={{ background: '#fff', color: '#111', border: 'none', borderRadius: 0, padding: '13px 24px', fontSize: 14, fontWeight: 700, whiteSpace: 'nowrap' }}>Ask AI</button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '240px 1fr', gap: 36, alignItems: 'start' }} className="split-hero">
        <aside className="sticky-panel" style={{ position: 'sticky', top: 'calc(var(--header-h, 114px) + 16px)' }}>
          <div style={{ background: 'linear-gradient(135deg,#F5F5F6,#EDEFF3)', border: '1px solid #E5E5E8', borderRadius: 0, padding: 18, marginBottom: 18 }}>
            <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: '.06em', color: '#2A2B31', marginBottom: 12, display: 'flex', alignItems: 'center', gap: 7 }}>
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'linear-gradient(135deg,#C41E5C,#FF8FB8)' }} />AI FILTERS
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {aiFilters.map((f) => (
                <div key={f} className="hoverable" style={{ background: '#fff', border: '1px solid #E5E5E8', borderRadius: 0, padding: '9px 12px', fontSize: 13, fontWeight: 500, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }} onClick={() => navigate('/ai')}>{f}<span style={{ color: '#6F7177', fontSize: 11 }}>+</span></div>
              ))}
            </div>
          </div>
          <div style={{ borderBottom: '1px solid #E5E5E8', padding: '16px 2px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
              <div style={{ fontSize: 14, fontWeight: 600 }}>Category</div>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}>
              {allCategories.map((c) => (
                <span
                  key={c}
                  onClick={() => setCategory(c)}
                  className="hoverable"
                  style={{ border: `1px solid ${category === c ? '#111' : '#E5E5E8'}`, background: category === c ? '#111' : 'transparent', color: category === c ? '#fff' : '#3a3a3d', borderRadius: 0, padding: '6px 11px', fontSize: 12.5, cursor: 'pointer' }}
                >
                  {c}
                </span>
              ))}
            </div>
          </div>
          {filterGroups.map((g) => (
            <div key={g.name} style={{ borderBottom: '1px solid #E5E5E8', padding: '16px 2px' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: 14, fontWeight: 600, marginBottom: 10 }}>{g.name}<span style={{ color: '#6F7177' }}>▾</span></div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}>
                {g.opts.map((o) => {
                  const active = selected[g.name].includes(o);
                  return (
                    <span
                      key={o}
                      onClick={() => toggle(g.name, o)}
                      className="hoverable"
                      style={{ border: `1px solid ${active ? '#111' : '#E5E5E8'}`, background: active ? '#111' : 'transparent', color: active ? '#fff' : '#3a3a3d', borderRadius: 0, padding: '6px 11px', fontSize: 12.5, cursor: 'pointer' }}
                    >
                      {o}
                    </span>
                  );
                })}
              </div>
            </div>
          ))}
          {activeFilterCount > 0 && (
            <button onClick={clearFilters} className="hoverable" style={{ marginTop: 16, width: '100%', background: '#fff', border: '1px solid #E5E5E8', borderRadius: 0, padding: '10px', fontSize: 13, fontWeight: 600, color: '#111' }}>
              Clear filters ({activeFilterCount})
            </button>
          )}
        </aside>

        <div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20, flexWrap: 'wrap', gap: 12 }}>
            <div style={{ fontSize: 14, color: '#6F7177' }}><span style={{ color: '#111', fontWeight: 600 }}>{filtered.length}</span> products</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 13.5 }}>
              <span style={{ color: '#6F7177' }}>Sort by</span>
              <div style={{ position: 'relative' }}>
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                  style={{
                    appearance: 'none',
                    WebkitAppearance: 'none',
                    MozAppearance: 'none',
                    border: '1px solid #E5E5E8',
                    borderRadius: 0,
                    padding: '9px 34px 9px 14px',
                    fontWeight: 600,
                    fontSize: 13.5,
                    background: '#fff',
                    outline: 'none',
                    cursor: 'pointer',
                    lineHeight: 1.4,
                  }}
                >
                  {sortOptions.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#6F7177" strokeWidth="2" style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }}>
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </div>
            </div>
          </div>
          {filtered.length === 0 ? (
            <div style={{ padding: '60px 20px', textAlign: 'center', border: '1px solid #E5E5E8' }}>
              <div style={{ fontSize: 15, color: '#6F7177', marginBottom: 12 }}>No products match your filters.</div>
              <button onClick={clearFilters} className="hoverable" style={{ background: '#111', color: '#fff', border: 'none', borderRadius: 0, padding: '11px 22px', fontSize: 13.5, fontWeight: 600 }}>Clear filters</button>
            </div>
          ) : (
            <div className="grid-3">
              {filtered.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
