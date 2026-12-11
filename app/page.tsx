import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Works from "@/components/Works";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="relative isolate">
      <Navigation />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Works />
        <About />
        <Skills />
        {/* Testimonials stay unpublished until their attribution and claims are confirmed. */}
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
