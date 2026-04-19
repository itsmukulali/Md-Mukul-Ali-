import React from "react";
import { motion } from "motion/react";
import { 
  Server, 
  CheckCircle2, 
  TrendingUp, 
  Globe, 
  Zap,
  AlertCircle,
  Play,
  Calendar,
  ShieldCheck,
  Database,
  Lock,
  Cpu,
  Terminal
} from "lucide-react";
import { Link } from "react-router-dom";

const ServerSideTracking = () => {
  const trustIndicators = [
    { label: "Guaranteed Results", icon: <CheckCircle2 className="text-purple-400" size={20} /> },
    { label: "5+ Years Experience", icon: <TrendingUp className="text-purple-400" size={20} /> },
    { label: "Global Clients", icon: <Globe className="text-purple-400" size={20} /> },
  ];

  const services = [
    { title: "Server GTM setup", icon: <Terminal size={24} /> },
    { title: "CAPI tracking", icon: <Database size={24} /> },
    { title: "Data control", icon: <ShieldCheck size={24} /> },
    { title: "Privacy compliance", icon: <Lock size={24} /> },
    { title: "Advanced tracking", icon: <Cpu size={24} /> },
  ];

  const successHighlights = [
    {
      title: "Reliable data",
      description: "Bypass browser-based tracking restrictions and ad blockers to capture 100% of your conversion data accurately.",
      icon: <Database size={32} className="text-purple-400" />
    },
    {
      title: "Improved tracking",
      description: "Connect your website directly to your marketing platforms via a secure server, ensuring no data is lost in transit.",
      icon: <TrendingUp size={32} className="text-purple-400" />
    },
    {
      title: "Better optimization",
      description: "Feed your ad platforms with high-quality, server-verified data to improve algorithm performance and lower your CPA.",
      icon: <Zap size={32} className="text-purple-400" />
    }
  ];

  const problems = [
    {
      problem: "Data loss",
      solution: "I implement server-side tracking to recover data lost to ad blockers and browser restrictions."
    },
    {
      problem: "Tracking limitations",
      solution: "I move your tracking logic to the server, removing the constraints of client-side scripts."
    },
    {
      problem: "Privacy issues",
      solution: "I set up secure data processing that ensures compliance with GDPR, CCPA, and other privacy regulations."
    }
  ];

  return (
    <div className="bg-[#050505] text-white min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative py-24 md:py-32 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-[120px]" />
          <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-[120px]" />
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="max-w-4xl">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-sm font-bold uppercase tracking-widest mb-8"
              >
                <Server size={16} />
                Server-Side Expert
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-5xl md:text-7xl font-black tracking-tighter leading-[1.1] mb-8"
              >
                Future-Proof Your <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-500">
                  Tracking System
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-xl md:text-2xl text-gray-400 mb-12 max-w-2xl leading-relaxed"
              >
                I implement server-side tracking for better data accuracy and privacy compliance.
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
                  className="px-10 py-5 bg-purple-600 rounded-full text-white font-black uppercase tracking-widest hover:bg-purple-500 transition-all hover:scale-105 hover:shadow-[0_0_30px_rgba(147,51,234,0.4)] text-center"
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
                  alt="Professional portrait of Mukul Ali, Server-Side Tracking Expert" 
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
                        <div className="text-[10px] text-gray-400 uppercase tracking-widest">Server-Side Expert</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Decorative Glows */}
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-purple-500/20 rounded-full blur-3xl animate-pulse" />
              <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-indigo-600/20 rounded-full blur-3xl animate-pulse delay-700" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-[#080808]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black tracking-tighter mb-6">My Server-Side Services</h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg">
              I help businesses build a robust, server-side tracking infrastructure for better data and privacy.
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
              Future-Proof Your Data Today
            </h2>
            <p className="text-xl text-gray-400 mb-10">
              Stop losing data and start scaling with a robust server-side tracking infrastructure.
            </p>
            <Link
              to="/free-audit"
              className="inline-flex items-center gap-3 px-12 py-6 bg-purple-600 rounded-full text-white font-black uppercase tracking-widest hover:bg-purple-500 transition-all hover:scale-105 hover:shadow-[0_0_40px_rgba(147,51,234,0.5)]"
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

export default ServerSideTracking;
