import React from "react";

const Image = () => {
  return (
    <>
      <div className="pt-10">
        <div className="shadow-[0_2px_10px_3px_rgba(0,200,200,0.3)] rounded-2xl ">
          <div className="text-white rounded-2xl">
            <img src="image.png" alt="image" className="rounded-2xl" />
          </div>
        </div>
      </div>
    </>
  );
};
export default Image;
