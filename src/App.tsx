import React, { useState, Suspense, lazy } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ThankYouModal } from "./components/ThankYouModal";
import { Navbar } from "./components/Navbar";
import { FloatingWhatsApp } from "./components/FloatingWhatsApp";
import ScrollToTop from "./components/ScrollToTop";

// Lazy load pages
const Home = lazy(() => import("./pages/Home"));
const ResultsPage = lazy(() => import("./pages/ResultsPage"));
const FreeAuditPage = lazy(() => import("./pages/FreeAuditPage"));
const AboutPage = lazy(() => import("./pages/AboutPage"));
const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy"));
const TermsOfService = lazy(() => import("./pages/TermsOfService"));
const CookiePolicy = lazy(() => import("./pages/CookiePolicy"));
const GoogleAdsService = lazy(() => import("./pages/GoogleAdsService"));
const ConversionTracking = lazy(() => import("./pages/ConversionTracking"));
const GA4Service = lazy(() => import("./pages/GA4Service"));
const GTMService = lazy(() => import("./pages/GTMService"));
const LookerStudioService = lazy(() => import("./pages/LookerStudioService"));
const GoogleAdsAudit = lazy(() => import("./pages/GoogleAdsAudit"));
const FacebookAdsService = lazy(() => import("./pages/FacebookAdsService"));
const FacebookPixelService = lazy(() => import("./pages/FacebookPixelService"));
const ServerSideTracking = lazy(() => import("./pages/ServerSideTracking"));
const CROService = lazy(() => import("./pages/CROService"));
const BlogListingPage = lazy(() => import("./pages/BlogListingPage"));
const BlogPostPage = lazy(() => import("./pages/BlogPostPage"));
const Footer = lazy(() => import("./components/Footer").then(module => ({ default: module.Footer })));

const DATA = {
  social: {
    instagram: "https://www.instagram.com/itsmukulali/",
    linkedin: "https://www.linkedin.com/in/itsmukulali/",
    facebook: "https://web.facebook.com/itsmukulali/"
  },
  contact: {
    email: "mukulalidm@gmail.com",
    phone: "+8801727380542"
  }
};

const LoadingFallback = () => (
  <div className="w-full py-20 flex items-center justify-center">
    <div className="w-10 h-10 border-4 border-brand-accent border-t-transparent rounded-full animate-spin" />
  </div>
);

export default function App() {
  const [showThankYou, setShowThankYou] = useState(false);

  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen bg-bg-main text-white font-sans selection:bg-brand-accent selection:text-white">
        <Navbar DATA={DATA} />
        
        <main>
          <Suspense fallback={<LoadingFallback />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/results" element={<ResultsPage />} />
              <Route path="/privacy-policy" element={<PrivacyPolicy />} />
              <Route path="/terms" element={<TermsOfService />} />
              <Route path="/cookies" element={<CookiePolicy />} />
              <Route path="/services/google-ads" element={<GoogleAdsService />} />
              <Route path="/services/conversion-tracking" element={<ConversionTracking />} />
              <Route path="/services/ga4" element={<GA4Service />} />
              <Route path="/services/gtm" element={<GTMService />} />
              <Route path="/services/looker-studio" element={<LookerStudioService />} />
              <Route path="/services/google-ads-audit" element={<GoogleAdsAudit />} />
              <Route path="/services/facebook-ads" element={<FacebookAdsService />} />
              <Route path="/services/facebook-pixel" element={<FacebookPixelService />} />
              <Route path="/services/server-side-tracking" element={<ServerSideTracking />} />
              <Route path="/services/cro" element={<CROService />} />
              <Route path="/blog" element={<BlogListingPage />} />
              <Route path="/blog/:slug" element={<BlogPostPage />} />
              <Route path="/free-audit" element={<FreeAuditPage DATA={DATA} setShowThankYou={setShowThankYou} />} />
            </Routes>
          </Suspense>
        </main>

        <Suspense fallback={<LoadingFallback />}>
          <Footer DATA={DATA} />
        </Suspense>

        <ThankYouModal 
          isOpen={showThankYou} 
          onClose={() => setShowThankYou(false)} 
        />

        <FloatingWhatsApp />
      </div>
    </Router>
  );
}
