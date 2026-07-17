import React, { useEffect, useState, useRef } from "react";

export default function CustomCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [ringPosition, setRingPosition] = useState({ x: 0, y: 0 });
  const [hoverState, setHoverState] = useState<"none" | "hover" | "card">("none");
  const [isVisible, setIsVisible] = useState(false);
  
  const mouseRef = useRef({ x: 0, y: 0 });
  const ringRef = useRef({ x: 0, y: 0 });
  const targetElementRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    // Hide default cursor globally on desktop to prevent visual noise
    const style = document.createElement("style");
    style.innerHTML = `
      @media (min-width: 768px) {
        body, a, button, [role="button"], .tilt-card, .portfolio-card-container, input, select, textarea {
          cursor: none !important;
        }
      }
    `;
    document.head.appendChild(style);

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
      setPosition({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target) return;

      // Find if we are hovering over an interactive element or a card
      const isInteractive = target.closest("a, button, [role='button'], input, select, textarea");
      const isCard = target.closest(".tilt-card, .portfolio-card-container");

      if (isCard) {
        setHoverState("card");
        targetElementRef.current = isCard as HTMLElement;
      } else if (isInteractive) {
        setHoverState("hover");
        targetElementRef.current = isInteractive as HTMLElement;
      } else {
        setHoverState("none");
        targetElementRef.current = null;
      }
    };

    const handleMouseLeaveWindow = () => {
      setIsVisible(false);
    };

    const handleMouseEnterWindow = () => {
      setIsVisible(true);
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseover", handleMouseOver);
    document.addEventListener("mouseleave", handleMouseLeaveWindow);
    document.addEventListener("mouseenter", handleMouseEnterWindow);

    // Dynamic buttery-smooth physics tracking loop
    let animationFrameId: number;
    const updateRing = () => {
      let targetX = mouseRef.current.x;
      let targetY = mouseRef.current.y;

      if (targetElementRef.current && hoverState === "card") {
        // True Magnetic Effect: Pull the outer ring towards the card's center with a premium physical snap
        const rect = targetElementRef.current.getBoundingClientRect();
        const cardCenterX = rect.left + rect.width / 2;
        const cardCenterY = rect.top + rect.height / 2;

        // Pull ratio: 40% bias toward center, 60% mouse tracking
        targetX = mouseRef.current.x * 0.6 + cardCenterX * 0.4;
        targetY = mouseRef.current.y * 0.6 + cardCenterY * 0.4;
      } else if (targetElementRef.current && hoverState === "hover") {
        // Pull slightly towards small buttons/links for satisfying snap feedback
        const rect = targetElementRef.current.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        targetX = mouseRef.current.x * 0.5 + centerX * 0.5;
        targetY = mouseRef.current.y * 0.5 + centerY * 0.5;
      }

      // Linear interpolation (lerp) for trailing ring lag
      const lerpFactor = hoverState !== "none" ? 0.22 : 0.12; 
      ringRef.current.x += (targetX - ringRef.current.x) * lerpFactor;
      ringRef.current.y += (targetY - ringRef.current.y) * lerpFactor;

      setRingPosition({ x: ringRef.current.x, y: ringRef.current.y });

      animationFrameId = requestAnimationFrame(updateRing);
    };

    animationFrameId = requestAnimationFrame(updateRing);

    return () => {
      document.head.removeChild(style);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseover", handleMouseOver);
      document.removeEventListener("mouseleave", handleMouseLeaveWindow);
      document.removeEventListener("mouseenter", handleMouseEnterWindow);
      cancelAnimationFrame(animationFrameId);
    };
  }, [hoverState, isVisible]);

  if (!isVisible) return null;

  // Styles configurations for different cursor modes
  let ringClasses = "border border-[#E50914]/80 bg-[#E50914]/5 shadow-[0_0_20px_rgba(229,9,20,0.3)]";
  let ringSizeStyle: React.CSSProperties = {
    width: "36px",
    height: "36px",
    borderRadius: "50%",
  };

  if (hoverState === "hover") {
    ringClasses = "border-2 border-[#FF2D2D] bg-[#E50914]/20 shadow-[0_0_25px_rgba(229,9,20,0.6)] scale-110";
    ringSizeStyle = {
      width: "50px",
      height: "50px",
      borderRadius: "50%",
    };
  } else if (hoverState === "card") {
    // Futuristic target locator reticle for card hovers
    ringClasses = "border-2 border-dashed border-[#E50914] bg-[#E50914]/15 shadow-[0_0_40px_rgba(229,9,20,0.8)] backdrop-blur-[1.5px]";
    ringSizeStyle = {
      width: "80px",
      height: "80px",
      borderRadius: "50%",
    };
  }

  return (
    <>
      {/* 1. Precise Center Dot */}
      <div
        className="fixed pointer-events-none z-[9999] hidden md:block"
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
          transform: "translate(-50%, -50%)",
          transition: "transform 0.1s ease",
        }}
      >
        <div className={`w-2.5 h-2.5 rounded-full transition-transform duration-300 ${hoverState !== "none" ? "bg-[#FF2D2D] scale-150 shadow-[0_0_12px_#E50914]" : "bg-[#E50914]"}`} />
      </div>

      {/* 2. Outer Smooth Halo / Trailing Ring */}
      <div
        className={`fixed pointer-events-none z-[9998] hidden md:flex items-center justify-center transition-all duration-300 ease-out ${ringClasses}`}
        style={{
          left: `${ringPosition.x}px`,
          top: `${ringPosition.y}px`,
          transform: "translate(-50%, -50%)",
          ...ringSizeStyle,
        }}
      >
        {/* Spinning reticle details when hovering over cards */}
        {hoverState === "card" && (
          <div className="absolute inset-0 w-full h-full animate-spin [animation-duration:12s] pointer-events-none">
            {/* Ticks */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[2px] h-2.5 bg-[#FF2D2D]" />
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[2px] h-2.5 bg-[#FF2D2D]" />
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-2.5 h-[2px] bg-[#FF2D2D]" />
            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2.5 h-[2px] bg-[#FF2D2D]" />
          </div>
        )}
      </div>
    </>
  );
}
