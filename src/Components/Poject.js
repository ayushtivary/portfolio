import React, { useEffect, useRef, useState } from "react";
import {
  cyber,
  agentPortal,
  doctorPayout,
  reelCinema,
  reactFoodApp,
  reactNetflixGpt,
  reactPortfolio,
} from "../Utils/constants";

const projects = [
  { title: "CyberSafe and V2-Connect (2021 - 2024)", description: cyber },
  { title: "Agent Portal (Nov 2025 - Present)", description: agentPortal },
  { title: "Doctor Payout System (Sep 2025 - Nov 2025)", description: doctorPayout },
  { title: "Reel Cinema Booking (2024 - 2025)", description: reelCinema },
  { title: "Food Ordering (2024)", description: reactFoodApp },
  { title: "Netflix Gemini GPT (2024)", description: reactNetflixGpt },
  { title: "Portfolio (2024)", description: reactPortfolio },
];

const COUNT = projects.length;
const STEP = 360 / COUNT; // degrees between cards on the ring
const RADIUS = 340; // px distance of each card from the centre of the ring
const ROTATE_MS = 6000; // time between automatic rotations
const MAX_DOTS = 7; // most dots shown at once, however many projects there are
const STEP_MS = 1000; // time to move one card, so every move runs at the same speed

const mod = (n, m) => ((n % m) + m) % m;

const Project = () => {
  const [rotation, setRotation] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true); // user's play/pause choice
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [inView, setInView] = useState(true);
  const [reduceMotion, setReduceMotion] = useState(false);
  const [resetKey, setResetKey] = useState(0);
  const [duration, setDuration] = useState(STEP_MS); // restarts the timer after a manual move

  const sectionRef = useRef(null);

  const activeIndex = mod(Math.round(-rotation / STEP), COUNT);

  // Turn the carousel by the shortest route to the target card
  const goTo = (target) => {
    const current = activeIndex;
    let diff = mod(target - current, COUNT);
    if (diff > COUNT / 2) diff -= COUNT;
    if (diff === 0) return;
    setDuration(Math.abs(diff) * STEP_MS);
    setRotation((prev) => prev - diff * STEP);
    setResetKey((k) => k + 1);
  };

  const goNext = () => goTo(mod(activeIndex + 1, COUNT));
  const goPrev = () => goTo(mod(activeIndex - 1, COUNT));

  // Respect the user's OS-level "reduce motion" setting
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduceMotion(query.matches);
    const onChange = (event) => setReduceMotion(event.matches);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  // Only rotate while the projects section is on screen
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const autoRotate =
    isPlaying && !isHovered && !isFocused && inView && !reduceMotion;

  useEffect(() => {
    if (!autoRotate) return undefined;
    const id = setInterval(() => {
      setDuration(STEP_MS);
      setRotation((prev) => prev - STEP);
    }, ROTATE_MS);
    return () => clearInterval(id);
  }, [autoRotate, resetKey]);

  const onKeyDown = (event) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      goNext();
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      goPrev();
    }
  };

  // Show a fixed-size window of dots that follows the active project
  const dotCount = Math.min(COUNT, MAX_DOTS);
  const dotStart = Math.min(
    Math.max(activeIndex - Math.floor(dotCount / 2), 0),
    COUNT - dotCount
  );
  const dotIndices = Array.from({ length: dotCount }, (_, i) => dotStart + i);

  const counter = `${String(activeIndex + 1).padStart(2, "0")} / ${String(
    COUNT
  ).padStart(2, "0")}`;

  return (
    <>
      <div className="flex justify-center items-center mt-[10rem]">
        <div className="relative w-8/12 h-auto">
          <div className="-top-[40%] w-full absolute animate-slide-in justify-center items-center text-center mt-3 bg-slate-900 py-3 bg-opacity-80 rounded-full">
            <h1 className="text-cyan-300 font-semibold text-3xl tracking-tight z-10">
              Project Portfolio
            </h1>
          </div>
        </div>
      </div>

      <section
        ref={sectionRef}
        className="carousel-container mt-[10rem] mb-[5rem]"
        aria-roledescription="carousel"
        aria-label="Projects"
        data-no-particles
        tabIndex={0}
        onKeyDown={onKeyDown}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onFocus={() => setIsFocused(true)}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) {
            setIsFocused(false);
          }
        }}
      >
        <div
          className="carousel"
          style={{
            transform: `rotateY(${rotation}deg)`,
            transition: `transform ${duration}ms ease`,
          }}
        >
          {projects.map((project, index) => {
            const isActive = index === activeIndex;
            return (
              <div
                className="carousel__face"
                key={project.title}
                style={{
                  transform: `rotateY(${index * STEP}deg) translateZ(${RADIUS}px)`,
                }}
                onClick={() => !isActive && goTo(index)}
              >
                <div
                  className={`card ${isActive ? "is-active" : ""}`}
                  aria-current={isActive ? "true" : undefined}
                >
                  <h1 className="card-title text-base text-white font-semibold tracking-tight mt-3 pt-3 text-center px-3">
                    {project.title}
                  </h1>
                  <p className="card-description text-sm text-slate-300 leading-relaxed px-8 text-left overflow-y-auto break-words">
                    {project.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="carousel-controls">
          <button
            type="button"
            className="carousel-btn"
            onClick={goPrev}
            aria-label="Previous project"
          >
            &#8249;
          </button>

          <div className="carousel-dots" role="tablist" aria-label="Choose project">
            {dotIndices.map((index) => {
              const project = projects[index];
              return (
              <button
                key={index}
                type="button"
                role="tab"
                aria-selected={index === activeIndex}
                aria-label={`Show ${project.title}`}
                className={`carousel-dot ${
                  index === activeIndex ? "is-active" : ""
                }`}
                onClick={() => goTo(index)}
              />
              );
            })}
          </div>

          <button
            type="button"
            className="carousel-btn"
            onClick={goNext}
            aria-label="Next project"
          >
            &#8250;
          </button>

          <button
            type="button"
            className="carousel-btn carousel-btn--wide"
            onClick={() => setIsPlaying((p) => !p)}
            aria-pressed={!isPlaying}
          >
            {isPlaying ? "Pause" : "Play"}
          </button>

          <span className="carousel-counter" aria-live="polite">
            {counter}
          </span>
        </div>
      </section>
    </>
  );
};

export default Project;
