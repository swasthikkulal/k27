import React from "react";
import Video from "./Video";

const HomeHeroText = () => {
  return (
    <div className="font-[font1] pt-5 text-center">
      <div className="text-[9.5vw] uppercase leading-[8vw]">The spark for</div>
      <div className="text-[9.5vw] uppercase leading-[8vw] items-center justify-center flex ">
        all
        <div className="w-[16vw] h-[7vw] rounded-full overflow-hidden">
          <Video />
        </div>
        things
      </div>
      <div className="text-[9.5vw] uppercase leading-[8vw]">creative</div>
    </div>
  );
};

export default HomeHeroText;
