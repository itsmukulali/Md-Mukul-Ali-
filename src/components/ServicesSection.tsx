import { motion } from "motion/react";
import { Target, DatabaseZap, SearchCode, CheckCircle2, MessageSquare, ArrowRight, BarChart3, Facebook, Database, Server, TrendingUp } from "lucide-react";
import { Link } from "react-router-dom";

const SERVICES = [
  {
    title: "Google Ads Strategy & Management",
    description: "I build and scale Google Ads campaigns that maximize ROAS using clean data, smart structure, and continuous optimization.",
    icon: <Target size={28} />,
    bullets: [
      "Campaign structure & scaling",
      "Conversion-focused optimization",
      "Budget efficiency improvement"
    ],
    glow: "from-blue-500/20 to-cyan-500/20",
    path: "/services/google-ads"
  },
  {
    title: "Conversion Tracking",
    description: "I fix and implement conversion tracking using GA4, Google Tag Manager, and server-side tracking so your ads optimize for real results.",
    icon: <DatabaseZap size={28} />,
    bullets: [
      "GA4 + GTM implementation",
      "Server-side tracking (CAPI)",
      "Accurate conversion attribution"
    ],
    glow: "from-purple-500/20 to-pink-500/20",
    path: "/services/conversion-tracking"
  },
  {
    title: "Google Ads Audit & Optimization",
    description: "I audit and optimize your campaigns to eliminate waste and improve performance.",
    icon: <SearchCode size={28} />,
    bullets: [
      "Identify budget waste",
      "Optimize campaign structure",
      "Improve conversion rates"
    ],
    glow: "from-red-500/20 to-orange-500/20",
    path: "/services/google-ads-audit"
  }
];

export const ServicesSection = () => {
  return (
    <section id="services" className="py-32 relative bg-gradient-to-b from-[#0B0B1E] via-[#120D26] to-[#090912] overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="absolute -top-24 left-1/4 w-96 h-96 bg-brand-primary/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-20">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 0.9, y: 0 }}
            viewport={{ once: true }}
            className="text-[14px] font-black uppercase tracking-[0.1em] text-white mb-4 drop-shadow-[0_0_8px_rgba(255,255,255,0.3)]"
          >
            My Services
          </motion.span>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-display font-black tracking-tighter leading-[1.1] mb-6 max-w-3xl"
          >
            What I Do to <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-purple-400">Fix & Scale</span> Your Ads
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-[17px] md:text-[18px] text-[#EAF1FF] max-w-2xl leading-[1.6] font-semibold mb-4"
          >
            I help businesses grow with accurate tracking, data-driven Google Ads, and conversion-focused optimization.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 0.9, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="text-[13px] md:text-[14px] font-medium tracking-tight text-[#AFC6FF]"
          >
            Trusted by businesses to fix tracking and scale profitable campaigns.
          </motion.div>
        </div>

        {/* Service Cards Grid */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 mb-12">
          {SERVICES.map((service, index) => {
            const CardContent = (
              <div className="relative z-10 h-full flex flex-col">
                {/* Icon */}
                <div className="w-16 h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mb-8 group-hover:scale-110 group-hover:border-brand-primary/30 transition-all duration-500">
                  <div className="text-brand-primary group-hover:text-white transition-colors">
                    {service.icon}
                  </div>
                </div>
                
                <h3 className="text-2xl font-display font-black mb-4 leading-tight">
                  {service.title}
                </h3>
                
                <p className="text-[15px] text-white/90 leading-relaxed mb-8 font-medium">
                  {service.description}
                </p>

                {/* Bullet Points */}
                <ul className="space-y-3 mb-8 flex-grow">
                  {service.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-center gap-3 text-[15px] text-white/90 font-medium">
                      <CheckCircle2 size={16} className="text-brand-primary flex-shrink-0" />
                      {bullet}
                    </li>
                  ))}
                </ul>

                {service.path && (
                  <div className="flex items-center gap-2 text-brand-primary font-black uppercase tracking-widest text-[12px] group/link">
                    View Service Details
                    <ArrowRight size={14} className="group-hover/link:translate-x-1 transition-transform" />
                  </div>
                )}
              </div>
            );

            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 + 0.3 }}
                whileHover={{ y: -12, scale: 1.03 }}
                className="group relative p-8 md:p-10 rounded-[20px] bg-white/[0.03] border border-white/10 backdrop-blur-xl hover:border-white/20 transition-all duration-500 overflow-hidden flex flex-col h-full"
              >
                {/* Card Glow Effect */}
                <div className={`absolute -inset-24 bg-gradient-to-br ${service.glow} opacity-0 group-hover:opacity-100 blur-[60px] transition-opacity duration-700 pointer-events-none`} />
                
                {service.path ? (
                  <Link to={service.path} className="h-full">
                    {CardContent}
                  </Link>
                ) : (
                  CardContent
                )}

                {/* Bottom Decorative Line */}
                <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-brand-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Text */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.9 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center mb-20"
        >
          <p className="text-[15px] font-bold uppercase tracking-[0.1em] text-white italic drop-shadow-[0_0_10px_rgba(255,255,255,0.2)]">
            Most businesses lose money because their tracking is broken — I fix that first.
          </p>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="flex flex-col items-center gap-6"
        >
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/free-audit"
              className="group relative px-8 py-4 bg-brand-primary rounded-full text-[13px] font-black uppercase tracking-widest text-white overflow-hidden transition-all hover:scale-105 hover:shadow-[0_0_30px_rgba(59,130,246,0.4)]"
            >
              <span className="relative z-10 flex items-center gap-2">
                Get Your Free Tracking Audit
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
            </Link>

            <a
              href="https://wa.me/8801727380542"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-8 py-4 bg-white/5 border border-white/10 rounded-full text-[13px] font-black uppercase tracking-widest text-white hover:bg-white/10 transition-all"
            >
              <MessageSquare size={16} className="text-brand-primary" />
              Chat on WhatsApp
            </a>
          </div>
          
          <p className="text-[14px] font-bold uppercase tracking-[0.1em] text-white/80">
            No sales pitch. Just actionable insights.
          </p>
        </motion.div>
      </div>
    </section>
  );
};
