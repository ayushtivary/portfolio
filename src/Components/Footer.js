import React from "react";
import { emailId, instaId, linkedinId, Phno } from "../Utils/constants";

const sections = [
  { id: "about", label: "ABOUT" },
  { id: "skills", label: "SKILLS" },
  { id: "experience", label: "EXPERIENCE" },
  { id: "projects", label: "PROJECTS" },
];

const contacts = [
  {
    label: "Email",
    href: "mailto:ayushtivary92@gmail.com",
    text: "ayushtivary92@gmail.com",
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/ayush-tiwary-6783681b6",
    text: "linkedin.com/in/ayush-tiwary-6783681b6",
  },
  {
    label: "GitHub",
    href: "https://github.com/ayushtivary",
    text: "github.com/ayushtivary",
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
  const year = new Date().getFullYear();

  return (
    <footer data-no-particles className="w-full mt-20 bg-slate-900 bg-opacity-60 text-slate-200">
      <div className="w-8/12 mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 py-12">
        {/* Identity */}
        <div className="flex flex-col gap-3">
          <h2 className="text-2xl font-semibold tracking-tight text-cyan-300">Ayush Tiwary</h2>
          <p className="text-sm leading-relaxed text-slate-300">
            Full stack engineer building fast, secure web apps with React,
            Next.js and Node.js.
          </p>
        </div>

        {/* Section navigation */}
        <nav className="flex flex-col gap-2" aria-label="Footer navigation">
          <h3 className="text-sm font-semibold uppercase tracking-widest text-cyan-300 mb-2">Explore</h3>
          {sections.map((section) => (
            <button
              key={section.id}
              type="button"
              onClick={() => scrollTo(section.id)}
              className="text-left w-fit font-semibold hover:text-cyan-300 transition-colors"
            >
              {section.label}
            </button>
          ))}
        </nav>

        {/* Contact */}
        <div className="flex flex-col gap-2">
          <h3 className="text-sm font-semibold uppercase tracking-widest text-cyan-300 mb-2">Contact</h3>
          {contacts.map((contact) => (
            <a
              key={contact.label}
              href={contact.href}
              target={contact.href.startsWith("mailto") ? undefined : "_blank"}
              rel="noopener noreferrer"
              className="break-all hover:text-cyan-300 transition-colors"
            >
              <span className="font-semibold">{contact.label}: </span>
              {contact.text}
            </a>
          ))}
        </div>
      </div>

      <div className="border-t border-slate-400 border-opacity-20">
        <p className="w-8/12 mx-auto py-4 text-sm text-center opacity-70">
          © {year} Ayush Tiwary.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
