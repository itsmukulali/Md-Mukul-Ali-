import React from "react";
import { motion } from "motion/react";

const LegalLayout = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <div className="pt-32 pb-20 min-h-screen bg-bg-main text-white">
    <div className="max-w-4xl mx-auto px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-4xl md:text-5xl font-display font-black mb-12 gradient-text">{title}</h1>
        <div className="prose prose-invert max-w-none space-y-8 text-text-muted leading-relaxed">
          {children}
        </div>
      </motion.div>
    </div>
  </div>
);

export default function CookiePolicy() {
  return (
    <LegalLayout title="Cookie Policy">
      <p>
        This website uses cookies to improve your browsing experience and analyze website traffic.
      </p>

      <p>
        We use tools like Google Analytics 4 (GA4) and Meta Pixel to understand how visitors interact with our website and to improve our advertising performance.
      </p>

      <section>
        <h2 className="text-2xl font-bold text-white mb-4">Cookies help us:</h2>
        <ul className="list-disc pl-6 space-y-2">
          <li>Analyze user behavior</li>
          <li>Optimize marketing campaigns</li>
          <li>Improve website functionality</li>
        </ul>
      </section>

      <p>
        By using this website, you consent to the use of cookies.
      </p>

      <p>
        You can choose to disable cookies through your browser settings at any time.
      </p>

      <p>
        If you have any questions, feel free to contact us at mukulalidm@gmail.com.
      </p>
    </LegalLayout>
  );
}
