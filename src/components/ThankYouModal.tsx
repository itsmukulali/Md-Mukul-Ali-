import { motion } from "motion/react";
import { CheckCircle2 } from "lucide-react";

interface ThankYouModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ThankYouModal = ({ isOpen, onClose }: ThankYouModalProps) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center px-6">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-bg-main/80 backdrop-blur-xl"
      />
      <motion.div 
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        className="relative glass-card p-12 rounded-[3rem] max-w-lg w-full text-center border border-white/10 shadow-2xl"
      >
        <div className="w-20 h-20 bg-brand-accent/20 rounded-full flex items-center justify-center mx-auto mb-8">
          <CheckCircle2 className="text-brand-accent w-10 h-10" />
        </div>
        <h3 className="text-4xl font-display font-black text-white mb-4">Thank You!</h3>
        <p className="text-xl text-text-muted font-medium mb-10">
          We'll be in touch with you shortly.
        </p>
        <button 
          onClick={onClose}
          className="w-full py-4 bg-white text-bg-main rounded-2xl font-black text-lg hover:bg-brand-accent transition-all"
        >
          Close
        </button>
      </motion.div>
    </div>
  );
};
