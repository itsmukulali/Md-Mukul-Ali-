import React from "react";
import { motion } from "motion/react";
import { 
  Target, 
  TrendingUp, 
  Users, 
  Globe, 
  CheckCircle2, 
  BarChart3, 
  ShoppingCart, 
  UserPlus, 
  MapPin, 
  HeartHandshake, 
  Zap,
  AlertCircle,
  Play,
  ChevronLeft,
  ChevronRight,
  Calendar
} from "lucide-react";
import { Link } from "react-router-dom";

const GoogleAdsService = () => {
  const trustIndicators = [
    { label: "Guaranteed Results", icon: <CheckCircle2 className="text-cyan-400" size={20} /> },
    { label: "300% Avg. ROAS Increase", icon: <TrendingUp className="text-cyan-400" size={20} /> },
    { label: "Google Ads Certified", icon: <CheckCircle2 className="text-cyan-400" size={20} /> },
  ];

  const services = [
    { 
      title: "Campaign Management", 
      description: "Strategic end-to-end management designed to scale your account, maximize ROAS, and drive consistent profitable growth.",
      icon: <Target size={24} /> 
    },
    { 
      title: "E-Commerce & Shopping Ads", 
      description: "Boost sales and maximize ROI with high-performing Shopping and Performance Max campaigns tailored for e-commerce growth.",
      icon: <ShoppingCart size={24} /> 
    },
    { 
      title: "Lead Generation Campaigns", 
      description: "Capture high-quality leads and fill your pipeline with targeted search campaigns that convert clicks into customers.",
      icon: <UserPlus size={24} /> 
    },
    { 
      title: "Local Services Ads", 
      description: "Dominate your local market and get more calls with optimized ads that connect you with nearby customers.",
      icon: <MapPin size={24} /> 
    },
    { 
      title: "Non-Profit Ad Grants", 
      description: "Maximize your $10,000 monthly Google Ad Grant to increase awareness, drive donations, and amplify your mission.",
      icon: <HeartHandshake size={24} /> 
    },
    { 
      title: "Continuous Optimization", 
      description: "Ongoing data-driven adjustments to eliminate waste, improve quality scores, and keep your campaigns performing at their peak.",
      icon: <Zap size={24} /> 
    },
  ];

  const successHighlights = [
    {
      title: "Maximize Profitability",
      description: "Focus on high-value conversions instead of vanity metrics like clicks or impressions.",
      icon: <TrendingUp size={32} className="text-cyan-400" />
    },
    {
      title: "Revenue-Focused Results",
      description: "Generate real leads for service businesses and real sales for e-commerce brands.",
      icon: <BarChart3 size={32} className="text-cyan-400" />
    },
    {
      title: "Data-Driven Excellence",
      description: "Use continuous testing, scaling strategies, and performance data to optimize campaigns.",
      icon: <Zap size={32} className="text-cyan-400" />
    }
  ];

  const problems = [
    {
      problem: "Wasting budget on ads that don’t convert",
      solution: "I audit campaigns and eliminate wasted spend."
    },
    {
      problem: "Low CTR and poor targeting",
      solution: "I improve targeting using keyword and audience research."
    },
    {
      problem: "No tracking or insights",
      solution: "I implement proper conversion tracking systems."
    },
    {
      problem: "Confusing campaign structure",
      solution: "I create clean and scalable campaign structures."
    },
    {
      problem: "Underperforming campaigns",
      solution: "I identify performance issues and fix them."
    },
    {
      problem: "Ads not reaching the right audience",
      solution: "I optimize ad creatives and targeting to reach ideal customers."
    }
  ];

  const clientResults = [
    {
      title: "E-commerce ROAS Scaling",
      description: "Scaled a fashion brand from 2.5x to 6.8x ROAS in 3 months through strategic PMax optimization.",
      image: "/image/yoowifi january to february performance report.jpg"
    },
    {
      title: "Lead Gen Optimization",
      description: "Reduced CPL by 45% for a B2B SaaS company while increasing lead quality and volume.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Strategic Client Meeting",
      description: "Discussing quarterly growth strategies and performance audits with a key partner.",
      image: "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&q=80&w=800"
    }
  ];

  const performanceScreenshots = [
    "https://storage.googleapis.com/m-ais-prod-ais-studio-build-assets/67fd9938-f10f-48e0-9755-667954911998/534191199860/f83731f8-9585-4b9a-861c-0c6114881845/input_file_0.png",
    "https://storage.googleapis.com/m-ais-prod-ais-studio-build-assets/67fd9938-f10f-48e0-9755-667954911998/534191199860/f83731f8-9585-4b9a-861c-0c6114881845/input_file_1.png",
    "https://storage.googleapis.com/m-ais-prod-ais-studio-build-assets/67fd9938-f10f-48e0-9755-667954911998/534191199860/f83731f8-9585-4b9a-861c-0c6114881845/input_file_2.png",
    "https://i.ibb.co.com/Y7Tp4wgQ/image.png"
  ];

  const scrollRef = React.useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollTo = direction === "left" ? scrollLeft - clientWidth : scrollLeft + clientWidth;
      scrollRef.current.scrollTo({ left: scrollTo, behavior: "smooth" });
    }
  };

  return (
    <div className="bg-[#050505] text-white min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative py-24 md:py-32 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[120px]" />
          <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px]" />
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="max-w-4xl">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-sm font-bold uppercase tracking-widest mb-8"
              >
                <Target size={16} />
                Google Ads Specialist
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-5xl md:text-7xl font-black tracking-tighter leading-[1.1] mb-8"
              >
                Stop Wasting Ad Budget<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
                  Get Google Ads That Truly Work
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-xl md:text-2xl text-gray-400 mb-12 max-w-2xl leading-relaxed"
              >
                I build and scale high-performing Google Ads campaigns that focus on real conversions, not just clicks.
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
                <a
                  href="https://wa.me/8801727380542"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-10 py-5 bg-cyan-500 rounded-full text-black font-black uppercase tracking-widest hover:bg-cyan-400 transition-all hover:scale-105 hover:shadow-[0_0_30px_rgba(34,211,238,0.4)] text-center"
                >
                  Contact Me
                </a>
                <Link
                  to="/free-audit"
                  className="px-10 py-5 bg-white/5 border border-white/10 rounded-full text-white font-black uppercase tracking-widest hover:bg-white/10 transition-all text-center"
                >
                  Book a Free Consultation
                </Link>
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
                  alt="Professional portrait of Mukul Ali, Google Ads Expert" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                  loading="eager"
                  decoding="async"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                
                <div className="absolute bottom-8 left-8 right-8 p-6 bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-cyan-500 flex items-center justify-center">
                        <CheckCircle2 size={20} className="text-black" aria-hidden="true" />
                      </div>
                      <div>
                        <div className="text-sm font-black uppercase tracking-widest">Mukul Ali</div>
                        <div className="text-[10px] text-gray-400 uppercase tracking-widest">Google Ads Specialist</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Decorative Glows */}
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-cyan-500/20 rounded-full blur-3xl animate-pulse" aria-hidden="true" />
              <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-blue-600/20 rounded-full blur-3xl animate-pulse delay-700" aria-hidden="true" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-[#080808]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black tracking-tighter mb-6">My Google Ads Services</h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg">
              I’m not just a service provider; I’m your strategic partner for Google Ads. I focus on solving real business problems and delivering measurable results.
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
                className="group p-8 rounded-3xl bg-white/[0.03] border border-white/10 hover:border-cyan-500/30 transition-all"
              >
                <div className="w-14 h-14 rounded-2xl bg-cyan-500/10 flex items-center justify-center text-cyan-400 mb-6 group-hover:scale-110 transition-transform">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{service.description}</p>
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
                <div className="absolute -top-24 -right-24 w-48 h-48 bg-cyan-500/10 rounded-full blur-[60px] group-hover:bg-cyan-500/20 transition-colors" />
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
                    <p className="text-cyan-400/90 font-medium">{item.solution}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Client Results & Meetings */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-black tracking-tighter mb-16 text-center">Client Results & Meetings</h2>

          <div className="grid md:grid-cols-3 gap-8">
            {clientResults.map((result, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group"
              >
                <div className="relative aspect-video rounded-2xl overflow-hidden mb-6 border border-white/10 bg-white/5">
                  <img 
                    src={result.image} 
                    alt={result.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <h3 className="text-xl font-bold mb-2">{result.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{result.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Performance Screenshots Slider */}
      <section className="py-12 bg-[#050505]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="relative group">
            <div 
              ref={scrollRef}
              className="flex overflow-x-auto gap-6 pb-8 no-scrollbar snap-x snap-mandatory"
            >
              {performanceScreenshots.map((src, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="min-w-[85%] md:min-w-[70%] lg:min-w-[50%] snap-center"
                >
                  <div className="rounded-2xl overflow-hidden border border-white/10 bg-white/5 aspect-video flex items-center justify-center">
                    <img 
                      src={src} 
                      alt={`Performance Screenshot ${idx + 1}`}
                      className="w-full h-full object-contain"
                    />
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Navigation Buttons */}
            <button 
              onClick={() => scroll("left")}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-black/50 backdrop-blur-md border border-white/10 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity z-20 hover:bg-cyan-500 hover:text-black"
            >
              <ChevronLeft size={24} />
            </button>
            <button 
              onClick={() => scroll("right")}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-black/50 backdrop-blur-md border border-white/10 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity z-20 hover:bg-cyan-500 hover:text-black"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-cyan-500/5 pointer-events-none" />
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-6xl font-black tracking-tighter mb-6">
              Ready to Scale Your Business with Google Ads?
            </h2>
            <p className="text-xl text-gray-400 mb-10">
              Let’s build a strategy that actually drives results.
            </p>
            <a
              href="https://calendly.com/itsmukulali"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-12 py-6 bg-cyan-500 rounded-full text-black font-black uppercase tracking-widest hover:bg-cyan-400 transition-all hover:scale-105 hover:shadow-[0_0_40px_rgba(34,211,238,0.5)]"
            >
              <Calendar size={20} />
              Book a Call
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default GoogleAdsService;
