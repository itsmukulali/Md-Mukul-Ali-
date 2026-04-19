import React from "react";
import { motion } from "motion/react";
import { 
  Layers, 
  CheckCircle2, 
  TrendingUp, 
  Globe, 
  Zap,
  AlertCircle,
  Play,
  Calendar,
  Bug,
  Database,
  SearchCode,
  Activity,
  ShieldCheck
} from "lucide-react";
import { Link } from "react-router-dom";

const GTMService = () => {
  const trustIndicators = [
    { label: "Guaranteed Results", icon: <CheckCircle2 className="text-purple-400" size={20} /> },
    { label: "5+ Years Experience", icon: <TrendingUp className="text-purple-400" size={20} /> },
    { label: "Global Clients", icon: <Globe className="text-purple-400" size={20} /> },
  ];

  const services = [
    { title: "GTM setup", icon: <Layers size={24} /> },
    { title: "Tag implementation", icon: <Zap size={24} /> },
    { title: "Event tracking", icon: <Activity size={24} /> },
    { title: "Debugging", icon: <Bug size={24} /> },
    { title: "Data layer setup", icon: <Database size={24} /> },
  ];

  const successHighlights = [
    {
      title: "Clean tag structure",
      description: "Organized GTM container for maximum clarity and ease of use across your entire organization.",
      icon: <CheckCircle2 size={32} className="text-purple-400" />
    },
    {
      title: "Accurate firing",
      description: "Ensure your tags fire exactly when they should, giving you reliable data for every user action.",
      icon: <TrendingUp size={32} className="text-purple-400" />
    },
    {
      title: "Scalable tracking system",
      description: "A robust tracking infrastructure that grows with your business and platform changes.",
      icon: <Zap size={32} className="text-purple-400" />
    }
  ];

  const problems = [
    {
      problem: "Broken tracking",
      solution: "I perform deep audits to identify and resolve tracking discrepancies."
    },
    {
      problem: "Tag errors",
      solution: "I debug and fix tag firing issues for 100% accuracy."
    },
    {
      problem: "Missing events",
      solution: "I implement custom event tracking for all key user actions."
    },
    {
      problem: "Complex setup",
      solution: "I simplify your tracking infrastructure for better performance."
    }
  ];

  return (
    <div className="bg-[#050505] text-white min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative py-24 md:py-32 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-[120px]" />
          <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-pink-600/10 rounded-full blur-[120px]" />
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="max-w-4xl">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-sm font-bold uppercase tracking-widest mb-8"
              >
                <Layers size={16} />
                GTM Specialist
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-5xl md:text-7xl font-black tracking-tighter leading-[1.1] mb-8"
              >
                Simplify Your Tracking <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">
                  Without Code Hassle
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-xl md:text-2xl text-gray-400 mb-12 max-w-2xl leading-relaxed"
              >
                I implement and manage GTM to track user behavior and marketing performance accurately.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="flex flex-wrap gap-8 mb-12"
              >
                {trustIndicators.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center border border-white/10">
                      {item.icon}
                    </div>
                    <span className="font-bold text-gray-300">{item.label}</span>
                  </div>
                ))}
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="flex flex-col sm:flex-row gap-4"
              >
                <Link
                  to="/free-audit"
                  className="px-10 py-5 bg-purple-600 rounded-full text-white font-black uppercase tracking-widest hover:bg-purple-500 transition-all hover:scale-105 hover:shadow-[0_0_30px_rgba(168,85,247,0.4)] text-center"
                >
                  Book a Free Audit
                </Link>
                <a
                  href="https://calendly.com/itsmukulali"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-10 py-5 bg-white/5 border border-white/10 rounded-full text-white font-black uppercase tracking-widest hover:bg-white/10 transition-all text-center"
                >
                  Book a Call
                </a>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="relative hidden lg:block"
            >
              <div className="relative z-10 aspect-[4/5] rounded-[40px] overflow-hidden border border-white/10 group bg-white/5">
                <img 
                  src="https://i.postimg.cc/wBQWJKqZ/Md-Mukul-netro.png" 
                  alt="Professional portrait of Mukul Ali, GTM Expert" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                  loading="eager"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                
                <div className="absolute bottom-8 left-8 right-8 p-6 bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-purple-500 flex items-center justify-center">
                        <CheckCircle2 size={20} className="text-white" />
                      </div>
                      <div>
                        <div className="text-sm font-black uppercase tracking-widest">Mukul Ali</div>
                        <div className="text-[10px] text-gray-400 uppercase tracking-widest">GTM Specialist</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Decorative Glows */}
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-purple-500/20 rounded-full blur-3xl animate-pulse" />
              <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-pink-600/20 rounded-full blur-3xl animate-pulse delay-700" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-[#080808]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black tracking-tighter mb-6">My GTM Services</h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg">
              I help businesses unlock the full potential of Google Tag Manager.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ y: -10 }}
                className="group p-8 rounded-3xl bg-white/[0.03] border border-white/10 hover:border-purple-500/30 transition-all"
              >
                <div className="w-14 h-14 rounded-2xl bg-purple-500/10 flex items-center justify-center text-purple-400 mb-6 group-hover:scale-110 transition-transform">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold">{service.title}</h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How I Drive Success */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-black tracking-tighter mb-16 text-center">How I Drive Success</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {successHighlights.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="p-10 rounded-[40px] bg-gradient-to-b from-white/[0.05] to-transparent border border-white/10 relative overflow-hidden group"
              >
                <div className="absolute -top-24 -right-24 w-48 h-48 bg-purple-500/10 rounded-full blur-[60px] group-hover:bg-purple-500/20 transition-colors" />
                <div className="relative z-10">
                  <div className="mb-8">{item.icon}</div>
                  <h3 className="text-2xl font-bold mb-4">{item.title}</h3>
                  <p className="text-gray-400 leading-relaxed">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Problems I Solve */}
      <section className="py-24 bg-[#080808]">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-black tracking-tighter mb-16 text-center">Problems I Solve</h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {problems.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="p-8 rounded-3xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.04] transition-colors"
              >
                <div className="flex items-start gap-4">
                  <div className="mt-1 text-red-400/80">
                    <AlertCircle size={20} />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold mb-2 text-gray-200">{item.problem}</h3>
                    <p className="text-purple-400/90 font-medium">{item.solution}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-purple-500/5 pointer-events-none" />
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-6xl font-black tracking-tighter mb-6">
              Simplify Your Tracking Today
            </h2>
            <p className="text-xl text-gray-400 mb-10">
              Stop guessing and start scaling with GTM insights you can trust.
            </p>
            <Link
              to="/free-audit"
              className="inline-flex items-center gap-3 px-12 py-6 bg-purple-600 rounded-full text-white font-black uppercase tracking-widest hover:bg-purple-500 transition-all hover:scale-105 hover:shadow-[0_0_40px_rgba(168,85,247,0.5)]"
            >
              <Calendar size={20} />
              Book a Free Audit
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default GTMService;
