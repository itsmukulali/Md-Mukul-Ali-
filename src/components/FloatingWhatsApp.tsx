import { motion, AnimatePresence } from "motion/react";
import { MessageCircle, X } from "lucide-react";
import { useState, useEffect } from "react";

export const FloatingWhatsApp = () => {
  const [showTooltip, setShowTooltip] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);

  useEffect(() => {
    // Show tooltip after 8 seconds to catch attention
    const timer = setTimeout(() => {
      if (!isDismissed) setShowTooltip(true);
    }, 8000);

    return () => clearTimeout(timer);
  }, [isDismissed]);

  return (
    <div className="fixed bottom-8 right-8 z-50 flex flex-col items-end gap-4">
      <AnimatePresence>
        {showTooltip && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="relative bg-white text-bg-main p-3 rounded-xl shadow-2xl border border-white/10 mb-2"
          >
            <button 
              onClick={() => {
                setShowTooltip(false);
                setIsDismissed(true);
              }}
              className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-bg-main text-white rounded-full flex items-center justify-center hover:bg-brand-accent transition-colors shadow-lg"
            >
              <X size={10} />
            </button>
            <p className="text-[10px] font-bold leading-tight whitespace-nowrap">
              Want better results from your ads?
            </p>
            <div className="absolute bottom-[-8px] right-6 w-4 h-4 bg-white rotate-45" />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative">
        {/* Ping Animation */}
        <div className="absolute inset-0 rounded-full bg-emerald-500 animate-ping opacity-20" />
        
        <motion.a
          href="https://wa.me/8801727380542?text=Hi%20Mukul,%20I'm%20interested%20in%20your%20services!"
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="relative w-16 h-16 bg-emerald-500 text-white rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(16,185,129,0.5)] hover:bg-emerald-600 transition-all group"
          aria-label="Chat on WhatsApp"
        >
          <MessageCircle size={32} />
          
          {/* Notification Badge */}
          <div className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 border-2 border-bg-main rounded-full flex items-center justify-center animate-bounce">
            <span className="text-[10px] font-black">1</span>
          </div>

          <span className="absolute right-full mr-6 px-4 py-2 bg-white text-bg-main text-[10px] font-black uppercase tracking-widest rounded-xl opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none shadow-2xl border border-white/10">
            Chat with Mukul
          </span>
        </motion.a>
      </div>
    </div>
  );
};
