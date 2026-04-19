import { motion, AnimatePresence } from "motion/react";
import { ChevronDown, Menu, X, Facebook, Instagram, Linkedin } from "lucide-react";
import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

interface NavbarProps {
  DATA: any;
}

export const Navbar = ({ DATA }: NavbarProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close menu when route changes
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  return (
    <>
      <nav className={`fixed top-0 w-full z-50 transition-all duration-500 border-b border-white/10 ${scrolled ? "bg-white/10 backdrop-blur-2xl py-4 shadow-lg" : "bg-white/5 backdrop-blur-sm py-8"}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <Link to="/" className="text-3xl md:text-4xl font-display font-black tracking-tighter flex flex-col leading-none group cursor-pointer shrink-0">
            <span className="text-white">Mukul</span>
            <span className="text-xs text-brand-accent tracking-[0.2em] uppercase">Revenue Growth Manager</span>
          </Link>

          <div className="hidden md:flex items-center justify-center flex-1 px-10">
            <div className="flex items-center gap-10 font-black text-sm uppercase tracking-widest text-text-muted">
              <Link to="/" className={`hover:text-white transition-colors ${location.pathname === "/" ? "text-white" : ""}`}>Home</Link>
              
              <div className="relative group">
                <button className="flex items-center justify-between gap-1 hover:text-white transition-colors py-2">
                  Services <ChevronDown size={14} className="group-hover:rotate-180 transition-transform" />
                </button>
                
                <div className="absolute top-full left-0 pt-4 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                  <div className="w-96 bg-bg-main/95 backdrop-blur-2xl border border-white/10 rounded-2xl overflow-hidden shadow-2xl">
                    <div className="p-3">
                      <div className="px-4 py-2 text-[12px] font-black text-brand-accent uppercase tracking-[0.2em]">Google Solutions</div>
                      {[
                        { name: "Google Ads", path: "/services/google-ads" },
                        { name: "Google Ads Conversion Tracking", path: "/services/conversion-tracking" },
                        { name: "Google Analytics -4", path: "/services/ga4" },
                        { name: "Google Tag Manager", path: "/services/gtm" },
                        { name: "Google Data Studio / Looker Studio", path: "/services/looker-studio" },
                        { name: "Google Ads Audit & Optimization", path: "/services/google-ads-audit" }
                      ].map((service) => (
                        <Link 
                          key={service.name}
                          to={service.path} 
                          className="flex items-center gap-4 px-4 py-3 text-base font-bold normal-case tracking-normal text-white/80 hover:text-white hover:bg-white/10 rounded-xl transition-all"
                        >
                          <div className="w-2 h-2 rounded-full bg-brand-primary shadow-[0_0_10px_rgba(59,130,246,0.5)]" />
                          {service.name}
                        </Link>
                      ))}
                      
                      <div className="mt-4 px-4 py-2 text-[12px] font-black text-brand-secondary uppercase tracking-[0.2em]">Meta & Tracking</div>
                      {[
                        { name: "Facebook Ads Management", path: "/services/facebook-ads" },
                        { name: "Facebook Pixel & Conversion API", path: "/services/facebook-pixel" },
                        { name: "Server Side Tracking", path: "/services/server-side-tracking" },
                        { name: "Conversion Rate Optimization (CRO)", path: "/services/cro" }
                      ].map((service) => (
                        <Link 
                          key={service.name}
                          to={service.path} 
                          className="flex items-center gap-4 px-4 py-3 text-base font-bold normal-case tracking-normal text-white/80 hover:text-white hover:bg-white/10 rounded-xl transition-all"
                        >
                          <div className="w-2 h-2 rounded-full bg-brand-secondary shadow-[0_0_10px_rgba(236,72,153,0.5)]" />
                          {service.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <Link to="/about" className={`hover:text-white transition-colors ${location.pathname === "/about" ? "text-white" : ""}`}>About</Link>
              <Link to="/results" className={`hover:text-white transition-colors ${location.pathname === "/results" ? "text-white" : ""}`}>Results</Link>
              <Link to="/blog" className={`hover:text-white transition-colors ${location.pathname.startsWith("/blog") ? "text-white" : ""}`}>Blog</Link>
              <Link to="/free-audit" className="px-6 py-3 bg-white text-bg-main rounded-full hover:bg-brand-accent hover:scale-105 transition-all">
                Get Free Audit
              </Link>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-4 border-l border-white/10 pl-10 text-text-muted">
            <a href={DATA.social.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="hover:text-white transition-all hover:scale-110">
              <Facebook size={18} />
            </a>
            <a href={DATA.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="hover:text-white transition-all hover:scale-110">
              <Instagram size={18} />
            </a>
            <a href={DATA.social.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="hover:text-white transition-all hover:scale-110">
              <Linkedin size={18} />
            </a>
          </div>

          <button 
            className="md:hidden text-white p-2 hover:bg-white/10 rounded-lg transition-colors" 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            className="fixed inset-0 z-40 bg-bg-main pt-32 px-10 md:hidden"
          >
            <div className="flex flex-col gap-10 text-4xl font-display font-black">
              <Link to="/" onClick={() => setIsMenuOpen(false)}>Home</Link>
              <div className="flex flex-col gap-4">
                <button 
                  className="flex items-center justify-between text-left"
                  onClick={() => setIsServicesOpen(!isServicesOpen)}
                >
                  Services <ChevronDown size={32} className={isServicesOpen ? "rotate-180" : ""} />
                </button>
                <AnimatePresence>
                  {isServicesOpen && (
                    <motion.div 
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="flex flex-col gap-2 pl-4 overflow-hidden"
                    >
                      <div className="mt-4 text-[10px] font-black text-brand-accent/50 uppercase tracking-widest">Google Solutions</div>
                      {[
                        { name: "Google Ads", path: "/services/google-ads" },
                        { name: "Google Ads Conversion Tracking", path: "/services/conversion-tracking" },
                        { name: "Google Analytics -4", path: "/services/ga4" },
                        { name: "Google Tag Manager", path: "/services/gtm" },
                        { name: "Google Data Studio / Looker Studio", path: "/services/looker-studio" },
                        { name: "Google Ads Audit & Optimization", path: "/services/google-ads-audit" }
                      ].map((service) => (
                        <Link 
                          key={service.name}
                          to={service.path} 
                          onClick={() => setIsMenuOpen(false)}
                          className="text-base font-bold text-text-muted hover:text-brand-accent py-1"
                        >
                          {service.name}
                        </Link>
                      ))}
                      
                      <div className="mt-4 text-[10px] font-black text-brand-secondary/50 uppercase tracking-widest">Meta & Tracking</div>
                      {[
                        { name: "Facebook Ads Management", path: "/services/facebook-ads" },
                        { name: "Facebook Pixel & Conversion API", path: "/services/facebook-pixel" },
                        { name: "Server Side Tracking", path: "/services/server-side-tracking" },
                        { name: "Conversion Rate Optimization (CRO)", path: "/services/cro" }
                      ].map((service) => (
                        <Link 
                          key={service.name}
                          to={service.path} 
                          onClick={() => setIsMenuOpen(false)}
                          className="text-base font-bold text-text-muted hover:text-brand-accent py-1"
                        >
                          {service.name}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
              <Link to="/about" onClick={() => setIsMenuOpen(false)}>About</Link>
              <Link to="/results" onClick={() => setIsMenuOpen(false)}>Results</Link>
              <Link to="/blog" onClick={() => setIsMenuOpen(false)}>Blog</Link>
              <Link to="/free-audit" onClick={() => setIsMenuOpen(false)} className="gradient-text">Get Free Audit</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
