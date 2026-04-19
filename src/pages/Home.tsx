import React from "react";
import { Hero } from "../components/Hero";
import { ProblemSection } from "../components/ProblemSection";
import { ServicesSection } from "../components/ServicesSection";
import { WhyChooseMe } from "../components/WhyChooseMe";
import { AboutMe } from "../components/AboutMe";
import { Testimonials } from "../components/Testimonials";

export default function Home() {
  return (
    <>
      <Hero />
      <ProblemSection />
      <ServicesSection />
      <AboutMe />
      <WhyChooseMe />
      <Testimonials />
    </>
  );
}
