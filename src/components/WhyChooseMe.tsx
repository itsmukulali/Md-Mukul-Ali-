import { motion } from "motion/react";
import { CheckCircle2, Zap, Award, ShieldCheck, Headphones, TrendingUp, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const FEATURES = [
  {
    title: "Fast Execution",
    description: "Quick implementation so you see results faster.",
    icon: <Zap size={20} />,
    glow: "from-blue-500/20 to-cyan-500/20"
  },
  {
    title: "Expert-Level Work",
    description: "Professional tracking and ads setup based on real experience.",
    icon: <Award size={20} />,
    glow: "from-purple-500/20 to-pink-500/20"
  },
  {
    title: "Clean Data",
    description: "Accurate tracking ensures better ad performance.",
    icon: <ShieldCheck size={20} />,
    glow: "from-emerald-500/20 to-teal-500/20"
  },
  {
    title: "Reliable Support",
    description: "Fast communication and ongoing support.",
    icon: <Headphones size={20} />,
    glow: "from-amber-500/20 to-orange-500/20"
  },
  {
    title: "Results-Focused",
    description: "Everything is optimized for ROI and growth.",
    icon: <TrendingUp size={20} />,
    glow: "from-rose-500/20 to-red-500/20"
  }
];

export const WhyChooseMe = () => {
  return (
    <section className="py-32 relative bg-gradient-to-b from-[#0A0D1A] to-[#06080F] border-t border-white/5 overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand-primary/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          
          {/* Left Side: Content Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="p-8 md:p-12 rounded-[24px] bg-white/[0.03] border border-white/10 backdrop-blur-xl relative overflow-hidden"
          >
            {/* Subtle Glow */}
            <div className="absolute -top-24 -left-24 w-64 h-64 bg-brand-primary/10 rounded-full blur-[80px] pointer-events-none" />
            
            <div className="relative z-10">
              <motion.span
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 0.9, y: 0 }}
                viewport={{ once: true }}
                className="text-[14px] font-black uppercase tracking-[0.1em] text-white mb-4 block drop-shadow-[0_0_8px_rgba(255,255,255,0.3)]"
              >
                WHY CHOOSE ME
              </motion.span>
              
              <h2 className="text-4xl md:text-5xl font-display font-black tracking-tighter leading-[1.1] mb-6">
                Why Work <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-purple-400">With Me</span>
              </h2>
              
              <p className="text-[17px] text-[#EAF1FF] leading-[1.6] font-semibold mb-8">
                After setting up services, I focus on fixing tracking issues and scaling ads using accurate data. I work with GA4, GTM, and server-side tracking to ensure your campaigns deliver real results.
              </p>

              <ul className="space-y-4 mb-10">
                {[
                  "ROAS-focused Google Ads optimization",
                  "GA4, GTM & Conversion API setup",
                  "Data-driven decisions for scaling"
                ].map((item, idx) => (
                  <motion.li
                    key={idx}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 * idx }}
                    className="flex items-center gap-3 text-[16px] text-white/90 font-medium"
                  >
                    <CheckCircle2 size={20} className="text-brand-primary flex-shrink-0" />
                    {item}
                  </motion.li>
                ))}
              </ul>

              <Link
                to="/free-audit"
                className="group relative inline-flex items-center gap-2 px-8 py-4 bg-brand-primary rounded-full text-[13px] font-black uppercase tracking-widest text-white overflow-hidden transition-all hover:scale-105 hover:shadow-[0_0_30px_rgba(59,130,246,0.4)]"
              >
                <span className="relative z-10 flex items-center gap-2">
                  Hire Me Today
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
              </Link>
            </div>
          </motion.div>

          {/* Right Side: Feature Cards */}
          <div className="space-y-4">
            {FEATURES.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ x: 10 }}
                className="group relative p-6 rounded-[20px] bg-white/[0.02] border border-white/5 hover:bg-white/[0.04] hover:border-white/10 transition-all duration-300"
              >
                <div className="flex items-start gap-5 relative z-10">
                  <div className={`w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-brand-primary group-hover:scale-110 group-hover:bg-brand-primary/10 transition-all duration-300`}>
                    {feature.icon}
                  </div>
                  <div>
                    <h3 className="text-lg font-display font-bold mb-1 group-hover:text-brand-primary transition-colors">
                      {feature.title}
                    </h3>
                    <p className="text-[15px] text-white/70 font-medium leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
                
                {/* Subtle Glow on Hover */}
                <div className={`absolute inset-0 bg-gradient-to-r ${feature.glow} opacity-0 group-hover:opacity-100 blur-[40px] transition-opacity duration-500 pointer-events-none`} />
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};
