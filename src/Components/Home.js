import React from "react";
import { about } from "../Utils/constants";
import img from "../Assests/profile.jpeg";
const Home = () => {
  const aboutText = about;

  return (
    <div>
      <div className="flex justify-center items-center mt-[18%] ">
        <div className="relative w-8/12 h-[30rem]">
          <div className="-top-[40%] absolute animate-slide-in justify-center items-center text-center w-full  mt-3 bg-slate-900 py-3 bg-opacity-35 rounded-full">
            <h1 className=" text-cyan-300 font-semibold text-3xl tracking-tight z-10">
              A Little About Myself
            </h1>
          </div>

          {/* Profile section*/}
          <div className="justify-center items-center text-center ">
            <img
              className="w-30 h-40 rounded-full absolute justify-center -top-[20%] left-[42%] z-20 opacity-80"
              src={img}
              alt="profile"
            />
          </div>
          <div className="absolute animate-slide-in inset-0 flex flex-col justify-center items-center px-6 md:px-16 bg-slate-900 bg-opacity-60 shadow-2xl shadow-cyan-900/20 rounded-2xl border border-cyan-400/20 backdrop-blur-sm overflow-scroll">
            {/* About Section */}
            <div className="w-full relative overflow-y-auto break-words">
              <h3 className="text-xl md:text-2xl leading-relaxed text-slate-300 text-left font-normal">
                {aboutText}
              </h3>
            </div>
          </div>
        </div>
      </div>
      <div></div>
    </div>
  );
};

export default Home;
