import Link from "next/link";
import React from "react";

const HomeBottomText = () => {
  return (
    <div className="font-[font2] flex justify-center items-center gap-5 pb-3">
      <Link
        href="./projects"
        className="text-[6.5vw] hover:border-[#D3FD50] hover:text-[#D3FD50] uppercase border-3 rounded-full py-2 px-5 leading-[6vw]"
      >
        Project
      </Link>
      <Link
        href="./agence"
        className="text-[6.5vw] hover:border-[#D3FD50] hover:text-[#D3FD50] uppercase border-3 rounded-full py-2 px-5 leading-[6vw]"
      >
        Agence
      </Link>
    </div>
  );
};

export default HomeBottomText;
