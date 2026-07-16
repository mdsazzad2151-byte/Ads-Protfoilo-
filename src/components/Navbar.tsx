import React, { useState, useEffect } from "react";
import { CONFIG } from "../config";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Skills", href: "#skills" },
    { name: "Portfolio", href: "#portfolio" },
    { name: "Pricing", href: "#pricing" },
    { name: "Contact", href: "#contact" }
  ];

  return (
    <nav
      id="navbar"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "backdrop-blur-md bg-black/80 border-b border-white/5 py-4 shadow-lg shadow-black/30"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Logo / Name */}
        <a href="#" className="flex items-center gap-2 group">
          <span className="w-8 h-8 rounded bg-gradient-to-br from-[#E50914] to-[#FF2D2D] flex items-center justify-center font-display font-bold text-lg text-white shadow-md shadow-[#E50914]/30">
            S
          </span>
          <span className="font-display font-bold text-lg md:text-xl tracking-tight text-white group-hover:text-[#E50914] transition-colors duration-300">
            {CONFIG.name.split(" ").slice(-2).join(" ")}
          </span>
        </a>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-8">
          <div className="flex gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="font-sans text-sm font-medium text-gray-300 hover:text-[#E50914] transition-colors duration-300 relative py-1 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-[#E50914] hover:after:w-full after:transition-all after:duration-300"
              >
                {link.name}
              </a>
            ))}
          </div>
          <a
            href="#contact"
            className="px-5 py-2.5 rounded text-xs font-semibold tracking-wider uppercase border border-[#E50914]/40 hover:border-[#E50914] text-white bg-transparent hover:bg-[#E50914] shadow-[0_0_15px_rgba(229,9,20,0.1)] hover:shadow-[0_0_20px_rgba(229,9,20,0.4)] transition-all duration-300"
          >
            Get In Touch
          </a>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden flex flex-col justify-between w-6 h-4 text-white hover:text-[#E50914] transition-colors duration-300 focus:outline-none"
          aria-label="Toggle Mobile Menu"
        >
          <span
            className={`h-[2px] bg-current rounded transition-all duration-300 ${
              mobileMenuOpen ? "transform rotate-45 translate-y-[7px] w-6" : "w-6"
            }`}
          />
          <span
            className={`h-[2px] bg-current rounded transition-all duration-300 ${
              mobileMenuOpen ? "opacity-0 w-0" : "w-4 self-end"
            }`}
          />
          <span
            className={`h-[2px] bg-current rounded transition-all duration-300 ${
              mobileMenuOpen ? "transform -rotate-45 -translate-y-[7px] w-6" : "w-5 self-end"
            }`}
          />
        </button>
      </div>

      {/* Mobile Drawer Slide-in */}
      <div
        className={`fixed top-0 left-0 w-full h-screen bg-[#0A0A0A]/98 backdrop-blur-lg z-40 transition-all duration-500 ease-in-out lg:hidden ${
          mobileMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="flex flex-col items-center justify-center h-full gap-8 px-6 text-center">
          <span className="w-12 h-12 rounded bg-gradient-to-br from-[#E50914] to-[#FF2D2D] flex items-center justify-center font-display font-bold text-2xl text-white shadow-lg shadow-[#E50914]/40 mb-4 animate-pulse">
            S
          </span>
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="font-display text-2xl font-bold tracking-tight text-white hover:text-[#E50914] transition-colors duration-300"
            >
              {link.name}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setMobileMenuOpen(false)}
            className="mt-6 px-8 py-3.5 rounded text-sm font-bold tracking-wider uppercase bg-[#E50914] hover:bg-[#FF2D2D] text-white shadow-lg shadow-[#E50914]/40 hover:shadow-[#FF2D2D]/60 transition-all duration-300"
          >
            Hire Me Now
          </a>
        </div>
      </div>
    </nav>
  );
}
