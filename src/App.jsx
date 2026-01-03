import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';

// Components
import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';

// Pages
import Gateway from './pages/Gateway';
import HotelHome from './pages/hotel/Home';
import HousingHome from './pages/housing/Home';
import PropertyHome from './pages/property/Home';
import PrivacyPolicy from './pages/legal/PrivacyPolicy';
import TermsOfService from './pages/legal/TermsOfService';
import Partner from './pages/Partner';

// Scroll to top on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

import { AnimatePresence } from 'framer-motion';
import LoadingScreen from './components/common/LoadingScreen';

function App() {
  const [isLoading, setIsLoading] = React.useState(true);

  return (
    <ThemeProvider>
      <Router>
        <ScrollToTop />
        <AnimatePresence mode='wait'>
          {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}
        </AnimatePresence>

        <div className="flex flex-col min-h-screen transition-colors duration-300 dark:bg-slate-900">
          <Navbar />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Gateway />} />
              <Route path="/hotel" element={<HotelHome />} />
              <Route path="/housing" element={<HousingHome />} />
              <Route path="/property" element={<PropertyHome />} />
              <Route path="/privacy" element={<PrivacyPolicy />} />
              <Route path="/terms" element={<TermsOfService />} />
              <Route path="/partner" element={<Partner />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </ThemeProvider>
  );
}

export default App;
