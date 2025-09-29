import HomeBottomText from "@/home/HomeBottomText";
import HomeHeroText from "@/home/HomeHeroText";
import Video from "@/home/Video";
import React from "react";

const Home = () => {
  return (
    <div>
      <div className="h-screen w-screen fixed">
        <Video />
      </div>
      <div className="w-screen h-screen relative flex flex-col justify-between">
        <HomeHeroText />
        <HomeBottomText />
      </div>
    </div>
  );
};

export default Home;
