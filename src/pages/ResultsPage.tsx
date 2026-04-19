import React from "react";
import { ResultsSection } from "../components/ResultsSection";
import { Testimonials } from "../components/Testimonials";

export default function ResultsPage() {
  return (
    <div className="pt-20 min-h-screen">
      <ResultsSection />
      <Testimonials />
    </div>
  );
}
