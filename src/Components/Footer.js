import React, { useEffect, useRef, useState } from "react";
import "./Footer.css";

const sections = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
];

const contacts = [
  {
    label: "Email",
    href: "mailto:ayushtivary92@gmail.com",
    icon: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </>
    ),
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/ayush-tiwary-6783681b6",
    icon: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="3" />
        <path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7" />
      </>
    ),
  },
  {
    label: "GitHub",
    href: "https://github.com/ayushtivary",
    icon: (
      <path d="M9 19c-4 1.5-4-2-6-2m12 4v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1-.3-3.4 1.3a11.6 11.6 0 0 0-6 0C6.8 3.2 5.8 3.5 5.8 3.5a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4.4 10c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" />
    ),
  },
];

// The page scrolls inside the Body container, not the window, so find the
// nearest ancestor that actually scrolls and scroll that instead.
const getScrollParent = (node) => {
  let el = node.parentElement;
  while (el) {
    if (/(auto|scroll)/.test(getComputedStyle(el).overflowY)) return el;
    el = el.parentElement;
  }
  return window;
};

const scrollTo = (id) => {
  const target = document.getElementById(id);
  if (!target) return;
  const container = getScrollParent(target);
  // Desktop stage panels all sit in one fixed spot, so jump by screen instead
  const stageIndex = target.dataset.stageIndex;
  if (stageIndex !== undefined && container !== window) {
    container.scrollTo({ top: Number(stageIndex) * window.innerHeight, behavior: "smooth" });
    return;
  }
  const OFFSET = 40; // breathing room above the section heading
  if (container === window) {
    const top = target.getBoundingClientRect().top + window.scrollY - OFFSET;
    window.scrollTo({ top, behavior: "smooth" });
  } else {
    const top =
      target.getBoundingClientRect().top -
      container.getBoundingClientRect().top +
      container.scrollTop -
      OFFSET;
    container.scrollTo({ top, behavior: "smooth" });
  }
};

const Footer = () => {
  const wrapRef = useRef(null);
  const [isIn, setIsIn] = useState(false);

  // Play the reveal once, the first time the footer is on screen
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsIn(true);
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Phones: plain text links at the end of the page.
  // Desktop: a floating dock on the right edge with a thin line, section dots and contact icons.
  return (
    <footer
      data-no-particles
      ref={wrapRef}
      className={`footer-3d static md:fixed md:right-6 md:top-1/2 md:-translate-y-1/2 md:z-30 w-full md:w-auto text-slate-200 border-t border-cyan-400/15 md:border-0 ${isIn ? "is-in" : ""}`}
    >
      <div className="footer-3d__rule md:hidden" />
      <div className="footer-3d__inner">
        <div className="footer-3d__col w-11/12 mx-auto flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-3 md:w-auto md:flex-col md:gap-7 md:py-0">
          {/* Section navigation */}
          <nav
            className="flex flex-wrap items-center gap-x-5 gap-y-1 text-xs font-semibold uppercase tracking-wider md:flex-col md:gap-5 md:relative md:before:content-[''] md:before:absolute md:before:top-2 md:before:bottom-2 md:before:right-[6px] md:before:w-px md:before:bg-cyan-400/25"
            aria-label="Footer navigation"
          >
            {sections.map((section) => (
              <button
                key={section.id}
                type="button"
                onClick={() => scrollTo(section.id)}
                aria-label={section.label}
                className="group relative flex items-center md:justify-end hover:text-cyan-300 transition-colors"
              >
                {/* Mobile: text link */}
                <span className="md:hidden">{section.label}</span>
                {/* Desktop: dot with a label that appears on hover */}
                <span className="hidden md:flex items-center">
                  <span className="pointer-events-none absolute right-7 whitespace-nowrap rounded-md border border-cyan-400/30 bg-slate-950/90 px-2.5 py-1 font-mono text-[11px] tracking-widest text-cyan-200 opacity-0 translate-x-2 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100">
                    {section.label}
                  </span>
                  <span className="relative z-10 h-3 w-3 rounded-full border-2 border-cyan-400/60 bg-slate-950 transition-all duration-300 group-hover:scale-125 group-hover:border-cyan-300 group-hover:bg-cyan-300 group-hover:shadow-[0_0_12px_#22d3ee]" />
                </span>
              </button>
            ))}
          </nav>

          {/* Contact */}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-xs md:flex-col md:gap-4">
            {contacts.map((contact) => (
              <a
                key={contact.label}
                href={contact.href}
                target={contact.href.startsWith("mailto") ? undefined : "_blank"}
                rel="noopener noreferrer"
                aria-label={contact.label}
                title={contact.label}
                className="group relative flex items-center hover:text-cyan-300 transition-colors"
              >
                {/* Mobile: text link */}
                <span className="md:hidden">{contact.label}</span>
                {/* Desktop: icon in a small glass circle */}
                <span className="hidden md:flex h-9 w-9 items-center justify-center rounded-full border border-cyan-400/25 bg-slate-950/70 text-slate-300 shadow-[0_0_14px_-4px_rgba(34,211,238,0.5)] transition-all duration-300 group-hover:-translate-y-0.5 group-hover:border-cyan-300 group-hover:text-cyan-300">
                  <svg
                    viewBox="0 0 24 24"
                    className="h-4 w-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    {contact.icon}
                  </svg>
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
