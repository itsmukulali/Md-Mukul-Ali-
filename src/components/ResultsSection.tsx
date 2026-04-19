import React, { useState } from "react";
import { motion } from "motion/react";
import { TrendingUp, Target, ArrowUpRight, CheckCircle2, ExternalLink, Image as ImageIcon, AlertCircle } from "lucide-react";
import { Link } from "react-router-dom";

export const ResultsSection = () => {
  const [imageError, setImageError] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  const screenshotPath = "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=2070";

  const metrics = [
    { label: "Clicks", value: "342K+", color: "text-[#4FD1FF]", glow: "shadow-[0_0_20px_rgba(79,209,255,0.15)]" },
    { label: "Conversion Value", value: "663K+", color: "text-[#4FD1FF]", glow: "shadow-[0_0_20px_rgba(79,209,255,0.15)]" },
    { label: "ROAS", value: "754%", color: "text-[#4FD1FF]", glow: "shadow-[0_0_20px_rgba(79,209,255,0.15)]" },
    { label: "Ad Spend", value: "RM88K", color: "text-[#4FD1FF]", glow: "shadow-[0_0_20px_rgba(79,209,255,0.15)]" },
  ];

  return (
    <section id="results" className="py-32 relative bg-gradient-to-b from-[#0B122F] to-[#08080a] overflow-hidden">
      {/* Top Glow Transition - Indicates a new distinct section */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-64 bg-gradient-to-b from-brand-primary/15 to-transparent pointer-events-none z-10" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-32 bg-brand-primary/20 rounded-full blur-[120px] -z-10" />

      {/* Background Accents */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="absolute top-1/2 -left-64 w-[600px] h-[600px] bg-brand-primary/10 rounded-full blur-[180px] -z-10" />
      <div className="absolute bottom-1/4 -right-64 w-[600px] h-[600px] bg-brand-accent/10 rounded-full blur-[180px] -z-10" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col items-center text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-3 px-5 py-2.5 bg-white/5 border border-white/10 rounded-full w-fit mb-8 shadow-[0_0_20px_rgba(59,130,246,0.2)]"
          >
            <Target size={14} className="text-brand-primary" />
            <span className="text-[11px] font-black uppercase tracking-[0.2em] text-brand-primary">Case Study</span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-display font-black tracking-tighter leading-none mb-8"
          >
            Real Results <br />
            <span className="gradient-text">I’ve Generated</span>
          </motion.h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Side: Content */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-10"
          >
            <div className="space-y-6">
              <h3 className="text-4xl md:text-6xl font-display font-black tracking-tighter leading-[1.1] text-white">
                How I Generated <span className="text-brand-accent">754% ROAS</span> with Google Ads
              </h3>
              <p className="text-[18px] text-[#EAF1FF] leading-relaxed font-semibold">
                Fixed broken tracking and optimized campaign structure to achieve consistent high ROAS and scalable growth.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6 md:gap-8">
              {metrics.map((metric, index) => (
                <motion.div 
                  key={metric.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 + 0.3 }}
                  className={`p-6 rounded-2xl bg-white/[0.03] border border-white/10 ${metric.glow} backdrop-blur-sm`}
                >
                  <div className="text-[11px] font-black uppercase tracking-[0.2em] text-white/50 mb-2">{metric.label}</div>
                  <div className={`text-3xl md:text-4xl font-display font-black tracking-tighter ${metric.color}`}>
                    {metric.value}
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="flex items-center gap-2 px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 rounded-lg w-fit">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[12px] font-bold text-emerald-400 uppercase tracking-wider">Results from a real client campaign (eCommerce)</span>
            </div>

            <div className="pt-6">
              <div className="flex flex-col gap-4">
                {[
                  "Advanced Conversion Tracking",
                  "Campaign Structure Optimization",
                  "Data-Driven Scaling Strategy"
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 text-white/80 font-bold">
                    <CheckCircle2 size={18} className="text-brand-accent" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Side: Real Screenshot */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative group"
          >
            {/* Decorative Glow Behind Image */}
            <div className="absolute -inset-10 bg-brand-primary/20 rounded-[48px] blur-[100px] opacity-50 group-hover:opacity-100 transition-opacity duration-700" />
            
            <div className="relative z-10 rounded-2xl overflow-hidden border border-white/10 bg-white/5 shadow-2xl">
              <div className="aspect-[16/9] overflow-hidden relative bg-[#0a0a0f] flex items-center justify-center">
                {!imageError ? (
                  <>
                    <img 
                      src={screenshotPath} 
                      alt="Real Google Ads Dashboard Proof" 
                      className={`w-full h-full object-contain group-hover:scale-105 transition-all duration-700 ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
                      onLoad={() => setImageLoaded(true)}
                      onError={() => setImageError(true)}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      decoding="async"
                    />
                    {!imageLoaded && (
                      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-white/20">
                        <ImageIcon size={48} className="animate-pulse" />
                        <span className="text-[10px] font-black uppercase tracking-widest">Loading Proof...</span>
                      </div>
                    )}
                  </>
                ) : (
                  <div className="flex flex-col items-center gap-4 text-red-400/60 p-8 text-center">
                    <AlertCircle size={48} />
                    <div>
                      <p className="text-sm font-bold mb-1">Image failed to load</p>
                      <p className="text-[10px] uppercase tracking-widest opacity-60">Please try opening in a new tab</p>
                    </div>
                    <a 
                      href={screenshotPath}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-[10px] font-bold uppercase hover:bg-white/10 transition-colors"
                    >
                      Open Direct Link
                    </a>
                  </div>
                )}
                
                {/* Highlight Circle on ROAS (Visual indicator) */}
                {imageLoaded && !imageError && (
                  <div className="absolute top-[35%] left-[50.5%] w-[21.5%] h-[22%] border-4 border-brand-accent rounded-xl shadow-[0_0_30_rgba(242,125,38,0.5)] animate-pulse pointer-events-none" />
                )}
                
                {/* Glassy Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-40 pointer-events-none" />
              </div>
              
              {/* Floating Badge */}
              <div className="absolute bottom-6 right-6 px-5 py-3 bg-black/80 backdrop-blur-xl border-2 border-white/20 rounded-2xl flex items-center gap-3 shadow-[0_0_30px_rgba(16,185,129,0.2)]">
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
                <span className="text-[11px] font-black uppercase tracking-widest text-white">Verified Performance</span>
              </div>
            </div>

            {/* View Proof Button */}
            <div className="mt-8 flex justify-center">
              <a 
                href={screenshotPath} 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-3 px-8 py-4 bg-white/5 border border-white/10 rounded-2xl text-[12px] font-black uppercase tracking-widest text-white hover:bg-white/10 hover:border-brand-primary/50 transition-all group shadow-xl"
              >
                <ExternalLink size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform text-brand-primary" />
                View Proof (Google Ads Dashboard)
              </a>
            </div>

            {/* Caption */}
            <div className="mt-6 text-center">
              <p className="text-[13px] font-black uppercase tracking-[0.2em] text-[#AFC6FF] opacity-90">
                Real Google Ads Dashboard Data
              </p>
            </div>
          </motion.div>
        </div>

        {/* CTA Section */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-32 p-12 md:p-20 rounded-[48px] bg-gradient-to-br from-brand-primary/10 to-brand-accent/10 border border-white/10 text-center relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-from)_0%,_transparent_70%)] from-white/5 pointer-events-none" />
          
          <div className="relative z-10 space-y-8">
            <h3 className="text-4xl md:text-6xl font-display font-black tracking-tighter leading-tight">
              Want Results Like This <br />
              <span className="text-brand-accent text-transparent bg-clip-text bg-gradient-to-r from-brand-accent to-orange-400">for Your Business?</span>
            </h3>
            <p className="text-[18px] text-[#EAF1FF] max-w-2xl mx-auto font-semibold leading-relaxed">
              Stop guessing and start growing. Let's build a tracking and advertising system that actually delivers ROI.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/free-audit" className="px-10 py-5 bg-brand-primary text-white font-black uppercase tracking-widest rounded-2xl hover:scale-105 transition-transform shadow-[0_0_30px_rgba(59,130,246,0.3)]">
                Book a Free Audit
              </Link>
              <a href="https://wa.me/8801727380542" target="_blank" rel="noopener noreferrer" className="px-10 py-5 bg-white/5 border border-white/10 text-white font-black uppercase tracking-widest rounded-2xl hover:bg-white/10 transition-colors">
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
