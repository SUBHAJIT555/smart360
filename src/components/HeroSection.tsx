import { useRef, useEffect, useState } from "react";
import gsap from "gsap";
import CustomButton from "./ui/CustomButton";
import { Link } from "react-router";

import heroVideo from "../assets/video/smart360 hero video.webm";

import fab from "../assets/companyLogo/Logo-1.webp";
import himalaya from "../assets/companyLogo/Logo-2.webp";
import talabat from "../assets/companyLogo/Logo-3.webp";
import rit from "../assets/companyLogo/Logo-4.webp";
import careem from "../assets/companyLogo/Logo-5.webp";

import heroSmallImage from "../assets/hero/HeroSecSmallImage.webp";

const HeroSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const eyeOpeningRef = useRef<HTMLSpanElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const [showImage, setShowImage] = useState(false);

  useEffect(() => {
    if (containerRef.current && eyeOpeningRef.current) {
      // Animate the whole block in from below
      gsap.fromTo(
        containerRef.current,
        { y: 80, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
          onComplete: () => {
            // Animate 'EYE-OPENING' to the right
            gsap.to(eyeOpeningRef.current, {
              x: 55,
              duration: 0.7,
              ease: "power3.inOut",
              onStart: () => setShowImage(true),
            });
          },
        }
      );
    }
  }, []);

  useEffect(() => {
    if (showImage && imageRef.current) {
      gsap.fromTo(
        imageRef.current,
        { opacity: 0, x: -40 },
        { opacity: 1, x: 0, duration: 0.7, ease: "power3.inOut" }
      );
    }
  }, [showImage]);

  return (
    <div>
      <section className="h-screen flex items-center relative overflow-hidden">
        {/* Background video */}
        <video
          src={heroVideo} // Replace with your video URL
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover z-0 blur-sm"
        />
        {/* Optional: dark overlay for readability */}
        <div className="absolute inset-0 z-10 bg-gradient-to-t from-black/10 via-black/20 to-black/70"></div>
        {/* Foreground content */}
        <div
          ref={containerRef}
          className="pl-8 md:pl-24 pt-12 flex flex-col gap-2 flex-1 relative z-20"
        >
          <h2 className="text-2xl md:text-3xl font-thin tracking-tighter text-[#fff]">
            Welcome to Smart 360
          </h2>
          <h1 className="text-3xl md:text-5xl lg:text-8xl font-black leading-none text-[#03534c] tracking-tight [-webkit-text-stroke:0.5px_#e1e1e1]">
            WE CRAFT
          </h1>
          <div className="flex items-center -space-x-8 min-h-[3rem] md:min-h-[6rem] w-full">
            <img
              ref={imageRef}
              src={heroSmallImage}
              alt="Creative team working together"
              className={`w-24 h-12 md:w-34 md:h-18 rounded-lg object-cover shadow-lg  ${
                showImage ? "" : "opacity-0"
              }`}
            />
            <span
              ref={eyeOpeningRef}
              className="text-3xl md:text-5xl lg:text-8xl left-10 font-black leading-none text-[#03534c] tracking-tight whitespace-nowrap [-webkit-text-stroke:0.5px_#e1e1e1]"
              style={{ minWidth: "min-content" }}
            >
              IMMERSIVE
            </span>
          </div>
          <h1 className="text-3xl md:text-5xl lg:text-8xl font-black leading-none text-[#03534c] tracking-tight [-webkit-text-stroke:0.5px_#e1e1e1]">
            EXPERIENCES
          </h1>
          <Link to="/contact-us">
            <CustomButton
              className="h-[50px] w-fit bg-[#03534c]! text-[#AEF6C7]!"
              text="Get Started With Us"
            />
          </Link>
        </div>
      </section>
      <div className="h-px w-full bg-zinc-400 mb-7"></div>
      <section className="py-12 px-8 md:px-24">
        <h2 className="text-5xl font-thin tracking-tighter text-[#03534c] mb-8">
          Companies we work with
        </h2>
        <div className="overflow-hidden w-full">
          <div className="marquee flex gap-16">
            {/* One set of logos, duplicated for seamless loop */}
            {[1, 2, 3, 4, 5].map((_, i) => (
              <div className="flex gap-16 items-center" key={i}>
                <img
                  src={fab}
                  alt="FAB"
                  className="h-20 object-contain  transition-opacity"
                />
                <img
                  src={himalaya}
                  alt="Himalaya"
                  className="h-20 object-contain transition-opacity"
                />
                <img
                  src={talabat}
                  alt="Talabat"
                  className="h-20 object-contain transition-opacity"
                />
                <img
                  src={rit}
                  alt="RIT"
                  className="h-20 object-contain transition-opacity"
                />
                <img
                  src={careem}
                  alt="Careem"
                  className="h-20 object-contain transition-opacity"
                />
              </div>
            ))}
          </div>
        </div>
        <style>{`
          .marquee {
            width: max-content;
            min-width: 100%;
            animation: marquee 15s linear infinite;
          }
          @keyframes marquee {
            100% { transform: translateX(0); }
            0% { transform: translateX(-50%); }
          }
          .marquee:hover {
            animation-play-state: paused;
          }
        `}</style>
      </section>
    </div>
  );
};

export default HeroSection;
