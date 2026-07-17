import React, { useState } from "react";
import { CONFIG } from "../config";
import ScrollReveal from "./ScrollReveal";
import TiltCard from "./TiltCard";

// Fallback images from config.ts
import webProject1 from "../assets/images/ai_web_project_1_1784124358059.jpg";
import webProject2 from "../assets/images/ai_web_project_2_1784124371469.jpg";
import webProject3 from "../assets/images/ai_web_project_3_1784124383397.jpg";
import webProject4 from "../assets/images/ai_web_project_4_1784124396824.jpg";
import cinematicAd1 from "../assets/images/cinematic_ad_1_1784124411274.jpg";
import cinematicAd2 from "../assets/images/cinematic_ad_2_1784124425449.jpg";

interface Project {
  title: string;
  description: string;
  image: string;
  fallbackImage: string;
  category: "web" | "ads";
}

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState<"all" | "web" | "ads">("all");
  const [lightboxData, setLightboxData] = useState<{ image: string; fallbackImage: string; title: string; description: string } | null>(null);

  const websiteProjects: Project[] = [
    {
      title: "Modern Business Website",
      description: "Premium responsive business website with modern UI/UX.",
      image: "https://ibb.co.com/k2MYRZPM",
      fallbackImage: webProject1,
      category: "web"
    },
    {
      title: "Creative Portfolio Website",
      description: "Minimal luxury portfolio with premium animations.",
      image: "https://ibb.co.com/gLf8NjyB",
      fallbackImage: webProject2,
      category: "web"
    },
    {
      title: "AI Landing Page",
      description: "High-converting AI landing page with futuristic design.",
      image: "https://ibb.co.com/Xx7zQ7mc",
      fallbackImage: webProject3,
      category: "web"
    },
    {
      title: "Corporate Website",
      description: "Professional company website with responsive layout.",
      image: "https://ibb.co.com/fVbxcSwS",
      fallbackImage: webProject4,
      category: "web"
    }
  ];

  const adsProjects: Project[] = [
    {
      title: "Luxury Perfume Commercial",
      description: "High-end cinematic AI advertisement with luxury visuals and professional storytelling.",
      image: "https://ibb.co.com/Z18pTpLf",
      fallbackImage: cinematicAd1,
      category: "ads"
    },
    {
      title: "Premium Product Advertisement",
      description: "Modern AI-generated commercial with cinematic camera movement and premium visual effects.",
      image: "https://ibb.co.com/0VnQr3m1",
      fallbackImage: cinematicAd2,
      category: "ads"
    }
  ];

  const allProjects = [...websiteProjects, ...adsProjects];

  const filteredProjects = allProjects.filter(project => {
    if (activeCategory === "all") return true;
    return project.category === activeCategory;
  });

  return (
    <section id="portfolio" className="py-28 bg-[#0A0A0A] relative overflow-hidden">
      {/* Cinematic Studio Lighting Effects */}
      <div className="absolute top-[15%] left-[-15%] w-[600px] h-[600px] bg-[#E50914]/5 rounded-full blur-[250px] pointer-events-none" />
      <div className="absolute bottom-[15%] right-[-15%] w-[600px] h-[600px] bg-[#E50914]/5 rounded-full blur-[250px] pointer-events-none" />
      <div className="absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-red-900/3 rounded-full blur-[180px] pointer-events-none" />

      {/* Subtle Floating 3D Lighting Particles */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-gradient-to-r from-[#E50914] to-[#FF2D2D] animate-pulse"
            style={{
              width: `${Math.random() * 4 + 2}px`,
              height: `${Math.random() * 4 + 2}px`,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              opacity: Math.random() * 0.25 + 0.05,
              animationDuration: `${Math.random() * 6 + 4}s`,
              animationDelay: `${Math.random() * 3}s`
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Heading */}
        <ScrollReveal className="text-center mb-16">
          <p className="font-mono text-xs md:text-sm text-[#E50914] uppercase tracking-[0.25em] font-bold">
            04 / SHOWCASE
          </p>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white mt-3">
            Featured <span className="text-shimmer text-glow-red">Projects</span>
          </h2>
          <p className="text-gray-400 mt-4 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
            A selection of my best AI website development and cinematic AI advertising projects.
          </p>
          <div className="w-20 h-[2px] bg-[#E50914] mx-auto mt-6 rounded-full shadow-[0_0_15px_rgba(229,9,20,0.8)] animate-pulse" />
        </ScrollReveal>

        {/* Category Navigation Tabs */}
        <ScrollReveal className="flex justify-center mb-20">
          <div className="inline-flex p-1.5 rounded-full bg-[#121212]/90 border border-white/5 shadow-2xl backdrop-blur-md">
            <button
              onClick={() => setActiveCategory("all")}
              className={`px-6 sm:px-8 py-3 rounded-full font-display text-xs sm:text-sm font-bold tracking-wider uppercase transition-all duration-300 ${
                activeCategory === "all"
                  ? "bg-gradient-to-r from-[#E50914] to-[#FF2D2D] text-white shadow-lg shadow-[#E50914]/40"
                  : "bg-transparent text-gray-400 hover:text-white"
              }`}
            >
              All Works
            </button>
            <button
              onClick={() => setActiveCategory("web")}
              className={`px-6 sm:px-8 py-3 rounded-full font-display text-xs sm:text-sm font-bold tracking-wider uppercase transition-all duration-300 ${
                activeCategory === "web"
                  ? "bg-gradient-to-r from-[#E50914] to-[#FF2D2D] text-white shadow-lg shadow-[#E50914]/40"
                  : "bg-transparent text-gray-400 hover:text-white"
              }`}
            >
              🌐 AI Web Dev
            </button>
            <button
              onClick={() => setActiveCategory("ads")}
              className={`px-6 sm:px-8 py-3 rounded-full font-display text-xs sm:text-sm font-bold tracking-wider uppercase transition-all duration-300 ${
                activeCategory === "ads"
                  ? "bg-gradient-to-r from-[#E50914] to-[#FF2D2D] text-white shadow-lg shadow-[#E50914]/40"
                  : "bg-transparent text-gray-400 hover:text-white"
              }`}
            >
              🎬 Cinematic Ads
            </button>
          </div>
        </ScrollReveal>

        {/* 🌐 Category 01: AI Website Development Grid */}
        {(activeCategory === "all" || activeCategory === "web") && (
          <div className="mb-24">
            <ScrollReveal className="flex items-center gap-4 mb-10">
              <h3 className="font-display text-xl sm:text-2xl font-bold text-white tracking-wide uppercase flex items-center gap-3">
                <span className="text-[#E50914]">🌐</span> AI Website Development
              </h3>
              <div className="flex-grow h-[1px] bg-gradient-to-r from-[#E50914]/30 to-transparent" />
            </ScrollReveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 lg:gap-10 max-w-6xl mx-auto">
              {websiteProjects.map((project, index) => (
                <ProjectCard
                  key={index}
                  project={project}
                  onOpenLightbox={() => setLightboxData({
                    image: project.image,
                    fallbackImage: project.fallbackImage,
                    title: project.title,
                    description: project.description
                  })}
                />
              ))}
            </div>
          </div>
        )}

        {/* 🎬 Category 02: Cinematic AI Product Ads Showcase */}
        {(activeCategory === "all" || activeCategory === "ads") && (
          <div>
            <ScrollReveal className="flex items-center gap-4 mb-10">
              <h3 className="font-display text-xl sm:text-2xl font-bold text-white tracking-wide uppercase flex items-center gap-3">
                <span className="text-[#E50914]">🎬</span> Cinematic AI Product Ads
              </h3>
              <div className="flex-grow h-[1px] bg-gradient-to-r from-[#E50914]/30 to-transparent" />
            </ScrollReveal>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10 max-w-6xl mx-auto">
              {adsProjects.map((project, index) => (
                <ProjectCard
                  key={index}
                  project={project}
                  isWide={true}
                  onOpenLightbox={() => setLightboxData({
                    image: project.image,
                    fallbackImage: project.fallbackImage,
                    title: project.title,
                    description: project.description
                  })}
                />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Lightbox Modal overlay */}
      {lightboxData && (
        <div
          className="fixed inset-0 z-50 bg-black/98 backdrop-blur-xl flex flex-col justify-center items-center p-4 transition-all duration-500"
          onClick={() => setLightboxData(null)}
        >
          {/* Close trigger button */}
          <button
            onClick={() => setLightboxData(null)}
            className="absolute top-6 right-6 w-12 h-12 rounded-full bg-white/5 hover:bg-[#E50914] text-white flex items-center justify-center border border-white/10 hover:border-transparent transition-all duration-300 shadow-2xl"
            aria-label="Close Lightbox"
          >
            <i className="fa-solid fa-xmark text-lg" />
          </button>

          {/* Expanded Showcase Image Frame */}
          <div
            className="relative max-w-4xl max-h-[70vh] w-full rounded-2xl overflow-hidden border border-white/10 bg-[#121212] shadow-[0_0_50px_rgba(229,9,20,0.15)]"
            onClick={(e) => e.stopPropagation()}
          >
            <LightboxImage src={lightboxData.image} fallback={lightboxData.fallbackImage} alt={lightboxData.title} />
          </div>

          {/* Text Info */}
          <div className="mt-8 text-center max-w-2xl px-4" onClick={(e) => e.stopPropagation()}>
            <p className="font-mono text-xs text-[#E50914] uppercase tracking-widest font-bold mb-2">
              Featured Campaign / Production
            </p>
            <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-white tracking-tight">
              {lightboxData.title}
            </h3>
            <p className="font-sans text-sm text-gray-400 mt-3 leading-relaxed">
              {lightboxData.description}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}

interface ProjectCardProps {
  project: Project;
  isWide?: boolean;
  onOpenLightbox: () => void;
  key?: any;
}

function ProjectCard({ project, isWide = false, onOpenLightbox }: ProjectCardProps) {
  const [imgSrc, setImgSrc] = useState(project.image);
  const [hasError, setHasError] = useState(false);

  const handleError = () => {
    if (!hasError) {
      setImgSrc(project.fallbackImage);
      setHasError(true);
    }
  };

  return (
    <div className="h-full w-full flex">
      <ScrollReveal className="h-full w-full flex">
        <TiltCard
          intensity={6}
          className="w-full rounded-[24px] overflow-hidden border border-white/5 bg-[#121212]/70 backdrop-blur-md flex flex-col hover:border-[#E50914]/40 hover:shadow-[0_0_35px_rgba(229,9,20,0.25)] transition-all duration-500 group relative"
        >
          {/* Glass light reflection sweep effect */}
          <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/[0.02] to-white/0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-700 z-20" />

          {/* Project Image Frame */}
          <div className="relative w-full h-56 sm:h-64 md:h-72 overflow-hidden bg-black flex items-center justify-center">
            <img
              src={imgSrc}
              alt={project.title}
              onError={handleError}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-top brightness-95 group-hover:brightness-105 group-hover:object-bottom transition-all duration-[4000ms] ease-in-out"
            />
            {/* Ambient vignette shadow overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-[#121212]/30 to-transparent opacity-90 group-hover:opacity-75 transition-opacity duration-500 pointer-events-none" />

            {/* Glowing Tag */}
            <span className="absolute top-4 left-4 z-10 px-3 py-1 rounded-full bg-black/60 border border-white/10 backdrop-blur-md text-[10px] font-bold tracking-widest text-gray-300 uppercase">
              {project.category === "web" ? "🌐 Web Dev" : "🎬 Cinematic Ad"}
            </span>
          </div>

          {/* Card Content body */}
          <div className="p-6 sm:p-8 flex-grow flex flex-col justify-between space-y-6 relative z-10">
            <div className="space-y-2">
              <h4 className="font-display text-xl sm:text-2xl font-bold text-white group-hover:text-[#FF2D2D] transition-colors duration-300">
                {project.title}
              </h4>
              <p className="font-sans text-xs sm:text-sm text-gray-400 leading-relaxed">
                {project.description}
              </p>
            </div>

            {/* Premium Button Action */}
            <div className="pt-2">
              <button
                onClick={onOpenLightbox}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-white/5 hover:bg-[#E50914] border border-white/10 hover:border-transparent text-xs font-bold uppercase tracking-wider text-white transition-all duration-300 group-hover:shadow-[0_0_20px_rgba(229,9,20,0.3)] hover:scale-[1.02]"
              >
                <span>View Project</span>
                <i className="fa-solid fa-arrow-up-right-from-square text-[10px] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>
            </div>
          </div>
        </TiltCard>
      </ScrollReveal>
    </div>
  );
}

function LightboxImage({ src, fallback, alt }: { src: string; fallback: string; alt: string }) {
  const [imgSrc, setImgSrc] = useState(src);
  const [hasError, setHasError] = useState(false);

  const handleError = () => {
    if (!hasError) {
      setImgSrc(fallback);
      setHasError(true);
    }
  };

  return (
    <img
      src={imgSrc}
      alt={alt}
      onError={handleError}
      referrerPolicy="no-referrer"
      className="w-full h-full max-h-[70vh] object-contain mx-auto"
    />
  );
}
