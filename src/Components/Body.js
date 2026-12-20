import React from "react";
import Home from "./Home";
import Experience from "./Experience";
import ParticleBackground from "./ParticleBackground";
import Skills from "./Skills";
import Project from "./Poject";
import Footer from "./Footer";

const Body = () => {
  return (
    <div className="h-screen w-screen bg-slate-950 overflow-x-auto overflow-y-auto scrollbar-hidden">
      <div>
        <ParticleBackground />
      </div>
      <div className="relative z-10">
      <section id="about" className="scroll-mt-10">
        <Home />
      </section>
      <section id="skills" className="scroll-mt-10">
        <Skills />
      </section>
      <section id="experience" className="scroll-mt-10">
        <Experience />
      </section>
      <section id="projects" className="scroll-mt-10">
        <Project />
      </section>
      <Footer />
      </div>
    </div>
  );
};

export default Body;
