import React, { useRef, useEffect, useState } from "react";
import FlipCard from "./FlipCard";
import { useTilt } from "../Utils/useTilt";
import "./Skills.css";
import skillLogoMain from "../Assests/Image1.png";
import python from "../Assests/Pyhton.png";
import angular from "../Assests/Angular.png";
import react from "../Assests/React.png";
import git from "../Assests/Git.png";
import aws from "../Assests/Aws.png";
import node from "../Assests/Node.png";
import { angularText } from "../Utils/constants";
import { pythonText } from "../Utils/constants";
import { awstext } from "../Utils/constants";
import { reactText } from "../Utils/constants";
import { gitText } from "../Utils/constants";
import { nodeTextmessage } from "../Utils/constants";

// One skill: an outer wrapper swings in from its side (entrance), and the
// inner card tilts toward the pointer (hover). Reversed cards put the text
// on the left so the logos face the centre image.
const SkillItem = ({ img, alt, title, text, reverse = false, visible, delay }) => {
  const { ref, onPointerMove, onPointerLeave } = useTilt(8);
  const side = reverse ? 1 : -1; // left column swings in from the left, right from the right
  return (
    <div
      className={`skill-enter ${visible ? "is-in" : ""}`}
      style={{
        "--d": `${delay}ms`,
        "--rot": `${side * 60}deg`,
        "--x": `${side * -50}px`,
      }}
    >
      <div
        ref={ref}
        onPointerMove={(event) => {
          onPointerMove(event);
          // Feed the pointer position to the card's spotlight
          const el = ref.current;
          if (!el) return;
          const r = el.getBoundingClientRect();
          el.style.setProperty("--mx", `${event.clientX - r.left}px`);
          el.style.setProperty("--my", `${event.clientY - r.top}px`);
        }}
        onPointerLeave={onPointerLeave}
        style={{ "--bob-d": `${delay * 5}ms` }}
        className={`skill-card skill-card--idle group relative flex items-center gap-4 rounded-2xl border border-cyan-400/10 bg-slate-900/80 p-4 shadow-lg shadow-cyan-950/40 hover:border-cyan-400/40 ${
          reverse ? "flex-row-reverse text-right" : "text-left"
        }`}
      >
        {/* Light effects live in their own clipped layer, so the 3D icon still pops out */}
        <div className="skill-card__fx" aria-hidden="true" />
        <div className="skill-card__icon relative shrink-0">
          <div className="absolute inset-0 rounded-full bg-cyan-400/20 blur-md transition-all duration-300 group-hover:bg-cyan-400/40" />
          <img
            src={img}
            alt={alt}
            className="relative h-14 w-14 lg:h-16 lg:w-16 rounded-full border-2 border-cyan-400/40 bg-slate-950 object-cover"
          />
        </div>
        <div className="min-w-0">
          <p className="font-mono text-[11px] uppercase tracking-widest text-cyan-300 mb-1">
            {title}
          </p>
          <p className="text-slate-200 text-sm lg:text-[15px] leading-snug">{text}</p>
        </div>
      </div>
    </div>
  );
};

const Skills = () => {
  const [leftVisible, setLeftVisible] = useState(false);

  const leftRef = useRef(null);
  const rightRef = useRef(null);
  const [inView, setInView] = useState(false);
  const orbitRef = useRef(null);

  useEffect(() => {
    const leftObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry.isIntersecting) {
          setLeftVisible(true);
          leftObserver.unobserve(entry.target); // Stop observing once it becomes visible
        }
      },
      { threshold: 0.1 }
    );

    const rightObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry.isIntersecting) {
          setInView(true);
          rightObserver.unobserve(entry.target); // Stop observing once it becomes visible
        }
      },
      { threshold: 0.1 }
    );

    if (leftRef.current) {
      leftObserver.observe(leftRef.current);
    }
    if (rightRef.current) {
      rightObserver.observe(rightRef.current);
    }

    return () => {
      leftObserver.disconnect();
      rightObserver.disconnect();
    };
  }, []);

  const skills = [
    { img: angular, alt: "Angular", title: "Angular", text: angularText },
    { img: react, alt: "React", title: "React", text: reactText },
    { img: git, alt: "Git", title: "Git & CI/CD", text: gitText },
    { img: node, alt: "Node.js", title: "Node.js", text: nodeTextmessage },
    { img: aws, alt: "AWS", title: "AWS & DevOps", text: awstext },
    { img: python, alt: "Python", title: "Python", text: pythonText },
  ];
  const leftSkills = skills.slice(0, 3);
  const rightSkills = skills.slice(3);

  return (
    <div className="flex flex-col justify-center items-center space-y-10 md:space-y-12 mt-20 px-4 md:px-0">
      {/* Skills Title */}
      <div
        ref={leftRef}
        className={`transition-transform duration-1000 ease-in-out transform ${
          leftVisible
            ? "translate-x-0 opacity-100"
            : "md:-translate-x-full opacity-0"
        } text-center items-center w-8/12`}
      >
        <div className="relative md:absolute animate-slide-in justify-center items-center text-center w-full mt-3 bg-slate-900 py-3 bg-opacity-35 rounded-full pill-3d">
          <h1 className="text-cyan-300 font-semibold text-2xl md:text-3xl tracking-tight z-10">
            Competencies and Knowledge
          </h1>
        </div>
      </div>

      {/* Desktop: three columns with a 3D hero in the middle; nothing absolutely positioned */}
      <div
        ref={rightRef}
        className="w-full max-w-5xl mx-auto hidden md:flex items-center justify-between gap-8 [perspective:1200px]"
      >
        <div className="flex flex-col gap-6 w-[40%]">
          {leftSkills.map((s, i) => (
            <SkillItem
              key={s.title}
              img={s.img}
              alt={s.alt}
              title={s.title}
              text={s.text}
              reverse
              visible={inView}
              delay={i * 160}
            />
          ))}
        </div>

        {/* Centre hero: two tilted orbit rings around a floating, turning logo */}
        <div className="relative shrink-0 flex items-center justify-center" ref={orbitRef}>
          <div className="absolute w-80 h-80 rounded-full bg-cyan-400/10 blur-3xl" />
          <div className="skill-hero flex items-center justify-center">
            <div className="skill-ring" />
            <div className="skill-ring skill-ring--b" />
            <img
              className="skill-hero__img relative w-40 h-48 lg:w-52 lg:h-60 object-contain"
              src={skillLogoMain}
              alt="Main Skill"
            />
          </div>
        </div>

        <div className="flex flex-col gap-6 w-[40%]">
          {rightSkills.map((s, i) => (
            <SkillItem
              key={s.title}
              img={s.img}
              alt={s.alt}
              title={s.title}
              text={s.text}
              visible={inView}
              delay={i * 160 + 80}
            />
          ))}
        </div>
      </div>

      {/* Mobile skill cards: tap to flip */}
      <div className="md:hidden w-full max-w-md grid grid-cols-1 gap-4">
        {skills.map((skill) => (
          <FlipCard
            key={skill.title}
            icon={skill.img}
            iconAlt={skill.alt}
            title={skill.title}
            back={skill.text}
          />
        ))}
      </div>
    </div>
  );
};

export default Skills;
