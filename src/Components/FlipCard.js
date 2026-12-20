import React, { useState } from "react";

// A card that flips in 3D when tapped (or activated with Enter / Space)
const FlipCard = ({ icon, iconAlt, title, back }) => {
  const [flipped, setFlipped] = useState(false);
  const toggle = () => setFlipped((f) => !f);

  return (
    <div
      role="button"
      tabIndex={0}
      aria-pressed={flipped}
      onClick={toggle}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          toggle();
        }
      }}
      className={`flip-card h-52 ${flipped ? "is-flipped" : ""}`}
    >
      <div className="flip-inner">
        <div className="flip-face flex flex-col items-center justify-center gap-3 p-4 bg-slate-900/80 border border-cyan-400/30 shadow-[0_0_30px_rgba(34,211,238,0.15)]">
          <img
            src={icon}
            alt={iconAlt}
            className="h-14 w-14 rounded-full border-2 border-cyan-400/50 object-cover"
          />
          <h3 className="text-lg font-semibold text-white">{title}</h3>
          <span className="text-xs uppercase tracking-widest text-cyan-300/80">
            Tap to flip
          </span>
        </div>
        <div className="flip-face flip-face--back overflow-y-auto flex items-center p-5 bg-slate-900/90 border border-cyan-400/40 shadow-[0_0_30px_rgba(34,211,238,0.2)]">
          <p className="text-sm leading-relaxed text-slate-300">{back}</p>
        </div>
      </div>
    </div>
  );
};

export default FlipCard;
