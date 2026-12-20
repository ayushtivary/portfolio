import React, { useEffect, useRef, useState } from "react";
import MobileProjects from "./MobileProjects";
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
const STEP_MS = 1000; // time to move one card, so every move runs at the same speed
const DRAG_THRESHOLD = 40; // px a drag must travel to change card
const DEG_PER_PX = 0.2; // how far the ring follows the pointer while dragging
const DRAG_START = 20; // px a press must travel before it counts as a drag; smaller moves stay a click

const mod = (n, m) => ((n % m) + m) % m;
const pad = (n) => String(n).padStart(2, "0");

const Project = () => {
  const [rotation, setRotation] = useState(0);
  const [isPlaying] = useState(true); // user's play/pause choice
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [inView, setInView] = useState(true);
  const [reduceMotion, setReduceMotion] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 }); // mouse parallax tilt
  const [dragDeg, setDragDeg] = useState(0); // live rotation while dragging
  const [isDragging, setIsDragging] = useState(false);
  const [resetKey, setResetKey] = useState(0);
  const [duration, setDuration] = useState(STEP_MS); // restarts the timer after a manual move

  const sectionRef = useRef(null);
  const dragRef = useRef({ active: false, startX: 0, lastX: 0 });
  const suppressClickRef = useRef(false); // true right after a drag, so it is not also a click

  const activeIndex = mod(Math.round(-rotation / STEP), COUNT);

  // How far a card is from the front (0 = front, 3 = furthest back)
  const depthOf = (index) => {
    const half = Math.floor(COUNT / 2);
    return Math.abs(mod(index - activeIndex + half, COUNT) - half);
  };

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
    isPlaying && !isHovered && !isFocused && !isDragging && inView && !reduceMotion;

  useEffect(() => {
    if (!autoRotate) return undefined;
    const id = setInterval(() => {
      setDuration(STEP_MS);
      setRotation((prev) => prev - STEP);
    }, ROTATE_MS);
    return () => clearInterval(id);
  }, [autoRotate, resetKey]);

  // Drag / swipe on the ring
  const onPointerDown = (event) => {
    if (event.button !== 0) return;
    dragRef.current = { active: true, startX: event.clientX, lastX: event.clientX };
    suppressClickRef.current = false;
  };

  const onPointerMove = (event) => {
    // Feed the pointer position to the spotlight on whichever card is under it
    const hovered = event.target.closest ? event.target.closest(".card") : null;
    if (hovered) {
      const cr = hovered.getBoundingClientRect();
      hovered.style.setProperty("--mx", `${event.clientX - cr.left}px`);
      hovered.style.setProperty("--my", `${event.clientY - cr.top}px`);
    }
    const r = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - r.left) / r.width - 0.5;
    const y = (event.clientY - r.top) / r.height - 0.5;
    setTilt({ x: x * 14, y: -y * 10 });

    const drag = dragRef.current;
    if (!drag.active) return;
    drag.lastX = event.clientX;
    const dx = event.clientX - drag.startX;
    if (Math.abs(dx) > DRAG_START) {
      if (!isDragging) setIsDragging(true);
      setDragDeg(dx * DEG_PER_PX);
    }
  };

  const endDrag = () => {
    const drag = dragRef.current;
    if (!drag.active) return;
    drag.active = false;
    if (isDragging) {
      suppressClickRef.current = true;
      const dx = drag.lastX - drag.startX;
      setIsDragging(false);
      setDragDeg(0);
      if (Math.abs(dx) > DRAG_THRESHOLD) {
        if (dx < 0) goNext();
        else goPrev();
      }
    }
  };

  const onKeyDown = (event) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      goNext();
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      goPrev();
    }
  };

  const navBtn =
    "w-11 h-11 rounded-full border border-cyan-400/40 bg-slate-900/70 text-cyan-300 text-xl leading-none flex items-center justify-center shadow-lg shadow-cyan-900/30 hover:bg-cyan-400/20 hover:border-cyan-300 hover:scale-110 active:scale-95 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300";

  return (
    <>
      <div className="flex justify-center items-center mt-20 md:mt-[10rem] px-4 md:px-0">
        <div className="relative w-full md:w-8/12 h-auto">
          <div className="relative md:absolute md:-top-[40%] w-full animate-slide-in justify-center items-center text-center mt-3 bg-slate-900 py-3 bg-opacity-80 rounded-full pill-3d">
            <h1 className="text-cyan-300 font-semibold text-2xl md:text-3xl tracking-tight z-10">
              Project Portfolio
            </h1>
          </div>
        </div>
      </div>

      <div className="hidden md:block">
        <section
          ref={sectionRef}
          className="carousel-container mt-[10rem] mb-[5rem] select-none"
          aria-roledescription="carousel"
          aria-label="Projects"
          data-no-particles
          tabIndex={0}
          onKeyDown={onKeyDown}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => {
            setIsHovered(false);
            setTilt({ x: 0, y: 0 });
            endDrag();
          }}
          onMouseMove={onPointerMove}
          onPointerDown={onPointerDown}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onFocus={() => setIsFocused(true)}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) {
              setIsFocused(false);
            }
          }}
        >
          <div
            style={{
              transform: `rotateX(${tilt.y}deg) rotateY(${tilt.x}deg)`,
              transformStyle: "preserve-3d",
              transition: "transform 0.6s ease-out",
            }}
          >
            <div
              className="carousel"
              style={{
                transform: `rotateY(${rotation + dragDeg}deg)`,
                transition: isDragging
                  ? "none"
                  : `transform ${duration}ms cubic-bezier(0.22, 1, 0.36, 1)`,
                cursor: isDragging ? "grabbing" : "grab",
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
                      opacity: 1 - depthOf(index) * 0.2,
                      filter: `blur(${depthOf(index) * 1.2}px)`,
                    }}
                    onClick={() => {
                      if (suppressClickRef.current) {
                        suppressClickRef.current = false;
                        return;
                      }
                      if (!isActive) goTo(index);
                    }}
                  >
                    <div
                      className={`card ${isActive ? "is-active" : ""}`}
                      aria-current={isActive ? "true" : undefined}
                    >
                      <span className="mt-4 font-mono text-[11px] tracking-[0.25em] text-cyan-300/80">
                        PROJECT {pad(index + 1)}
                      </span>
                      <div className="mt-2 h-1 w-14 rounded-full bg-gradient-to-r from-cyan-400 to-sky-500" />
                      <h1 className="card-title text-base text-white font-semibold tracking-tight mt-4 text-center px-3">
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
          </div>

          {/* Controls live in normal 2D layout below the ring, so they always receive clicks */}
          <div className="relative z-20 flex items-center gap-6 mt-6">
            <button
              type="button"
              className={navBtn}
              onClick={goPrev}
              aria-label="Previous project"
            >
              ‹
            </button>
            <span className="font-mono text-xs tracking-[0.3em] text-cyan-300 min-w-[4.5rem] text-center">
              {pad(activeIndex + 1)} / {pad(COUNT)}
            </span>
            <button
              type="button"
              className={navBtn}
              onClick={goNext}
              aria-label="Next project"
            >
              ›
            </button>
          </div>

          <div className="carousel-floor" aria-hidden="true" />
        </section>
      </div>

      {/* Mobile project stack: swipe, tap to flip */}
      <div className="md:hidden mt-12 mb-16 px-2">
        <MobileProjects projects={projects} />
      </div>
    </>
  );
};

export default Project;
