import { Outlet, Route, Routes } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import { CartProvider } from './context/CartContext';
import { AiFlowProvider } from './context/AiFlowContext';
import { AuthProvider } from './context/AuthContext';
import { SplashProvider } from './context/SplashContext';
import Home from './pages/Home';
import Listing from './pages/Listing';
import ProductDetail from './pages/ProductDetail';
import CompleteTheLook from './pages/CompleteTheLook';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import OrderSuccess from './pages/OrderSuccess';
import AiIntro from './pages/ai/AiIntro';
import AiQuestions from './pages/ai/AiQuestions';
import AiGenerating from './pages/ai/AiGenerating';
import AiResults from './pages/ai/AiResults';
import AuthPage from './pages/AuthPage';
import Account from './pages/Account';

function Layout() {
  return (
    <>
      <Header />
      <div style={{ height: 'var(--header-h, 114px)' }} />
      <Outlet />
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <AiFlowProvider>
          <SplashProvider>
            <Routes>
              <Route element={<Layout />}>
                <Route path="/" element={<Home />} />
                <Route path="/shop" element={<Listing />} />
                <Route path="/product/:id" element={<ProductDetail />} />
                <Route path="/look" element={<CompleteTheLook />} />
                <Route path="/cart" element={<Cart />} />
                <Route path="/checkout" element={<Checkout />} />
                <Route path="/success" element={<OrderSuccess />} />
                <Route path="/ai" element={<AiIntro />} />
                <Route path="/ai/questions" element={<AiQuestions />} />
                <Route path="/ai/generating" element={<AiGenerating />} />
                <Route path="/ai/results" element={<AiResults />} />
                <Route path="/account" element={<Account />} />
              </Route>
              {/* Standalone: no site header/footer, full-bleed animated background */}
              <Route path="/login" element={<AuthPage />} />
              <Route path="/signup" element={<AuthPage />} />
            </Routes>
          </SplashProvider>
        </AiFlowProvider>
      </CartProvider>
    </AuthProvider>
  );
}
