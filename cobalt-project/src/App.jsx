import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Image from "./components/Image";

const App = () => {
  return (
    <>
    <div className="mx-auto max-w-[1220px]">
      <Navbar />
      <Hero />
      <Image />
    </div>
    </>
  );
};

export default App;
