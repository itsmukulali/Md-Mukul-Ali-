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

export default function TermsOfService() {
  return (
    <LegalLayout title="Terms of Service">
      <section>
        <h2 className="text-2xl font-bold text-white mb-4">1. Acceptance of Terms</h2>
        <p>
          By accessing this website or using my services, you agree to comply with and be bound by these Terms of Service.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-white mb-4">2. Services Provided</h2>
        <p>
          I provide digital marketing services, including Google Ads, GA4, GTM, and Conversion Tracking. The scope of work will be defined in a separate agreement or proposal.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-white mb-4">3. Fees and Payment</h2>
        <p>
          Fees for services will be agreed upon in writing. Payments are generally due within 7 days of the invoice date unless otherwise specified.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-white mb-4">4. Intellectual Property</h2>
        <p>
          All content on this website, including text, graphics, and logos, is my property or used with permission. You may not use it without my written consent.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-white mb-4">5. Limitation of Liability</h2>
        <p>
          While I strive for the best results, I cannot guarantee specific outcomes for marketing campaigns. I am not liable for any indirect or consequential damages.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-white mb-4">6. Changes to Terms</h2>
        <p>
          I reserve the right to update these Terms of Service at any time. Changes will be posted on this page.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-white mb-4">7. Contact Information</h2>
        <p>
          If you have any questions about these terms, please contact me at mukulalidm@gmail.com.
        </p>
      </section>
    </LegalLayout>
  );
}
