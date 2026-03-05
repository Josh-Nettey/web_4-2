import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { Toaster } from 'react-hot-toast';
import { SpeedInsights } from '@vercel/speed-insights/react';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';
import PageTransition from './components/PageTransition';

import Home from './pages/Home';
import Jesus from './pages/Jesus';
import Events from './pages/Events';
import GetInvolved from './pages/GetInvolved';
import Locations from './pages/Locations';
import Connect from './pages/Connect';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

// Separate component so we can use useLocation for the AnimatePresence key
function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<PageTransition><Home /></PageTransition>} />
        <Route path="/jesus" element={<PageTransition><Jesus /></PageTransition>} />
        <Route path="/events" element={<PageTransition><Events /></PageTransition>} />
        <Route path="/get-involved" element={<PageTransition><GetInvolved /></PageTransition>} />
        <Route path="/locations" element={<PageTransition><Locations /></PageTransition>} />
        <Route path="/connect" element={<PageTransition><Connect /></PageTransition>} />
      </Routes>
    </AnimatePresence>
  );
}

function App() {
  return (
    <Router>
      <ScrollToTop />
      <CustomCursor />
      
      {/* Global Toast Configuration with Apple Glass Styling */}
      <Toaster 
        position="top-center" 
        toastOptions={{
          style: {
            background: 'rgba(255, 255, 255, 0.05)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            color: '#fff',
            borderRadius: '100px',
            padding: '16px 24px',
            boxShadow: '0 20px 40px rgba(0,0,0,0.5), inset 0 1px 1px rgba(255,255,255,0.2)',
          },
          iconTheme: { primary: '#4ade80', secondary: '#000' }
        }} 
      />

      <Navbar />
      <AnimatedRoutes />
      <Footer />
      <SpeedInsights />
    </Router>
  );
}

export default App;