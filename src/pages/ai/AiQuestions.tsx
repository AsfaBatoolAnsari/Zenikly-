import { useNavigate } from 'react-router-dom';
import { questions, useAiFlow } from '../../context/AiFlowContext';

export default function AiQuestions() {
  const navigate = useNavigate();
  const { step, answers, selectOption, next, back, generate } = useAiFlow();
  const q = questions[step];
  const isFirst = step === 0;
  const isLast = step === questions.length - 1;
  const progressPct = Math.round(((step + 1) / questions.length) * 100);
  const answeredCount = (['gender', 'category', 'occasion', 'budget', 'style'] as const).filter((k) => answers[k]).length + (answers.colors.length ? 1 : 0);
  const profilePct = Math.round((answeredCount / questions.length) * 100);

  const summaryItems = [
    { label: 'Shopping For', value: answers.gender || '—' },
    { label: 'Category', value: answers.category || '—' },
    { label: 'Occasion', value: answers.occasion || '—' },
    { label: 'Budget', value: answers.budget || '—' },
    { label: 'Style', value: answers.style || '—' },
    { label: 'Colors', value: answers.colors.length ? answers.colors.join(', ') : '—' },
  ];

  const handleGenerate = () => {
    generate();
    navigate('/ai/generating');
  };

  return (
    <main className="page-enter" style={{ position: 'relative', background: '#0F0F12', minHeight: '90vh', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(58% 44% at 16% 6%,rgba(224,64,125,.16),transparent 60%),radial-gradient(50% 40% at 92% 16%,rgba(196,30,92,.16),transparent 62%),linear-gradient(160deg,#0F0F12,#1A1A1D 55%,#26272D)' }} />
      <div style={{ position: 'relative', maxWidth: 1180, margin: '0 auto', padding: '44px 40px 90px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 22, flexWrap: 'wrap', gap: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 13 }}>
            <span style={{ width: 36, height: 36, borderRadius: '50%', background: 'linear-gradient(135deg,#FF8FB8,#C41E5C)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 22px rgba(224,64,125,.45)' }}>
              <span style={{ width: 11, height: 11, borderRadius: '50%', background: '#0F0F12' }} />
            </span>
            <div>
              <div style={{ color: '#fff', fontFamily: "'Plus Jakarta Sans'", fontWeight: 700, fontSize: 15.5 }}>Zenikly AI Stylist</div>
              <div style={{ color: 'rgba(255,255,255,.5)', fontSize: 12 }}>Building your style profile</div>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: 'rgba(255,255,255,.08)', border: '1px solid rgba(255,255,255,.16)', borderRadius: 0, padding: '8px 15px', color: '#fff', fontSize: 12.5, fontWeight: 600 }}>Step {step + 1} / {questions.length}</div>
        </div>

        <div style={{ height: 7, borderRadius: 0, background: 'rgba(255,255,255,.1)', overflow: 'hidden', marginBottom: 32 }}>
          <div style={{ width: `${progressPct}%`, height: '100%', borderRadius: 0, background: 'linear-gradient(90deg,#C41E5C,#E0407D 50%,#FF8FB8)', backgroundSize: '200% 100%', animation: 'zshimmer 2.4s linear infinite', transition: 'width .4s ease' }} />
        </div>

        <div className="split-hero" style={{ gridTemplateColumns: '1.55fr 1fr', gap: 26, alignItems: 'start' }}>
          <div style={{ background: '#fff', borderRadius: 0, padding: '40px 40px 32px', boxShadow: '0 30px 70px rgba(0,0,0,.42)' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: '#F5F5F6', borderRadius: 0, padding: '6px 13px', fontSize: 11, fontWeight: 700, letterSpacing: '.06em', color: '#52555F', marginBottom: 18 }}>
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'linear-gradient(135deg,#C41E5C,#FF8FB8)' }} />QUESTION {step + 1}
            </div>
            <h2 style={{ fontFamily: "'Plus Jakarta Sans'", fontWeight: 700, fontSize: 30, letterSpacing: '-.01em', marginBottom: 8 }}>{q.title}</h2>
            <p style={{ fontSize: 15, color: '#6F7177', marginBottom: 28 }}>{q.sub}</p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 13 }}>
              {q.options.map((o) => {
                const sel = q.multi ? answers.colors.includes(o) : answers[q.key] === o;
                return (
                  <div
                    key={o}
                    onClick={() => selectOption(q, o)}
                    style={{
                      borderRadius: 0, padding: '17px 18px', fontSize: 15, fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 13, transition: 'all .18s ease',
                      background: sel ? 'linear-gradient(135deg,#1A1A1D,#4A0F2C 42%,#C41E5C 78%,#E0407D)' : '#ffffff',
                      color: sel ? '#ffffff' : '#111111',
                      border: sel ? '1px solid #1A1A1D' : '1px solid #E5E5E8',
                      boxShadow: sel ? '0 10px 24px rgba(26,26,29,.26)' : 'none',
                    }}
                  >
                    <span style={{
                      width: 19, height: 19, borderRadius: '50%', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 800, transition: 'all .18s ease',
                      border: sel ? '1px solid rgba(255,255,255,.9)' : '1px solid #C9CCD3',
                      background: sel ? '#ffffff' : 'transparent',
                      color: sel ? '#1A1A1D' : 'transparent',
                    }}>{sel ? '✓' : ''}</span>
                    {o}
                  </div>
                );
              })}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 34, paddingTop: 24, borderTop: '1px solid #F0F0F2' }}>
              <button onClick={isFirst ? () => navigate('/ai') : back} className="hoverable" style={{ background: '#fff', color: '#111', border: '1px solid #E5E5E8', borderRadius: 0, padding: '14px 26px', fontSize: 14, fontWeight: 600 }}>← Back</button>
              {isLast ? (
                <button onClick={handleGenerate} className="hoverable" style={{ background: 'linear-gradient(135deg,#1A1A1D 0%,#4A0F2C 30%,#C41E5C 55%,#E0407D 78%,#FF8FB8 140%)', color: '#fff', border: 'none', borderRadius: 0, padding: '15px 30px', fontSize: 14, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 9, boxShadow: '0 12px 30px rgba(196,30,92,.3)' }}>
                  <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#fff', boxShadow: '0 0 8px #fff' }} />Generate My Picks
                </button>
              ) : (
                <button onClick={next} className="hoverable" style={{ background: '#1A1A1D', color: '#fff', border: 'none', borderRadius: 0, padding: '14px 32px', fontSize: 14, fontWeight: 700 }}>Next →</button>
              )}
            </div>
          </div>

          <div className="sticky-panel" style={{ background: 'rgba(255,255,255,.06)', border: '1px solid rgba(255,255,255,.14)', borderRadius: 0, padding: 26, backdropFilter: 'blur(10px)', position: 'sticky', top: 'calc(var(--header-h, 114px) + 16px)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 22 }}>
              <div style={{ position: 'relative', width: 76, height: 76, borderRadius: '50%', background: `conic-gradient(#D9DCE3 ${profilePct}%, rgba(255,255,255,.12) 0)`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <div style={{ width: 60, height: 60, borderRadius: '50%', background: '#17171B', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                  <span style={{ color: '#fff', fontFamily: "'Plus Jakarta Sans'", fontWeight: 800, fontSize: 18 }}>{profilePct}%</span>
                </div>
              </div>
              <div>
                <div style={{ color: '#fff', fontFamily: "'Plus Jakarta Sans'", fontWeight: 700, fontSize: 15 }}>Profile ready</div>
                <div style={{ color: 'rgba(255,255,255,.55)', fontSize: 12.5, lineHeight: 1.4 }}>The more you share, the sharper your matches.</div>
              </div>
            </div>
            <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '.08em', color: 'rgba(255,255,255,.5)', marginBottom: 14 }}>STYLE PROFILE</div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              {summaryItems.map((s) => (
                <div key={s.label} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, padding: '11px 0', borderBottom: '1px solid rgba(255,255,255,.08)' }}>
                  <span style={{ fontSize: 12.5, color: 'rgba(255,255,255,.55)' }}>{s.label}</span>
                  <span style={{ fontSize: 13, fontWeight: 600, color: '#fff', textAlign: 'right', maxWidth: '62%' }}>{s.value}</span>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 18, background: 'linear-gradient(135deg,rgba(224,64,125,.14),rgba(74,15,44,.14))', border: '1px solid rgba(255,255,255,.12)', borderRadius: 0, padding: 15, fontSize: 12.5, color: 'rgba(255,255,255,.8)', lineHeight: 1.5, display: 'flex', gap: 9 }}>
              <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#D9DCE3', boxShadow: '0 0 8px #D9DCE3', marginTop: 4, flexShrink: 0 }} />
              Next up, I'll turn this into a curated edit and a try-on look.
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
