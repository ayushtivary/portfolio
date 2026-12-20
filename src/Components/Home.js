import React, { useEffect, useRef, useState } from "react";
import { about } from "../Utils/constants";
import img from "../Assests/profile.jpeg";
import { useTilt } from "../Utils/useTilt";
import "./Home.css";

// Facts taken from the About text itself
const stats = [
  { to: 4.5, decimals: 1, suffix: "+", label: "Years in full-time engineering" },
  { to: 5, decimals: 0, suffix: "+", label: "Developers mentored" },
];

// Counts from 0 up to `to` once `start` becomes true
const CountUp = ({ to, decimals = 0, suffix = "", start }) => {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!start) return undefined;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setValue(to);
      return undefined;
    }
    let raf;
    const t0 = performance.now();
    const DURATION = 1400;
    const tick = (now) => {
      const p = Math.min((now - t0) / DURATION, 1);
      const eased = 1 - Math.pow(1 - p, 3); // ease-out cubic
      setValue(to * eased);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [start, to]);

  return (
    <>
      {value.toFixed(decimals)}
      {suffix}
    </>
  );
};

const Home = () => {
  const card = useTilt(4); // whole card tilts gently
  const avatar = useTilt(14); // avatar tilts more on hover
  const statsRef = useRef(null);
  const [statsIn, setStatsIn] = useState(false);

  // Start the stat animations the first time the stats scroll into view
  useEffect(() => {
    const el = statsRef.current;
    if (!el) return undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setStatsIn(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="flex flex-col items-center mt-16 md:mt-[18%] px-4 md:px-0">
      {/* Title pill */}
      <div className="relative w-full md:w-8/12 animate-slide-in justify-center items-center text-center bg-slate-900 py-3 bg-opacity-35 rounded-full pill-3d">
        <h1 className="text-cyan-300 font-semibold text-2xl md:text-3xl tracking-tight z-10">
          A Little About Myself
        </h1>
      </div>

      {/* Card: avatar on the left, story and stats on the right */}
      <div
        ref={card.ref}
        onPointerMove={card.onPointerMove}
        onPointerLeave={card.onPointerLeave}
        className="relative w-full md:w-8/12 mt-10 md:mt-14 grid grid-cols-1 md:grid-cols-[auto_1fr] items-center gap-8 md:gap-12 px-6 md:px-12 py-8 md:py-10 bg-slate-900/70 rounded-3xl border border-cyan-400/20 shadow-2xl shadow-cyan-900/30 backdrop-blur-sm transition-transform duration-300 ease-out animate-slide-in [transform-style:preserve-3d]"
      >
        {/* Avatar with a spinning gradient ring */}
        <div className="flex flex-col items-center gap-4">
          <div
            ref={avatar.ref}
            onPointerMove={avatar.onPointerMove}
            onPointerLeave={avatar.onPointerLeave}
            className="relative w-40 h-40 md:w-52 md:h-52 transition-transform duration-300 ease-out"
          >
            <div className="about-ring absolute -inset-1.5 rounded-full" />
            <div className="absolute inset-0 rounded-full bg-slate-900" />
            <img
              className="relative w-full h-full rounded-full object-cover"
              src={img}
              alt="profile"
            />
          </div>
          <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-cyan-300/80">
            Full Stack AI Engineer
          </span>
        </div>

        {/* Story */}
        <div className="flex flex-col gap-6 min-w-0">
          <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-cyan-400/80">
            {"// about me"}
          </span>
          <p className="text-base md:text-lg lg:text-xl leading-relaxed text-slate-300 text-left font-normal break-words">
            {about}
          </p>

          <div ref={statsRef} className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {stats.map((stat, i) => (
              <div
                key={stat.label}
                style={{ transitionDelay: `${i * 200}ms` }}
                className={`rounded-xl border border-cyan-400/15 bg-slate-950/60 px-4 py-3 transition-all duration-700 ease-out hover:border-cyan-400/50 hover:-translate-y-0.5 ${
                  statsIn ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
                }`}
              >
                <p className="text-xl md:text-2xl font-semibold text-cyan-300 tabular-nums">
                  <CountUp to={stat.to} decimals={stat.decimals} suffix={stat.suffix} start={statsIn} />
                </p>
                <p className="text-xs text-slate-400 leading-snug mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
