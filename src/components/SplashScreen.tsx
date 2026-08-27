import { useState } from 'react';
import FoldText from './FoldText';

export default function SplashScreen({ onDone }: { onDone: () => void }) {
  const [fading, setFading] = useState(false);

  const startExit = () => {
    setFading(true);
    setTimeout(onDone, 500);
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 999,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'radial-gradient(58% 50% at 50% 42%,rgba(196,30,92,.28),transparent 62%),linear-gradient(160deg,#0F0F12,#1A1A1D 55%,#26272D)',
        opacity: fading ? 0 : 1,
        transition: 'opacity .5s ease',
        pointerEvents: fading ? 'none' : 'auto',
      }}
    >
      <FoldText
        text="Zenikly"
        splitBy="char"
        hinge="top"
        trigger="mount"
        duration={0.9}
        stagger={0.045}
        ease="back.out(1.2)"
        perspective={575}
        creaseShading={0.65}
        fontSize={80}
        fontWeight={800}
        color="#f7f2e8"
        onComplete={() => setTimeout(startExit, 650)}
      />
    </div>
  );
}
