import { motion } from "motion/react";
import { ArrowRight, CheckCircle2, Star, MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";

export const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-36 md:pt-48 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-primary/20 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-brand-secondary/20 rounded-full blur-[120px] animate-pulse delay-1000" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col gap-8"
          >
            <header className="flex flex-col gap-4">
              <h1 className="text-3xl md:text-5xl font-display font-black leading-[1.1] tracking-tighter">
                Stop Wasting Ad Budget — <br />
                <span className="gradient-text">Fix Your Tracking</span> <br />
                & Scale Your Ads
              </h1>
              <p className="text-xl text-text-muted max-w-lg leading-relaxed font-medium">
                I fix your tracking (GA4, GTM, CAPI) so your ads stop wasting money and start generating real leads.
              </p>
            </header>

            <div className="flex flex-wrap items-center gap-4">
              <Link to="/free-audit" className="group relative px-8 py-4 bg-white text-bg-main rounded-full font-black text-sm uppercase tracking-widest overflow-hidden transition-all hover:scale-105 focus:outline-none focus:ring-2 focus:ring-brand-accent focus:ring-offset-2 focus:ring-offset-bg-main">
                <span className="relative z-10 flex items-center gap-2">
                  Get Free Audit <ArrowRight size={18} aria-hidden="true" className="group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
              <a href="https://wa.me/8801727380542?text=Hi%20Mukul,%20I'm%20interested%20in%20your%20services!" target="_blank" rel="noopener noreferrer" className="group relative px-8 py-4 bg-brand-accent/10 border border-brand-accent/30 text-brand-accent rounded-full font-black text-sm uppercase tracking-widest overflow-hidden transition-all hover:bg-brand-accent/20 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-brand-accent focus:ring-offset-2 focus:ring-offset-bg-main">
                <span className="relative z-10 flex items-center gap-2">
                  Chat on WhatsApp <MessageCircle size={18} aria-hidden="true" />
                </span>
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-y-3 gap-x-6 pt-6 border-t border-white/10">
              {[
                "Ai Data-driven strategy",
                "Accurate tracking",
                "Real growth"
              ].map((text, i) => (
                <div key={i} className="flex items-center gap-2 group">
                  <div className="w-5 h-5 rounded-full bg-brand-accent/10 flex items-center justify-center group-hover:bg-brand-accent/20 transition-colors">
                    <CheckCircle2 size={12} aria-hidden="true" className="text-brand-accent" />
                  </div>
                  <span className="text-[11px] font-black uppercase tracking-widest text-white/80 group-hover:text-brand-accent transition-colors">
                    {text}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative"
          >
            <div className="relative z-10 aspect-[4/5] rounded-[40px] overflow-hidden border border-white/10 group bg-white/5">
              <img 
                src="https://i.postimg.cc/wBQWJKqZ/Md-Mukul-netro.png" 
                alt="Professional portrait of Mukul Ali, Tracking & Ads Expert" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
                loading="eager" // Hero image should load eagerly
                decoding="async"
                width="800"
                height="1000"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-bg-main/80 via-transparent to-transparent" />
              
              <div className="absolute bottom-8 left-8 right-8 p-6 bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-brand-primary flex items-center justify-center">
                      <CheckCircle2 size={20} aria-hidden="true" />
                    </div>
                    <div>
                      <div className="text-sm font-black uppercase tracking-widest">Mukul Ali</div>
                      <div className="text-[10px] text-text-muted uppercase tracking-widest">Tracking & Ads Expert</div>
                    </div>
                  </div>
                  <div className="flex gap-1" aria-label="5 star rating">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={10} className="text-brand-accent fill-brand-accent" aria-hidden="true" />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="absolute -top-10 -right-10 w-40 h-40 bg-brand-secondary/30 rounded-full blur-3xl animate-pulse" aria-hidden="true" />
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-brand-primary/30 rounded-full blur-3xl animate-pulse delay-700" aria-hidden="true" />
          </motion.div>
        </div>
      </div>

      {/* Bottom Glow Transition */}
      <div className="absolute bottom-0 left-0 w-full h-64 bg-gradient-to-t from-brand-primary/20 to-transparent pointer-events-none z-20" />
    </section>
  );
};
