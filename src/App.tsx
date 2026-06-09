import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import WhatsAppCTA from './components/WhatsAppCTA';
import AdmissionModal from './components/AdmissionModal';
import AdmissionBanner from './components/AdmissionBanner';
import Home from './pages/Home';
import About from './pages/About';
import Programs from './pages/Programs';
import Gallery from './pages/Gallery';
import Contact from './pages/Contact';
import DemoPage from './components/ui/demo';

// PageManager Component to handle scroll reset and SEO updates
const PageManager: React.FC = () => {
  const location = useLocation();

  useEffect(() => {
    // Scroll reset on route change
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Dynamic Title & Meta Description update
    let title = "Vatsalya Academy | Khojwan, Varanasi";
    let desc = "Vatsalya Academy is Varanasi's premier pre-school and primary educational institution in Khojwan.";

    switch (location.pathname) {
      case '/':
        title = "Vatsalya Academy | Best Pre-School & Primary School in Khojwan, Varanasi";
        desc = "Vatsalya Academy provides a nurturing, child-centric learning environment for children aged 2–12 in Varanasi. Admissions Open for 2025–26!";
        break;
      case '/about':
        title = "About Us | Vatsalya Academy Varanasi";
        desc = "Learn about our founding, history, mission, vision, values, and meet the certified faculty at Vatsalya Academy in Khojwan.";
        break;
      case '/programs':
        title = "Academic Programs & Syllabus | Vatsalya Academy Varanasi";
        desc = "Explore school curriculum details for Playgroup, Nursery, LKG, UKG, Primary classes 1–5, and co-curricular programs.";
        break;
      case '/gallery':
        title = "Photo Gallery & Events | Vatsalya Academy Varanasi";
        desc = "Take a visual tour of smart classrooms, student science labs, sports meets, and co-curricular activity sessions.";
        break;
      case '/contact':
        title = "Contact Admissions Office | Vatsalya Academy Varanasi";
        desc = "Contact us via phone 070076 80668, email, or visit our Khojwan, Varanasi campus. Submit online admission inquiries.";
        break;
      case '/demo':
        title = "Raw Base Club Hero Template Demo";
        desc = "Demonstration page displaying the original raw Base Club Hero component.";
        break;
    }

    document.title = title;

    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', desc);
    }
  }, [location.pathname]);

  return null;
};

// Layout wrapper to easily toggle navbar/footer and banners on standard routes
interface LayoutWrapperProps {
  children: React.ReactNode;
  onOpenEnroll: () => void;
  showBanner?: boolean;
}

const LayoutWrapper: React.FC<LayoutWrapperProps> = ({ children, onOpenEnroll, showBanner = true }) => {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar onOpenEnroll={onOpenEnroll} />
      <main className="flex-grow">
        {children}
      </main>
      {showBanner && <AdmissionBanner onOpenEnroll={onOpenEnroll} />}
      <Footer />
    </div>
  );
};

export const App: React.FC = () => {
  const [isEnrollOpen, setIsEnrollOpen] = useState(false);

  return (
    <Router>
      <PageManager />
      
      {/* Route mapping */}
      <Routes>
        
        {/* Standard Academic Routes */}
        <Route 
          path="/" 
          element={
            <LayoutWrapper onOpenEnroll={() => setIsEnrollOpen(true)} showBanner={false}>
              <Home onOpenEnroll={() => setIsEnrollOpen(true)} />
            </LayoutWrapper>
          } 
        />
        <Route 
          path="/about" 
          element={
            <LayoutWrapper onOpenEnroll={() => setIsEnrollOpen(true)}>
              <About />
            </LayoutWrapper>
          } 
        />
        <Route 
          path="/programs" 
          element={
            <LayoutWrapper onOpenEnroll={() => setIsEnrollOpen(true)}>
              <Programs />
            </LayoutWrapper>
          } 
        />
        <Route 
          path="/gallery" 
          element={
            <LayoutWrapper onOpenEnroll={() => setIsEnrollOpen(true)}>
              <Gallery />
            </LayoutWrapper>
          } 
        />
        <Route 
          path="/contact" 
          element={
            <LayoutWrapper onOpenEnroll={() => setIsEnrollOpen(true)} showBanner={false}>
              <Contact />
            </LayoutWrapper>
          } 
        />

        {/* Demo Route - Shows raw, original baseclub hero component layout */}
        <Route path="/demo" element={<DemoPage />} />

      </Routes>

      {/* Global Overlays */}
      <WhatsAppCTA />
      <AdmissionModal isOpen={isEnrollOpen} onClose={() => setIsEnrollOpen(false)} />
    </Router>
  );
};

export default App;
