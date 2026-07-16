import React, { useEffect, useRef, useState } from "react";

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  activeClass?: string;
  idleClass?: string;
}

export default function ScrollReveal({
  children,
  className = "",
  activeClass = "opacity-100 translate-y-0",
  idleClass = "opacity-0 translate-y-12"
}: ScrollRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hasRevealed, setHasRevealed] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasRevealed(true);
          // Once revealed, we can stop observing
          if (containerRef.current) {
            observer.unobserve(containerRef.current);
          }
        }
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -100px 0px" // Trigger slightly before it fully rolls in
      }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      className={`transition-all duration-1000 cubic-bezier(0.16, 1, 0.3, 1) ${className} ${
        hasRevealed ? activeClass : idleClass
      }`}
    >
      {children}
    </div>
  );
}
