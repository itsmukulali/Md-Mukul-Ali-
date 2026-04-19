import { motion, AnimatePresence } from "motion/react";
import { Quote, Star, ChevronLeft, ChevronRight, Check } from "lucide-react";
import { useState, useEffect, useCallback } from "react";

const testimonials = [
  {
    id: 1,
    name: "Cosminfranga",
    location: "Romania",
    rating: 5,
    image: "https://i.pravatar.cc/150?u=cosmin",
    text: "I had issues with tracking and didn’t know how to fix it. Mukul not only solved it but improved my tracking setup significantly. Highly recommended if you want real results.",
  },
  {
    id: 2,
    name: "Sarah Jenkins",
    location: "United States",
    rating: 5,
    image: "https://i.pravatar.cc/150?u=sarah",
    text: "Our Google Ads ROAS jumped from 2.5x to 4.8x within two months of Mukul fixing our tracking and optimizing our campaigns. Truly an expert in performance marketing.",
  },
  {
    id: 3,
    name: "Fatima Al-Zahra",
    location: "United Arab Emirates",
    rating: 5,
    image: "https://i.pravatar.cc/150?u=fatima",
    text: "The server-side tracking implementation was flawless. We finally have accurate data to make decisions. Mukul is the go-to person for GTM and GA4 setup.",
  },
  {
    id: 4,
    name: "Elena Rossi",
    location: "Italy",
    rating: 5,
    image: "https://i.pravatar.cc/150?u=elena",
    text: "Mukul's audit revealed exactly where we were losing money. His data-driven approach changed how we view our marketing spend. A game changer for our e-commerce brand.",
  }
];

export const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const nextSlide = useCallback(() => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  }, []);

  const prevSlide = useCallback(() => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(nextSlide, 5000);
    return () => clearInterval(timer);
  }, [nextSlide]);

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 50 : -50,
      opacity: 0,
      scale: 0.98
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
      scale: 1
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 50 : -50,
      opacity: 0,
      scale: 0.98
    })
  };

  return (
    <section className="py-32 relative bg-[#020617] overflow-hidden">
      {/* Dynamic Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-brand-primary/10 rounded-full blur-[150px] animate-pulse" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-brand-secondary/10 rounded-full blur-[150px] animate-pulse" style={{ animationDelay: '2s' }} />
        
        {/* Subtle Grid Pattern */}
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px]" />
      </div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-24">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-brand-primary animate-ping" />
            <span className="text-[12px] font-black uppercase tracking-[0.3em] text-brand-primary">Client Success Stories</span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-6xl md:text-8xl font-display font-black tracking-tighter text-white mb-8 leading-[0.9]"
          >
            Real Results, <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary via-brand-accent to-brand-secondary">Real Growth.</span>
          </motion.h2>
          
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex flex-col items-center gap-4"
          >
            <div className="flex items-center justify-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={24} className="text-yellow-400 fill-yellow-400 drop-shadow-[0_0_10px_rgba(250,204,21,0.5)]" />
              ))}
            </div>
            <p className="text-lg font-bold text-white/60 tracking-tight">
              Average <span className="text-white">5.0/5.0 Rating</span> from <span className="text-white">200+ Global Clients</span>
            </p>
          </motion.div>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Main Card Container */}
          <div className="relative min-h-[400px] md:min-h-[350px] flex items-center justify-center">
            <AnimatePresence initial={false} custom={direction} mode="wait">
              <motion.div
                key={currentIndex}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  x: { type: "spring", stiffness: 100, damping: 25 },
                  opacity: { duration: 0.4 },
                  scale: { duration: 0.4 }
                }}
                className="absolute w-full"
              >
                <div className="relative p-10 md:p-14 rounded-[40px] bg-white/[0.02] border border-white/10 backdrop-blur-3xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] overflow-hidden group">
                  {/* Card Inner Glow */}
                  <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-brand-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                  
                  {/* Decorative Quote Icon */}
                  <div className="absolute -top-4 -left-4 opacity-5 group-hover:opacity-10 transition-opacity rotate-12">
                    <Quote size={180} className="text-white" />
                  </div>

                  <div className="relative z-10">
                    <div className="flex gap-1 mb-8">
                      {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                        <Star key={i} size={18} className="text-yellow-400 fill-yellow-400" />
                      ))}
                    </div>

                    <p className="text-2xl md:text-3xl font-stylish italic text-white leading-[1.4] mb-12 tracking-tight">
                      “{testimonials[currentIndex].text}”
                    </p>

                    <div className="flex flex-col sm:flex-row sm:items-center gap-6">
                      <div className="relative">
                        <div className="w-20 h-20 rounded-2xl p-1 bg-gradient-to-tr from-brand-primary via-brand-accent to-brand-secondary rotate-3">
                          <img 
                            src={testimonials[currentIndex].image} 
                            alt={testimonials[currentIndex].name}
                            className="w-full h-full rounded-[14px] border-2 border-[#020617] object-cover -rotate-3 transition-transform group-hover:rotate-0 duration-500"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                        <div className="absolute -bottom-1 -right-1 w-7 h-7 bg-brand-primary rounded-full border-2 border-[#020617] flex items-center justify-center shadow-lg">
                          <Check size={12} className="text-white stroke-[4px]" />
                        </div>
                      </div>
                      
                      <div className="flex flex-col">
                        <h4 className="text-2xl font-display font-black text-white leading-none mb-1 uppercase tracking-tighter">
                          {testimonials[currentIndex].name}
                        </h4>
                        <div className="flex items-center gap-3">
                          <span className="text-xs font-black text-brand-accent uppercase tracking-[0.2em]">
                            {testimonials[currentIndex].location}
                          </span>
                          <span className="w-1 h-1 rounded-full bg-white/20" />
                          <span className="text-xs font-bold text-white/40 uppercase tracking-widest">
                            Verified Client
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Controls */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-8 mt-16">
            <div className="flex gap-4">
              <button 
                onClick={prevSlide}
                className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-brand-primary hover:border-brand-primary hover:scale-110 transition-all group shadow-xl"
              >
                <ChevronLeft size={28} className="group-hover:-translate-x-1 transition-transform" />
              </button>
              <button 
                onClick={nextSlide}
                className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-brand-primary hover:border-brand-primary hover:scale-110 transition-all group shadow-xl"
              >
                <ChevronRight size={28} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            <div className="flex gap-4">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setDirection(index > currentIndex ? 1 : -1);
                    setCurrentIndex(index);
                  }}
                  className={`h-1.5 rounded-full transition-all duration-700 ${
                    index === currentIndex ? "w-16 bg-brand-primary" : "w-4 bg-white/10 hover:bg-white/20"
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
