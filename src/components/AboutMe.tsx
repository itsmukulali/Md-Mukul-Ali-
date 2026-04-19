import { motion } from "motion/react";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export const AboutMe = () => {
  return (
    <section id="about" className="py-32 relative bg-gradient-to-b from-[#090912] to-[#0B0B1E] overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="absolute top-1/2 -left-64 w-96 h-96 bg-brand-primary/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-600/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left Side: Professional Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            {/* Image Container with Glow Border */}
            <div className="relative z-10 rounded-[32px] overflow-hidden border border-white/10 bg-white/5 p-3 backdrop-blur-sm shadow-2xl">
               <div className="absolute inset-0 bg-gradient-to-tr from-brand-primary/20 to-purple-500/20 opacity-40" />
               <img 
                 src="https://i.postimg.cc/wBQWJKqZ/Md-Mukul-netro.png" 
                 alt="Md Mukul Ali" 
                 className="w-full h-auto rounded-[24px] relative z-10 grayscale hover:grayscale-0 transition-all duration-700 object-cover aspect-[4/5]"
                 referrerPolicy="no-referrer"
                 loading="lazy"
                 decoding="async"
               />
            </div>
            
            {/* Soft Glow Effect Behind Image */}
            <div className="absolute -inset-6 bg-brand-primary/20 rounded-[48px] blur-[80px] -z-10 opacity-60 animate-pulse" />
            
            {/* Experience Badge */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, type: "spring" }}
              className="absolute -bottom-8 -right-8 bg-[#12121A]/90 backdrop-blur-2xl border border-white/10 p-6 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] z-20"
            >
              <div className="text-4xl font-display font-black text-brand-primary mb-1">5+</div>
              <div className="text-[10px] font-black uppercase tracking-[0.2em] text-white/60 leading-none">Years of<br/>Expertise</div>
            </motion.div>

            {/* Decorative Element */}
            <div className="absolute -top-10 -left-10 w-20 h-20 border-t-2 border-l-2 border-brand-primary/30 rounded-tl-3xl" />
          </motion.div>

          {/* Right Side: Text Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col gap-8"
          >
            <div>
              <motion.span 
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-[14px] font-black uppercase tracking-[0.3em] text-brand-accent mb-6 block drop-shadow-[0_0_10px_rgba(242,125,38,0.3)]"
              >
                About Me
              </motion.span>
              
              <h2 className="text-4xl md:text-6xl font-display font-black tracking-tighter leading-[1.1] mb-6">
                I Fix Tracking & <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-purple-400">Scale Ads</span> with Real Data
              </h2>
              
              <p className="text-[18px] md:text-[20px] text-[#AFC6FF] font-bold leading-tight">
                Helping businesses grow with accurate tracking, better data, and high-performing Google Ads campaigns.
              </p>
            </div>

            <div className="space-y-6 text-[#EAF1FF] text-[16px] md:text-[17px] leading-relaxed font-medium opacity-90">
              <p>
                Hi, I’m <span className="text-white font-bold">Md Mukul Ali</span> — a performance marketer specializing in conversion tracking and Google Ads.
              </p>
              <p>
                I help businesses fix broken tracking and scale campaigns using accurate, reliable data. With hands-on experience in GA4, Google Tag Manager, and server-side tracking, I ensure your ads optimize for real conversions — not misleading data.
              </p>
              <p>
                Instead of guessing, I focus on building a clean tracking foundation first, then scaling ads based on actual performance. This approach helps improve ROAS, reduce wasted ad spend, and drive consistent growth.
              </p>
            </div>

            {/* Highlights List */}
            <div className="grid gap-5 mt-2">
              {[
                "Google Ads optimization focused on ROAS",
                "GA4, GTM & Conversion API implementation",
                "Clean data → better decisions & scaling"
              ].map((highlight, i) => (
                <motion.div 
                  key={i} 
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + (i * 0.1) }}
                  className="flex items-center gap-4 group"
                >
                  <div className="w-8 h-8 rounded-xl bg-brand-primary/10 border border-brand-primary/20 flex items-center justify-center shrink-0 group-hover:bg-brand-primary/20 transition-colors">
                    <CheckCircle2 size={16} className="text-brand-primary" />
                  </div>
                  <span className="text-[15px] md:text-[16px] font-bold text-white/90 group-hover:text-white transition-colors">
                    {highlight}
                  </span>
                </motion.div>
              ))}
            </div>

            {/* CTA Button */}
            <div className="mt-6">
              <Link
                to="/free-audit"
                className="group relative inline-flex items-center gap-3 px-10 py-5 bg-brand-primary rounded-full text-[13px] font-black uppercase tracking-widest text-white overflow-hidden transition-all hover:scale-105 hover:shadow-[0_0_40px_rgba(59,130,246,0.5)]"
              >
                <span className="relative z-10 flex items-center gap-3">
                  Get Your Free Tracking Audit
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
