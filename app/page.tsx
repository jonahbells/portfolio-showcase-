"use client";

import CustomCursor from "@/components/CustomCursor";
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Works from "@/components/Works";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <CustomCursor />
      <div className="grain-overlay" />

      <Navigation />

      <main>
        <Hero />
        <Marquee />
        <Works />
        <About />
        <Skills />
        <Testimonials />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
