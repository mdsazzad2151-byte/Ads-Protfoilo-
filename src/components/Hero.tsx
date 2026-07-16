import React, { useState, useEffect } from "react";
import { CONFIG } from "../config";

export default function Hero() {
  const titles = [
    "Web Developer",
    "AI Cinematic Ads Creator",
    "WordPress & Shopify Expert"
  ];

  const [currentTitleIndex, setCurrentTitleIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    const fullText = titles[currentTitleIndex];
    // typing is slower, deleting is faster
    const typingSpeed = isDeleting ? 25 : 70;

    if (!isDeleting && currentText === fullText) {
      // Pause at full word
      timer = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && currentText === "") {
      setIsDeleting(false);
      setCurrentTitleIndex((prev) => (prev + 1) % titles.length);
    } else {
      timer = setTimeout(() => {
        setCurrentText((prev) =>
          isDeleting ? prev.slice(0, -1) : fullText.slice(0, prev.length + 1)
        );
      }, typingSpeed);
    }

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentTitleIndex]);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-24 overflow-hidden bg-bg-primary"
    >
      {/* Background Grid Overlay */}
      <div className="absolute inset-0 bg-grid-overlay opacity-30 pointer-events-none" />

      {/* Floating Ambient Glow Blobs */}
      <div className="absolute top-[10%] left-[5%] w-[300px] h-[300px] bg-[#E50914] rounded-full blur-[150px] opacity-15 animate-float pointer-events-none" />
      <div className="absolute bottom-[10%] right-[5%] w-[400px] h-[400px] bg-[#E50914] rounded-full blur-[200px] opacity-10 animate-float pointer-events-none" style={{ animationDelay: "2s" }} />

      {/* Floating Particles (Small glowing red points) */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-[#E50914] animate-pulse"
            style={{
              width: `${Math.random() * 4 + 2}px`,
              height: `${Math.random() * 4 + 2}px`,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              opacity: Math.random() * 0.4 + 0.1,
              animationDuration: `${Math.random() * 4 + 3}s`,
              animationDelay: `${Math.random() * 2}s`
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center z-10 relative">
        {/* Left column: Bio Info */}
        <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#E50914]/10 border border-[#E50914]/20 text-xs text-[#FF2D2D] font-mono tracking-wider uppercase shadow-[0_0_15px_rgba(229,9,20,0.05)]">
            <span className="w-2 h-2 rounded-full bg-[#E50914] animate-ping" />
            Available for Projects
          </div>

          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white leading-none">
            Hi, I'm <br className="hidden sm:inline" />
            <span className="text-shimmer font-extrabold block mt-2 text-glow-red">
              {CONFIG.name}
            </span>
          </h1>

          <div className="h-10 md:h-12 flex items-center">
            <p className="font-mono text-lg md:text-2xl text-gray-400 font-medium tracking-tight">
              I am a <span className="text-[#E50914] font-bold typing-cursor">{currentText}</span>
            </p>
          </div>

          <p className="font-sans text-sm md:text-base text-gray-400 max-w-xl leading-relaxed">
            Bridging the gap between high-converting digital storefronts and cutting-edge 3D AI marketing assets. I engineer stunning, high-performance websites and direct cinematic product advertisements that command user attention.
          </p>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto pt-4">
            <a
              href="#contact"
              className="px-8 py-4 rounded bg-[#E50914] hover:bg-[#FF2D2D] text-white text-sm font-bold tracking-wider uppercase text-center shadow-[0_4px_25px_rgba(229,9,20,0.35)] hover:shadow-[0_4px_35px_rgba(229,9,20,0.6)] hover:scale-[1.03] transition-all duration-300"
            >
              <i className="fa-regular fa-envelope mr-2" />
              Hire Me
            </a>
            <a
              href="#portfolio"
              className="px-8 py-4 rounded border border-white/10 hover:border-[#E50914] bg-white/5 hover:bg-black/40 text-white text-sm font-bold tracking-wider uppercase text-center hover:scale-[1.03] transition-all duration-300"
            >
              <i className="fa-solid fa-play mr-2 text-[#E50914]" />
              View Portfolio
            </a>
          </div>
        </div>

        {/* Right column: Avatar Sphere */}
        <div className="lg:col-span-5 flex justify-center items-center relative py-8">
          <div className="relative w-[280px] h-[280px] sm:w-[350px] sm:h-[350px] flex items-center justify-center">
            {/* Pulsing Backglow Ring */}
            <div className="absolute inset-2 bg-gradient-to-tr from-[#E50914] to-[#FF2D2D] rounded-full blur-[40px] opacity-25 animate-pulse" />

            {/* Rotating Tech/Cosmic Vector Line */}
            <div className="absolute inset-0 rounded-full border-2 border-dashed border-[#E50914]/20 animate-[spin_40s_linear_infinite]" />
            <div className="absolute -inset-4 rounded-full border border-gradient-to-r from-[#E50914]/10 to-transparent animate-[spin_25s_linear_infinite_reverse]" />

            {/* Profile Frame with Glow */}
            <div className="w-[240px] h-[240px] sm:w-[300px] sm:h-[300px] rounded-full p-[3px] bg-gradient-to-br from-[#E50914] to-purple-600 shadow-[0_0_40px_rgba(229,9,20,0.4)] relative z-10 overflow-hidden animate-[float-slow_8s_ease-in-out_infinite]">
              <img
                src={CONFIG.profileImage}
                alt={CONFIG.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover rounded-full bg-neutral-900 filter grayscale-[10%] hover:grayscale-0 transition-all duration-500 hover:scale-105"
              />
            </div>

            {/* Tech Float Badge */}
            <div className="absolute bottom-4 right-2 sm:right-6 bg-black/85 backdrop-blur-md border border-[#E50914]/30 rounded-lg p-3 text-left shadow-lg shadow-black/80 z-20 flex items-center gap-3 animate-bounce" style={{ animationDuration: "3s" }}>
              <div className="w-8 h-8 rounded-full bg-[#E50914]/20 flex items-center justify-center text-[#E50914]">
                <i className="fa-solid fa-wand-magic-sparkles text-sm" />
              </div>
              <div>
                <p className="font-sans text-[10px] text-gray-400 uppercase tracking-wider font-semibold">Specialization</p>
                <p className="font-display text-xs font-bold text-white">3D AI Cinematic Ads</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
