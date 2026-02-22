import React from "react";
import { FiArrowDown } from "react-icons/fi";

const Hero = () => {
  return (
    <>
      <div className="text-white text-center mt-40 text-6xl font-bold leading-small mask-b-from-0% mask-b-to-150%">
        Unleash the power of
        <br /> <span className="text-6xl">intuitive finance</span>
      </div>

      <div className="text-white text-center text-[20px] leading-normal pt-5">
        <p className="text-zinc-400">
          Say goodbye to the outdated financial tools. Every small business
          owner,
          <br />
          regardless of the background, can now manage their business like a
          pro.
          <br />
          Simple. Intuitive. And never boring.
        </p>
      </div>

      <div className="flex items-center justify-center mt-5">
        <div className="flex items-center justify-center border border-gray-700 rounded-full w-[170px] h-10 transition-all duration-300 ease-in-out hover:shadow-[0_0_40px_rgba(48,110,220,0.3)] hover:border-gray-400 cursor-pointer text-white shadow-[0_2px_10px_-2px_rgba(0,235,235,0.3)]">
          <button>Join the waitlist</button>
        </div>
      </div>

      <div className="flex justify-center pt-5">
      <button className="flex items-center gap-2 text-white hover:text-gray-400 hover:shadow-[0_0_40px_rgba(48,110,220,0.3)] cursor-pointer transition">
        Learn more
        <FiArrowDown className="text-lg" />
      </button>
      </div>
    </>
  );
};
export default Hero;
