import React from "react";
import { about } from "../Utils/constants";
import img from "../Assests/photo_linkedin.png";
const Home = () => {
  const aboutText = about;

  return (
    <div className="min-h-screen w-full flex justify-center items-center py-20">
      <div className="w-11/12 max-w-4xl">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-cyan-400 via-blue-400 to-cyan-300 bg-clip-text text-transparent mb-3">
            About Me
          </h1>
          <div className="h-1 w-20 bg-gradient-to-r from-cyan-500 to-blue-500 mx-auto rounded-full" />
        </div>

        {/* Content Container */}
        <div className="relative">
          {/* Profile Image */}
          <div className="flex justify-center mb-8">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full blur-xl opacity-30" />
              <img
                className="w-48 h-48 rounded-full object-cover border-2 border-cyan-500/40 relative z-10"
                src={img}
                alt="profile"
              />
            </div>
          </div>

          {/* About Card */}
          <div className="bg-slate-900/50 backdrop-blur-xl border border-cyan-500/20 rounded-2xl p-10 shadow-2xl hover:border-cyan-500/40 transition-all duration-300">
            <p className="text-lg text-gray-200 leading-relaxed text-center font-light tracking-wide">
              {aboutText}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
