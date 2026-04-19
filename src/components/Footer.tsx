import { Facebook, Instagram, Linkedin, ArrowUpRight, MessageCircle, Mail, MapPin, Star } from "lucide-react";
import { Link } from "react-router-dom";

interface FooterProps {
  DATA: any;
}

export const Footer = ({ DATA }: FooterProps) => {
  return (
    <footer className="pt-24 pb-10 border-t border-white/5 relative overflow-hidden bg-bg-main">
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-brand-accent to-transparent opacity-50" />
      
      <div className="max-w-7xl mx-auto px-6">
        {/* Professional Conversion CTA */}
        <div className="relative mb-24 group">
          {/* Subtle Background Glow */}
          <div className="absolute -inset-1 bg-gradient-to-r from-brand-primary/20 via-brand-accent/20 to-brand-secondary/20 rounded-[40px] blur-xl opacity-50 transition-opacity duration-700" />
          
          <div className="relative overflow-hidden rounded-[32px] bg-[#0A0A1A] border border-white/10 backdrop-blur-2xl p-10 md:p-16 lg:p-20">
            {/* Refined Decorative Elements */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-brand-primary/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-secondary/5 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2" />
            
            <div className="relative z-10 grid lg:grid-cols-2 gap-16 items-center">
              <div className="text-center lg:text-left">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-primary/10 border border-brand-primary/20 mb-8">
                  <span className="w-2 h-2 rounded-full bg-brand-primary animate-pulse" />
                  <span className="text-[11px] font-black uppercase tracking-[0.2em] text-brand-primary">Strategic Growth</span>
                </div>
                
                <h3 className="text-5xl md:text-7xl font-display font-black text-white mb-8 leading-[1.1] tracking-tighter">
                  Ready to <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-brand-accent">Scale</span> Your <br className="hidden md:block" /> Digital Performance?
                </h3>
                
                <p className="text-lg md:text-xl text-text-muted font-medium leading-relaxed max-w-xl mx-auto lg:mx-0">
                  Stop guessing and start growing. Get a <span className="text-white">comprehensive tracking audit</span> and a data-backed roadmap to maximize your ROAS.
                </p>
              </div>
              
              <div className="flex flex-col items-center lg:items-end gap-10">
                <Link 
                  to="/free-audit" 
                  className="group/btn relative w-full sm:w-auto px-12 py-6 bg-white text-bg-main rounded-2xl font-black text-sm uppercase tracking-[0.2em] hover:bg-brand-primary hover:text-white transition-all duration-500 shadow-[0_20px_40px_rgba(0,0,0,0.4)] flex items-center justify-center gap-4 overflow-hidden"
                >
                  <span className="relative z-10">Claim Your Free Audit</span>
                  <ArrowUpRight size={20} className="relative z-10 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform duration-300" />
                  <div className="absolute inset-0 bg-gradient-to-r from-brand-primary to-brand-accent opacity-0 group-hover/btn:opacity-100 transition-opacity duration-500" />
                </Link>
                
                <div className="flex flex-col items-center lg:items-end gap-4">
                  <div className="flex items-center gap-4">
                    <div className="flex -space-x-3">
                      {[1, 2, 3, 4].map((i) => (
                        <div key={i} className="w-12 h-12 rounded-full border-2 border-[#0A0A1A] bg-white/5 overflow-hidden">
                          <img 
                            src={`https://i.pravatar.cc/100?img=${i + 20}`}
                            alt="Client"
                            className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
                          />
                        </div>
                      ))}
                      <div className="w-12 h-12 rounded-full bg-brand-primary border-2 border-[#0A0A1A] flex items-center justify-center text-[11px] font-black text-white shadow-xl">
                        +200
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex flex-col items-center lg:items-end">
                    <p className="text-[11px] font-black text-white uppercase tracking-[0.3em] mb-1">Trusted by Global Brands</p>
                    <div className="flex items-center gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={12} className="text-yellow-400 fill-yellow-400" />
                      ))}
                      <span className="ml-2 text-[11px] font-bold text-white/40 uppercase tracking-widest">5.0 Average Rating</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="flex flex-col gap-6">
            <Link to="/" className="text-4xl font-display font-black tracking-tighter flex flex-col leading-none">
              <span className="text-white">Mukul</span>
              <span className="text-xs text-brand-accent tracking-[0.2em] uppercase">Revenue Growth Manager</span>
            </Link>
            <p className="text-text-muted leading-relaxed font-medium text-sm">
              Empowering brands with data-driven advertising strategies and conversion optimization solutions.
            </p>
            <div className="flex items-center gap-4">
              {[
                { icon: <Linkedin size={18} />, link: DATA.social.linkedin, label: "LinkedIn" },
                { icon: <Facebook size={18} />, link: DATA.social.facebook, label: "Facebook" },
                { icon: <MessageCircle size={18} />, link: `https://wa.me/8801727380542?text=Hi%20Mukul,%20I'm%20interested%20in%20your%20services!`, label: "WhatsApp" }
              ].map((social, i) => (
                <a 
                  key={i}
                  href={social.link} 
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-white hover:text-bg-main transition-all"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <h4 className="text-xs font-black uppercase tracking-[0.2em] text-white">Quick Links</h4>
            <div className="flex flex-col gap-3 text-text-muted font-bold text-sm">
              <Link to="/" className="hover:text-brand-accent transition-colors flex items-center gap-2 group w-fit">
                Home <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
              </Link>
              <Link to="/about" className="hover:text-brand-accent transition-colors flex items-center gap-2 group w-fit">
                About <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
              </Link>
              <Link to="/results" className="hover:text-brand-accent transition-colors flex items-center gap-2 group w-fit">
                Results <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
              </Link>
              <Link to="/privacy-policy" className="hover:text-brand-accent transition-colors flex items-center gap-2 group w-fit">
                Privacy Policy <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
              </Link>
              <Link to="/terms" className="hover:text-brand-accent transition-colors flex items-center gap-2 group w-fit">
                Terms of Service <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
              </Link>
              <Link to="/cookies" className="hover:text-brand-accent transition-colors flex items-center gap-2 group w-fit">
                Cookie Policy <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
              </Link>
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <h4 className="text-xs font-black uppercase tracking-[0.2em] text-white">Services</h4>
            <div className="flex flex-col gap-3 text-text-muted font-bold text-sm">
              <Link to="/services/google-ads" className="hover:text-brand-accent transition-colors">Google Ads</Link>
              <Link to="/services/conversion-tracking" className="hover:text-brand-accent transition-colors">Conversion Tracking</Link>
              <Link to="/services/ga4" className="hover:text-brand-accent transition-colors">GA4 Setup</Link>
              <Link to="/services/gtm" className="hover:text-brand-accent transition-colors">Google Tag Manager</Link>
              <Link to="/services/looker-studio" className="hover:text-brand-accent transition-colors">Looker Studio Reporting</Link>
              <Link to="/services/google-ads-audit" className="hover:text-brand-accent transition-colors">Google Ads Audit</Link>
              <Link to="/services/facebook-ads" className="hover:text-brand-accent transition-colors">Facebook Ads Management</Link>
              <Link to="/services/facebook-pixel" className="hover:text-brand-accent transition-colors">Facebook Pixel & CAPI</Link>
              <Link to="/services/server-side-tracking" className="hover:text-brand-accent transition-colors">Server-Side Tracking</Link>
              <Link to="/services/cro" className="hover:text-brand-accent transition-colors">Conversion Rate Optimization</Link>
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <h4 className="text-xs font-black uppercase tracking-[0.2em] text-white">Contact Me</h4>
            <div className="flex flex-col gap-5">
              <a href="mailto:mukulalidm@gmail.com" className="flex items-center gap-4 group w-fit">
                <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-brand-accent group-hover:bg-brand-accent group-hover:text-bg-main transition-all shadow-[0_0_15px_rgba(255,255,255,0.05)] group-hover:shadow-brand-accent/20">
                  <Mail size={18} />
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] font-black uppercase tracking-widest text-text-muted/50 leading-none mb-1">Email</span>
                  <span className="text-sm font-bold text-white transition-colors group-hover:text-brand-accent">mukulalidm@gmail.com</span>
                </div>
              </a>
              
              <a href="https://wa.me/8801727380542" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 group w-fit">
                <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-brand-accent group-hover:bg-brand-accent group-hover:text-bg-main transition-all shadow-[0_0_15px_rgba(255,255,255,0.05)] group-hover:shadow-brand-accent/20">
                  <MessageCircle size={18} />
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] font-black uppercase tracking-widest text-text-muted/50 leading-none mb-1">WhatsApp</span>
                  <span className="text-sm font-bold text-white transition-colors group-hover:text-brand-accent">+8801727380542</span>
                </div>
              </a>

              <div className="flex items-center gap-4 group w-fit">
                <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-brand-accent shadow-[0_0_15px_rgba(255,255,255,0.05)]">
                  <MapPin size={18} />
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] font-black uppercase tracking-widest text-text-muted/50 leading-none mb-1">Location</span>
                  <span className="text-sm font-bold text-white">Rajshahi, Bangladesh</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[10px] font-black uppercase tracking-widest text-text-muted">
            © 2026 Mukul Revenue Growth Manager. All Rights Reserved.
          </p>
          <div className="flex items-center gap-6 text-[10px] font-black uppercase tracking-widest text-text-muted">
            <Link to="/privacy-policy" className="hover:text-white transition-colors">Privacy</Link>
            <Link to="/terms" className="hover:text-white transition-colors">Terms</Link>
            <Link to="/cookies" className="hover:text-white transition-colors">Cookies</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
