import React, { useRef, useState } from "react";

// Cover-flow style stack for phones: swipe or use the arrows to move between
// projects, and tap the front card to flip it and read the details.
const MobileProjects = ({ projects }) => {
  const [active, setActive] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const startX = useRef(null);
  const swiped = useRef(false);
  const last = projects.length - 1;

  const goTo = (index) => {
    const next = Math.max(0, Math.min(last, index));
    setActive(next);
    setFlipped(false);
  };

  const onPointerDown = (event) => {
    startX.current = event.clientX;
    swiped.current = false;
  };

  const onPointerUp = (event) => {
    if (startX.current === null) return;
    const dx = event.clientX - startX.current;
    startX.current = null;
    if (Math.abs(dx) > 40) {
      swiped.current = true; // ignore the click that follows a swipe
      goTo(active + (dx < 0 ? 1 : -1));
    }
  };

  const handleCardClick = (index) => {
    if (swiped.current) return;
    if (index === active) {
      setFlipped((f) => !f);
    } else {
      goTo(index);
    }
  };

  const counter = `${String(active + 1).padStart(2, "0")} / ${String(
    projects.length
  ).padStart(2, "0")}`;

  return (
    <div className="select-none">
      <div
        className="relative h-[26rem] w-full touch-pan-y"
        style={{ perspective: "1000px" }}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
      >
        {projects.map((project, index) => {
          const offset = index - active;
          const abs = Math.abs(offset);
          const isActive = offset === 0;
          return (
            <div
              key={project.title}
              className="absolute left-1/2 top-0 h-full w-[72%] -ml-[36%] transition-all duration-700 ease-[cubic-bezier(.34,1.4,.64,1)]"
              style={{
                transform: `translateX(${offset * 62}%) translateZ(${-abs * 260}px) rotateY(${-offset * 38}deg) scale(${1 - abs * 0.14})`,
                opacity: abs > 2 ? 0 : 1 - abs * 0.25,
                zIndex: 10 - abs,
                pointerEvents: abs > 2 ? "none" : "auto",
              }}
              onClick={() => handleCardClick(index)}
            >
              <div
                role="button"
                tabIndex={isActive ? 0 : -1}
                aria-label={`${project.title}. ${
                  isActive ? "Tap to flip for details" : "Tap to bring to front"
                }`}
                className={`flip-card h-full ${isActive ? "float-card" : ""} ${
                  isActive && flipped ? "is-flipped" : ""
                }`}
              >
                <div className="flip-inner">
                  <div className="flip-face sheen flex flex-col justify-center gap-4 p-6 cover-face border border-cyan-400/30">
                    <span className="font-mono text-xs text-cyan-300/80">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h2 className="text-xl font-semibold leading-snug tracking-tight text-white">
                      {project.title}
                    </h2>
                    <span className="text-xs uppercase tracking-widest text-cyan-300/80">
                      Tap to read more
                    </span>
                  </div>
                  <div className="flip-face flip-face--back cover-face overflow-y-auto flex items-center p-6 border border-cyan-400/40">
                    <p className="text-sm leading-relaxed text-slate-300">
                      {project.description}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Glow on the floor under the stack */}
      <div className="-mt-2 mx-auto h-6 w-3/4 rounded-full bg-cyan-400/25 blur-xl" />

      <div className="mt-4 flex items-center justify-center gap-3">
        <button
          type="button"
          className="carousel-btn"
          onClick={() => goTo(active - 1)}
          disabled={active === 0}
          aria-label="Previous project"
        >
          &#8249;
        </button>
        <div className="carousel-dots">
          {projects.map((project, index) => (
            <button
              key={project.title}
              type="button"
              className={`carousel-dot ${index === active ? "is-active" : ""}`}
              onClick={() => goTo(index)}
              aria-label={`Show ${project.title}`}
            />
          ))}
        </div>
        <button
          type="button"
          className="carousel-btn"
          onClick={() => goTo(active + 1)}
          disabled={active === last}
          aria-label="Next project"
        >
          &#8250;
        </button>
      </div>
      <p className="mt-3 text-center font-mono text-xs text-cyan-300/80">
        {counter}
      </p>
    </div>
  );
};

export default MobileProjects;
