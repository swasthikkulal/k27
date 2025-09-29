"use client";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { usePathname } from "next/navigation";
import React, { useRef, useState, useEffect } from "react";

const StairAnimation = ({ children }) => {
  const slideref = useRef(null);
  const containerRef = useRef(null);
  const currentPath = usePathname();
  const childrenRef = useRef(null);
  const [isAnimating, setIsAnimating] = useState(false);

  // Store previous path to compare changes
  const previousPathRef = useRef(currentPath);

  useGSAP(() => {
    // Only animate if path has changed and we're not already animating
    if (previousPathRef.current !== currentPath && !isAnimating) {
      setIsAnimating(true);
      previousPathRef.current = currentPath;

      // Reset animation state
      gsap.set(".stair", {
        height: "100%",
        y: "0%",
        clearProps: "all",
      });
      gsap.set(slideref.current, { display: "block" });

      const tl = gsap.timeline({
        onComplete: () => {
          setIsAnimating(false);
        },
      });

      tl.from(slideref.current, {
        display: "block",
        duration: 0.1,
      });

      tl.from(".stair", {
        height: 0,
        stagger: {
          amount: -0.3,
        },
      });

      tl.to(".stair", {
        y: "100%",
        stagger: {
          amount: -0.3,
        },
      });

      tl.to(slideref.current, {
        display: "none",
        duration: 0.1,
      });

      tl.to(".stair", {
        y: "0%",
        immediateRender: false,
      });

      tl.from(
        childrenRef.current,
        {
          duration: 0.8, // Reduced duration for better UX
          opacity: 0,
          y: 20,
          ease: "power2.out",
        },
        "-=0.3"
      ); // Overlap with previous animation
    }
  }, [currentPath, isAnimating]);

  // Optional: Handle initial page load
  useEffect(() => {
    previousPathRef.current = currentPath;
  }, []);

  return (
    <div ref={containerRef}>
      <div ref={slideref} style={{ display: "none" }}>
        <div className="w-full h-screen flex fixed top-0 left-0 z-50 pointer-events-none">
          <div className="stair h-full w-1/5 bg-black"></div>
          <div className="stair h-full w-1/5 bg-black"></div>
          <div className="stair h-full w-1/5 bg-black"></div>
          <div className="stair h-full w-1/5 bg-black"></div>
          <div className="stair h-full w-1/5 bg-black"></div>
        </div>
      </div>
      <div ref={childrenRef}>{children}</div>
    </div>
  );
};

export default StairAnimation;
