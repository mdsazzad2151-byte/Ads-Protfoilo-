import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Skills from "./components/Skills";
import Portfolio from "./components/Portfolio";
import Pricing from "./components/Pricing";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import CustomCursor from "./components/CustomCursor";

export default function App() {
  return (
    <div className="relative overflow-x-hidden min-h-screen bg-bg-primary text-white">
      {/* Premium Magnetic Glowing Cursor */}
      <CustomCursor />

      {/* Dynamic Navigation Header */}
      <Navbar />

      {/* Hero Welcome Fold */}
      <Hero />

      {/* Main Content Layout Sections */}
      <main>
        {/* About Me Section */}
        <About />

        {/* My Core Services */}
        <Services />

        {/* Core Expertise Grids */}
        <Skills />

        {/* Dynamic Project Showcase */}
        <Portfolio />

        {/* 3-Tier Investment Plans */}
        <Pricing />

        {/* Secure Form Connections */}
        <Contact />
      </main>

      {/* Global Closing Footnote */}
      <Footer />
    </div>
  );
}

