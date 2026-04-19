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

export default function PrivacyPolicy() {
  return (
    <LegalLayout title="Privacy Policy">
      <section>
        <h2 className="text-2xl font-bold text-white mb-4">1. Introduction</h2>
        <p>
          Your privacy is important to me. This Privacy Policy explains how I collect, use, and protect your personal information when you visit my website or use my digital marketing services.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-white mb-4">2. Information I Collect</h2>
        <p>I may collect the following types of information:</p>
        <ul className="list-disc pl-6 space-y-2">
          <li><strong>Contact Information:</strong> Name, email address, and phone number when you fill out a form.</li>
          <li><strong>Usage Data:</strong> Information about how you use my website, collected via tracking tools.</li>
          <li><strong>Service Data:</strong> Information related to the marketing services I provide to you.</li>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-white mb-4">3. How I Use Your Information</h2>
        <p>I use your data to:</p>
        <ul className="list-disc pl-6 space-y-2">
          <li>Respond to your inquiries and provide services.</li>
          <li>Improve my website and user experience.</li>
          <li>Send occasional updates or marketing materials (only if you opt-in).</li>
          <li>Analyze website performance using tools like GA4 and Meta Pixel.</li>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-white mb-4">4. Tracking Tools</h2>
        <p>
          I use standard industry tools to understand website traffic and performance. These include Google Analytics 4 (GA4), Google Tag Manager (GTM), and Meta Pixel. These tools use cookies to collect anonymous data about your visit.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-white mb-4">5. Data Security</h2>
        <p>
          I take reasonable measures to protect your information from unauthorized access or disclosure. However, no method of transmission over the internet is 100% secure.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-white mb-4">6. Your Rights</h2>
        <p>
          You have the right to access, correct, or delete your personal information. If you have any questions or requests, please contact me at mukulalidm@gmail.com.
        </p>
      </section>
    </LegalLayout>
  );
}
