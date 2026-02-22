import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Image from "./components/Image";
import Ui from "./components/Ui";

const App = () => {
  return (
    <div className="mx-auto max-w-[1220px]">
      {/* <div className="absolute bottom-130 left-0 right-0 top-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:70px_70px] [mask-image:radial-gradient(ellipse_80%_40%_at_50%_0%,#000_90%,transparent_110%)]"></div> */}
      <Navbar />
      <Hero />
      <Image />
      <Ui />
    </div>
  );
};

export default App;
