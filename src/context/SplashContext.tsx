import { createContext, useContext, useState, type ReactNode } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import SplashScreen from '../components/SplashScreen';

const SplashCtx = createContext<() => void>(() => {});

export function SplashProvider({ children }: { children: ReactNode }) {
  const [show, setShow] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const goHome = () => {
    if (location.pathname === '/') return;
    navigate('/');
    setShow(true);
  };

  return (
    <SplashCtx.Provider value={goHome}>
      {children}
      {show && <SplashScreen onDone={() => setShow(false)} />}
    </SplashCtx.Provider>
  );
}

export const useGoHome = () => useContext(SplashCtx);
