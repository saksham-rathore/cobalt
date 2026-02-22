import React from "react";

const Navbar = () => {
  return (
    <div className="flex justify-between items-center h-20 text-white">
      <div id="logo" className="text-2xl">
        <h1>Cobalt</h1>
      </div>
      <div className="flex items-center gap-10">
        <span className="text-neutral-400 hover:text-gray-500 hover:shadow-[0_0_50px_rgba(58,120,230,0.5)] cursor-pointer transition">Blog</span>
        <div className="flex items-center justify-center border border-gray-700 rounded-full w-[170px] h-10 transition-all duration-300 ease-in-out hover:shadow-[0_0_40px_rgba(48,110,220,0.3)] hover:border-gray-400 cursor-pointer shadow-[0_2px_10px_-2px_rgba(0,235,235,0.3)]">
          <button>Join the waitlist</button>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
