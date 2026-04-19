import { motion } from "motion/react";
import { AlertCircle, XCircle, TrendingDown, DatabaseZap, ShieldAlert } from "lucide-react";

export const ProblemSection = () => {
  const mockupUrl = "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=2070";
  const isLoading = false;

  const problems = [
    {
      icon: <TrendingDown className="text-brand-primary" size={24} />,
      text: <span>Your ads are running but <span className="font-bold text-white">NOT generating leads</span></span>,
    },
    {
      icon: <DatabaseZap className="text-brand-primary" size={24} />,
      text: <span>Tracking is <span className="font-bold text-white">BROKEN or inaccurate</span> (GA4, Pixel, CAPI)</span>,
    },
    {
      icon: <XCircle className="text-brand-primary" size={24} />,
      text: <span>You don’t know which ads are <span className="font-bold text-white">actually working</span></span>,
    },
    {
      icon: <AlertCircle className="text-brand-primary" size={24} />,
      text: <span>You're <span className="font-bold text-white">wasting budget</span> without clear ROI</span>,
    },
    {
      icon: <ShieldAlert className="text-brand-primary" size={24} />,
      text: <span>Data is <span className="font-bold text-white">missing</span> after iOS updates</span>,
    },
  ];

  return (
    <section className="pt-64 pb-40 bg-gradient-to-b from-[#0d0d12] to-[#08080a] relative overflow-hidden">
      {/* Top Glow Transition */}
      <div className="absolute top-0 left-0 w-full h-64 bg-gradient-to-b from-brand-primary/10 to-transparent pointer-events-none z-10" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-32 bg-brand-primary/20 rounded-full blur-[100px] -z-10" />

      {/* Subtle background glow */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-96 h-96 bg-brand-primary/5 rounded-full blur-[120px] -z-10" />
      
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Side: Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col gap-8"
          >
            <h2 className="text-4xl md:text-6xl font-display font-black tracking-tighter leading-tight">
              You're <span className="text-red-500">Losing Money</span> <br />
              Without Realizing It
            </h2>

            <div className="flex flex-col gap-8">
              {problems.map((problem, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-start gap-5 group"
                >
                  <div className="mt-1 p-2.5 rounded-xl bg-brand-primary/10 border border-brand-primary/20 group-hover:bg-brand-primary/20 transition-colors">
                    {problem.icon}
                  </div>
                  <p className="text-lg text-white/90 font-medium leading-tight pt-1">
                    {problem.text}
                  </p>
                </motion.div>
              ))}
            </div>

            <div className="mt-10 pt-8 border-t border-white/5">
              <div className="relative p-6 rounded-2xl bg-white/[0.02] border border-white/5 overflow-hidden">
                <div className="absolute top-0 left-0 w-1 h-full bg-brand-accent" />
                <p className="text-xl md:text-2xl text-white/90 font-bold leading-tight">
                  Most businesses struggle with this because their <span className="text-brand-accent">tracking and data setup is wrong.</span>
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Side: Dashboard Mockup */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative hidden lg:block perspective-1000"
          >
            <div className="relative w-full max-w-2xl ml-auto flex items-center justify-center">
              {/* Main Glow Behind Image */}
              <div className="absolute inset-0 bg-gradient-to-tr from-brand-primary/30 via-brand-accent/20 to-brand-secondary/30 rounded-[40px] blur-[80px] opacity-50 animate-pulse" />
              
              {isLoading ? (
                <div className="w-full aspect-[16/9] bg-white/5 rounded-[32px] border border-white/10 flex items-center justify-center animate-pulse backdrop-blur-sm">
                  <div className="flex flex-col items-center gap-4">
                    <div className="w-10 h-10 border-4 border-brand-primary border-t-transparent rounded-full animate-spin" />
                    <span className="text-xs font-black uppercase tracking-widest text-white/40">Generating Dashboard...</span>
                  </div>
                </div>
              ) : mockupUrl ? (
                <motion.div 
                  whileHover={{ rotateY: -5, rotateX: 2, scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="relative group preserve-3d"
                >
                  {/* Subtle 3D Shadow */}
                  <div className="absolute -inset-4 bg-black/40 blur-2xl rounded-[40px] -z-10 translate-y-8" />
                  
                  <img 
                    src={mockupUrl} 
                    alt="Realistic Analytics Dashboard Mockup" 
                    className="w-full rounded-[32px] border border-white/20 shadow-[0_0_50px_rgba(0,0,0,0.5)] brightness-110 contrast-[1.05] relative z-10"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Focal Point Highlight (Spotlight effect) */}
                  <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-brand-primary/30 rounded-full blur-[40px] pointer-events-none z-20 mix-blend-screen animate-pulse" />
                  
                  {/* Glassy Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-brand-primary/10 via-transparent to-brand-secondary/10 rounded-[32px] pointer-events-none z-20 border border-white/10" />
                  
                  {/* Floating Accent Element */}
                  <motion.div
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute -top-6 -right-6 p-4 bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl shadow-2xl z-30 hidden xl:flex items-center gap-3"
                  >
                    <div className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                    <span className="text-[10px] font-black uppercase tracking-widest text-white">Live Data Sync</span>
                  </motion.div>
                </motion.div>
              ) : (
                /* Fallback */
                <div className="w-full aspect-[16/9] bg-white/[0.02] border border-white/10 rounded-[32px] backdrop-blur-2xl flex items-center justify-center shadow-2xl">
                  <span className="text-xs text-white/20">Dashboard Preview</span>
                </div>
              )}

              {/* Decorative Background Glows (Enhanced) */}
              <div className="absolute -top-32 -left-32 w-80 h-80 bg-brand-primary/20 rounded-full blur-[140px] -z-20 animate-pulse" />
              <div className="absolute -bottom-32 -right-32 w-80 h-80 bg-brand-secondary/20 rounded-full blur-[140px] -z-20 animate-pulse delay-1000" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
