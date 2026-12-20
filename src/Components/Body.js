import React, { useEffect, useRef, useState } from "react";
import Home from "./Home";
import Experience from "./Experience";
import ParticleBackground from "./ParticleBackground";
import Skills from "./Skills";
import Project from "./Poject";
import Footer from "./Footer";
import { CursorGlow, ScrollProgress } from "./Effects";
import ThreeDots from "./ThreeDots";

const sections = [
  { id: "about", Component: Home },
  { id: "skills", Component: Skills },
  { id: "experience", Component: Experience },
  { id: "projects", Component: Project },
];
const SECTION_COUNT = sections.length;

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
const smoothstep = (x) => x * x * (3 - 2 * x);

const Body = () => {
  const scrollerRef = useRef(null);
  const floorRef = useRef(null);
  const panelRefs = useRef([]);
  const [desktop, setDesktop] = useState(
    () => window.matchMedia("(min-width: 768px)").matches
  );

  useEffect(() => {
    const query = window.matchMedia("(min-width: 768px)");
    const onChange = (event) => setDesktop(event.matches);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  // Drift the 3D grid floor with scroll
  useEffect(() => {
    let frame = null;
    const onScroll = (event) => {
      if (frame !== null) return;
      frame = requestAnimationFrame(() => {
        frame = null;
        const y =
          event.target && event.target !== document && event.target.scrollTop !== undefined
            ? event.target.scrollTop
            : window.scrollY;
        if (floorRef.current) {
          floorRef.current.style.transform = `translate3d(0, ${(y * 0.25) % 60}px, 0) rotateX(68deg)`;
        }
      });
    };
    document.addEventListener("scroll", onScroll, { capture: true, passive: true });
    return () => {
      document.removeEventListener("scroll", onScroll, { capture: true });
      if (frame !== null) cancelAnimationFrame(frame);
    };
  }, []);

  // Desktop: one fixed stage. Scrolling moves the current section back into
  // depth and brings the next one forward in the same place.
  useEffect(() => {
    if (!desktop) return undefined;
    const scroller = scrollerRef.current;
    if (!scroller) return undefined;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let target = 0; // scroll position in screens
    let current = 0; // eased position actually shown
    let raf = null;

    // One panel is visible at a time: the current one recedes and fades out
    // first, then the next one rises out of depth and fades in. Nothing overlaps.
    const render = (p) => {
      panelRefs.current.forEach((el, i) => {
        if (!el) return;
        const t = p - i; // 0 = this panel is in front, -1 / +1 = before / after
        let opacity;
        let z;
        let tilt;
        let scale;
        if (t <= -1 || t >= 1) {
          opacity = 0;
          z = -400;
          tilt = t <= -1 ? -12 : 12;
          scale = 0.92;
        } else if (t < -0.5) {
          // waiting behind
          opacity = 0;
          z = -400;
          tilt = -12;
          scale = 0.92;
        } else if (t < 0) {
          // arriving: rise out of depth and fade in
          const e = smoothstep((t + 0.5) * 2);
          opacity = e;
          z = -400 * (1 - e);
          tilt = -12 * (1 - e);
          scale = 0.92 + 0.08 * e;
        } else if (t < 0.5) {
          // leaving: recede into depth and fade out
          const e = smoothstep(t * 2);
          opacity = 1 - e;
          z = -400 * e;
          tilt = 12 * e;
          scale = 1 - 0.08 * e;
        } else {
          opacity = 0;
          z = -400;
          tilt = 12;
          scale = 0.92;
        }
        el.style.transform = `translateZ(${z}px) rotateX(${tilt}deg) scale(${scale})`;
        el.style.filter = "none";
        el.style.opacity = String(opacity);
        el.style.pointerEvents = opacity > 0.5 ? "auto" : "none";
      });
    };

    const tick = () => {
      const diff = target - current;
      current += diff * 0.12;
      if (Math.abs(diff) < 0.0005) current = target;
      render(current);
      raf = current !== target ? requestAnimationFrame(tick) : null;
    };

    const onScroll = () => {
      target = clamp(scroller.scrollTop / window.innerHeight, 0, SECTION_COUNT - 1);
      if (reduceMotion) {
        current = target;
        render(current);
      } else if (raf === null) {
        raf = requestAnimationFrame(tick);
      }
    };

    onScroll();
    scroller.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      scroller.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf !== null) cancelAnimationFrame(raf);
    };
  }, [desktop]);

  return (
    <div
      ref={scrollerRef}
      className="h-screen w-full bg-slate-950 overflow-x-hidden overflow-y-auto scrollbar-hidden"
    >
      <ScrollProgress scrollerRef={scrollerRef} />
      <CursorGlow />
      <div className="grid-floor" aria-hidden="true">
        <div ref={floorRef} className="grid-floor__plane" />
      </div>
      <div>
        <ParticleBackground />
      </div>

      {desktop ? (
        // Spacer gives the scroll length; the stage stays on screen while
        // the sections take turns in the same place.
        <div style={{ height: `${SECTION_COUNT * 100}vh` }}>
          <div
            className="sticky top-0 h-screen"
            style={{ perspective: "1400px", transformStyle: "preserve-3d" }}
          >
            {sections.map(({ id, Component }, i) => (
              <div
                key={id}
                id={id}
                data-stage-index={i}
                ref={(el) => (panelRefs.current[i] = el)}
                className="stage-panel absolute inset-0 z-0 flex items-center justify-center"
                style={{ backgroundColor: "#020617" }}
              >
                <ThreeDots count={40} className="-z-10" />
                <div className="relative z-10 w-full">
                  <Component />
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        // Phones: normal scrolling page
        sections.map(({ id, Component }) => (
          <section key={id} id={id} className="scroll-mt-10 relative">
            <ThreeDots count={40} className="-z-10" />
            <div className="relative z-10">
              <Component />
            </div>
          </section>
        ))
      )}

      {/* Direct child of the scroller so the footer can stick to the bottom */}
      <Footer />
    </div>
  );
};

export default Body;
