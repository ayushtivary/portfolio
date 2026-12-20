import React, { useEffect, useRef, useState } from "react";
import { exp } from "../Utils/constants";
import { useTilt } from "../Utils/useTilt";
import geminilogo from "../Assests/Gemini_Logo_2.1acba111.svg";
import "./Experience.css";

// Wrap percentages such as 40% so they can be highlighted
const highlightMetrics = (text) =>
  text.split(/(\d+(?:\.\d+)?\+?%)/g).map((part, i) =>
    /%$/.test(part) ? (
      <span key={i} className="exp-metric">
        {part}
      </span>
    ) : (
      part
    )
  );

const Experience = () => {
  const [titleIn, setTitleIn] = useState(false);
  const [cardIn, setCardIn] = useState(false);
  const titleRef = useRef(null);
  const cardRef = useRef(null);
  const tilt = useTilt(6);

  // Animate each part in the first time it scrolls into view
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          if (entry.target === titleRef.current) setTitleIn(true);
          if (entry.target === cardRef.current) setCardIn(true);
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.15 }
    );
    if (titleRef.current) observer.observe(titleRef.current);
    if (cardRef.current) observer.observe(cardRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div>
      <div className="flex justify-center items-center mt-16 md:mt-0 md:relative md:-top-8 px-4 md:px-0">
        <div className="relative w-full md:w-8/12">
          <div
            ref={titleRef}
            className={`transition-opacity duration-1000 ease-out text-center items-center ${
              titleIn ? "opacity-100" : "opacity-0"
            }`}
          >
            <div className="relative md:absolute md:-top-[40%] w-full animate-slide-in justify-center items-center text-center mt-3 bg-slate-900 py-3 bg-opacity-35 rounded-full pill-3d">
              <h1 className="text-cyan-300 font-semibold text-2xl md:text-3xl tracking-tight z-10">
                Professional Experience
              </h1>
            </div>
          </div>

          {/* Card: folds in from above; the inner card tilts toward the pointer */}
          <div className="justify-center items-center text-center">
            <div ref={cardRef} className={`exp-enter ${cardIn ? "is-in" : ""}`}>
              <div
                ref={tilt.ref}
                onPointerMove={tilt.onPointerMove}
                onPointerLeave={tilt.onPointerLeave}
                className="exp-card relative md:absolute md:-top-[40%] w-full transition-transform duration-300 ease-out animate-slide-in justify-center items-center text-center mt-6 md:mt-[13%] bg-slate-900 bg-opacity-60 rounded-2xl border border-cyan-400/20 backdrop-blur-sm"
              >
                {/* Logo on a light plate so its dark text reads clearly */}
                <div className="exp-logo mx-auto mt-6 w-fit rounded-2xl bg-white/95 px-8 py-4 shadow-[0_0_40px_-10px_rgba(34,211,238,0.6)]">
                  <img className="h-24 md:h-28 w-auto" src={geminilogo} alt="Gemini Solutions logo" />
                </div>

                {/* Date with a pulsing "live" marker */}
                <div className="flex items-center justify-center gap-3 mt-6">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-300 opacity-75" />
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-cyan-300" />
                  </span>
                  <h2 className="text-xl text-cyan-200 font-semibold tracking-wide">
                    Jul 2021 - Present
                  </h2>
                </div>
                <span className="exp-rule block mx-auto mt-3 h-px w-48" />

                <p className="text-base md:text-xl leading-relaxed text-slate-300 p-6 md:p-10 text-left font-normal">
                  {highlightMetrics(exp)}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div></div>
    </div>
  );
};

export default Experience;
