import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAiFlow } from '../../context/AiFlowContext';

const genSteps = [
  { label: 'Analyzing your style profile', delay: '.1s' },
  { label: 'Scanning the premium product catalog', delay: '.7s' },
  { label: 'Scoring your best matches', delay: '1.3s' },
  { label: 'Assembling complete looks', delay: '1.9s' },
];

export default function AiGenerating() {
  const navigate = useNavigate();
  const { loading, picks, answers } = useAiFlow();

  useEffect(() => {
    if (loading) return;
    if (!answers.gender) { navigate('/ai'); return; }
    navigate('/ai/results');
  }, [loading, picks, answers, navigate]);

  return (
    <main className="page-enter" style={{ position: 'relative', background: '#0F0F12', minHeight: '90vh', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(50% 40% at 50% 30%,rgba(224,64,125,.18),transparent 62%),linear-gradient(160deg,#0F0F12,#1A1A1D 60%,#26272D)' }} />
      <div style={{ position: 'relative', textAlign: 'center', padding: '60px 40px', maxWidth: 520 }}>
        <div style={{ position: 'relative', width: 150, height: 150, margin: '0 auto 36px' }}>
          <div style={{ position: 'absolute', inset: 0, borderRadius: '50%', border: '2px solid rgba(224,64,125,.28)', borderTopColor: '#D9DCE3', animation: 'zspin 2.4s linear infinite' }} />
          <div style={{ position: 'absolute', inset: 16, borderRadius: '50%', border: '2px solid rgba(196,30,92,.22)', borderBottomColor: '#9A9EA9', animation: 'zspinr 3.2s linear infinite' }} />
          <div style={{ position: 'absolute', inset: 38, borderRadius: '50%', background: 'linear-gradient(135deg,#FF8FB8,#C41E5C)', animation: 'zorb 2.6s ease-in-out infinite', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ width: 16, height: 16, borderRadius: '50%', background: '#0F0F12' }} />
          </div>
        </div>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(255,255,255,.08)', border: '1px solid rgba(255,255,255,.16)', borderRadius: 0, padding: '7px 14px', fontSize: 11.5, fontWeight: 700, letterSpacing: '.06em', color: '#fff', marginBottom: 20 }}>ZENIKLY AI · WORKING</div>
        <h1 style={{ fontFamily: "'Plus Jakarta Sans'", fontWeight: 800, fontSize: 34, letterSpacing: '-.02em', color: '#fff', marginBottom: 12 }}>Curating your edit</h1>
        <p style={{ fontSize: 15.5, color: 'rgba(255,255,255,.6)', marginBottom: 34, lineHeight: 1.55 }}>Matching your profile against our premium catalog to build your personalized picks.</p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, textAlign: 'left', maxWidth: 360, margin: '0 auto' }}>
          {genSteps.map((g) => (
            <div key={g.label} style={{ display: 'flex', alignItems: 'center', gap: 13, background: 'rgba(255,255,255,.05)', border: '1px solid rgba(255,255,255,.1)', borderRadius: 0, padding: '13px 16px', opacity: 0, animation: 'zrise .5s ease forwards', animationDelay: g.delay }}>
              <span style={{ width: 22, height: 22, borderRadius: '50%', background: 'linear-gradient(135deg,#FF8FB8,#C41E5C)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#0F0F12', fontSize: 12, fontWeight: 800, flexShrink: 0 }}>✓</span>
              <span style={{ color: 'rgba(255,255,255,.86)', fontSize: 14, fontWeight: 500 }}>{g.label}</span>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
