import { useEffect, Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { StudioProvider } from './hooks/useStudioContext';
import { LenisScrollWrapper, ScrollProgressIndicator, StudioBackgroundEffects } from './animations/ScrollEffects';
import { CustomCursorSystem } from './animations/MouseInteractions';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import {
  SearchOverlay,
  CartDrawer,
  FavouritesDrawer,
  SettingsPanel,
  ProductPreviewModal,
  GlobalToast,
} from './components/DrawersAndModals';

const HomePage = lazy(() => import('./pages/HomePage'));
const ProductsPage = lazy(() => import('./pages/ProductsPage'));
const ServicesOrdersPage = lazy(() => import('./pages/ServicesOrdersPage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.25 }}
      >
        <Suspense
          fallback={
            <div className="flex min-h-[60vh] items-center justify-center font-space text-lg font-bold text-ink">
              Loading UNGAL CUSTOMIZER Studio...
            </div>
          }
        >
          <Routes location={location}>
            <Route path="/" element={<HomePage />} />
            <Route path="/products" element={<ProductsPage />} />
            <Route path="/services" element={<ServicesOrdersPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </Suspense>
      </motion.div>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <StudioProvider>
        <LenisScrollWrapper>
          <ScrollToTop />
          <ScrollProgressIndicator />
          <StudioBackgroundEffects />
          <CustomCursorSystem />

          <div className="relative flex min-h-screen flex-col">
            <Header />
            <div className="flex-1">
              <AnimatedRoutes />
            </div>
            <Footer />
          </div>

          <SearchOverlay />
          <CartDrawer />
          <FavouritesDrawer />
          <SettingsPanel />
          <ProductPreviewModal />
          <GlobalToast />
        </LenisScrollWrapper>
      </StudioProvider>
    </BrowserRouter>
  );
}
