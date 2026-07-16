import React, { useEffect, useRef, useState } from "react";
import ScrollReveal from "./ScrollReveal";
import TiltCard from "./TiltCard";

interface SkillItemProps {
  name: string;
  icon: string;
  isBrandIcon?: boolean;
  percentage: number;
}

function SkillItem({ name, icon, isBrandIcon = true, percentage }: SkillItemProps) {
  const [fillWidth, setFillWidth] = useState(0);
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setFillWidth(percentage);
        }
      },
      { threshold: 0.1 }
    );
    if (barRef.current) {
      observer.observe(barRef.current);
    }
    return () => observer.disconnect();
  }, [percentage]);

  return (
    <TiltCard intensity={8} className="p-5 rounded-xl border border-white/5 bg-[#1A1A1A]/90 hover:border-[#E50914]/30 hover:shadow-[0_0_20px_rgba(229,9,20,0.15)] transition-all duration-300">
      <div className="space-y-4" ref={barRef}>
        {/* Header: Icon + Info */}
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-[#E50914]/10 border border-[#E50914]/20 flex items-center justify-center text-[#E50914] shadow-[0_0_10px_rgba(229,9,20,0.05)]">
              <i className={`${isBrandIcon ? "fa-brands" : "fa-solid"} ${icon} text-lg`} />
            </div>
            <span className="font-display font-bold text-sm tracking-tight text-white">{name}</span>
          </div>
          <span className="font-mono text-xs font-semibold text-gray-400">{percentage}%</span>
        </div>

        {/* Progress bar tracks */}
        <div className="w-full h-1.5 bg-black/50 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-[#E50914] to-[#FF2D2D] rounded-full transition-all duration-[1800ms] cubic-bezier(0.16, 1, 0.3, 1)"
            style={{ width: `${fillWidth}%` }}
          />
        </div>
      </div>
    </TiltCard>
  );
}

export default function Skills() {
  const skillsList = [
    { name: "WordPress Engineering", icon: "fa-wordpress", isBrandIcon: true, percentage: 95 },
    { name: "Shopify Ecommerce", icon: "fa-shopify", isBrandIcon: true, percentage: 92 },
    { name: "HTML5 Standard", icon: "fa-html5", isBrandIcon: true, percentage: 95 },
    { name: "CSS3 & Layouts", icon: "fa-css3-alt", isBrandIcon: true, percentage: 90 },
    { name: "JavaScript Engine", icon: "fa-js", isBrandIcon: true, percentage: 88 },
    { name: "Tailwind CSS", icon: "fa-wind", isBrandIcon: false, percentage: 92 },
    { name: "Figma UX Design", icon: "fa-figma", isBrandIcon: true, percentage: 85 },
    { name: "AI Production Tools", icon: "fa-wand-magic-sparkles", isBrandIcon: false, percentage: 95 },
    { name: "Video Ads / CapCut", icon: "fa-film", isBrandIcon: false, percentage: 90 },
    { name: "Conversion SEO", icon: "fa-magnifying-glass-chart", isBrandIcon: false, percentage: 88 }
  ];

  return (
    <section id="skills" className="py-24 bg-[#0A0A0A] relative overflow-hidden">
      {/* Visual glowing layout artifacts */}
      <div className="absolute top-[40%] right-[-10%] w-[350px] h-[350px] bg-[#E50914]/5 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-[10%] left-[-10%] w-[350px] h-[350px] bg-purple-900/5 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <ScrollReveal className="text-center mb-16">
          <p className="font-mono text-xs md:text-sm text-[#E50914] uppercase tracking-widest font-semibold">
            03 / Expertise
          </p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mt-2">
            Technical <span className="text-shimmer text-glow-red">Skills</span>
          </h2>
          <div className="w-16 h-1 bg-[#E50914] mx-auto mt-4 rounded-full shadow-[0_0_10px_rgba(229,9,20,0.5)]" />
        </ScrollReveal>

        {/* Grid of skills */}
        <ScrollReveal className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-6">
          {skillsList.map((skill, index) => (
            <div key={index}>
              <SkillItem
                name={skill.name}
                icon={skill.icon}
                isBrandIcon={skill.isBrandIcon}
                percentage={skill.percentage}
              />
            </div>
          ))}
        </ScrollReveal>
      </div>
    </section>
  );
}
