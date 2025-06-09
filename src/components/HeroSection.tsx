import { useRef, useEffect, useState } from "react";
import gsap from "gsap";
import CustomButton from "./ui/CustomButton";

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
              x: 60,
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
          src="https://videos.pexels.com/video-files/18069403/18069403-uhd_2560_1440_24fps.mp4" // Replace with your video URL
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0  w-full h-full object-cover z-0"
        />
        {/* Optional: dark overlay for readability */}
        <div className="absolute inset-0 z-10"></div>
        {/* Foreground content */}
        <div
          ref={containerRef}
          className="pl-8 md:pl-24 pt-12 flex flex-col gap-2 flex-1 relative z-20"
        >
          <h2 className="text-3xl font-thin tracking-tighter text-[#03534c]">
            Welcome to Smart 360
          </h2>
          <h1 className="text-[clamp(2.5rem,8vw,6rem)] font-black leading-none text-[#CDEA68] tracking-tighter [-webkit-text-stroke:0.5px_#03534c]">
            WE CREATE
          </h1>
          <div className="flex items-center -space-x-8 min-h-[6rem] w-full">
            <img
              ref={imageRef}
              src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80"
              alt="dummy"
              className={`w-36 h-20 rounded-lg object-cover shadow-lg ${
                showImage ? "" : "opacity-0"
              }`}
            />
            <span
              ref={eyeOpeningRef}
              className="text-[clamp(2.5rem,8vw,6rem)] left-10 font-black leading-none text-[#CDEA68] tracking-tighter whitespace-nowrap [-webkit-text-stroke:0.5px_#03534c]"
              style={{ minWidth: "min-content" }}
            >
              EYE-OPENING
            </span>
          </div>
          <h1 className="text-[clamp(2.5rem,8vw,6rem)] font-black leading-none text-[#CDEA68] tracking-tighter [-webkit-text-stroke:0.5px_#03534c]">
            PRESENTATIONS
          </h1>
          <CustomButton
            className="h-[50px] w-fit bg-[#03534c]! text-[#CDEA68]!"
            text="Get Started With Us"
          />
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
                  src="https://placehold.co/200x80/03534c/CDEA68?text=FAB"
                  alt="FAB"
                  className="h-12 object-contain opacity-60 hover:opacity-100 transition-opacity"
                />
                <img
                  src="https://placehold.co/200x80/03534c/CDEA68?text=HIMALAYA"
                  alt="Himalaya"
                  className="h-12 object-contain opacity-60 hover:opacity-100 transition-opacity"
                />
                <img
                  src="https://placehold.co/200x80/03534c/CDEA68?text=TALABAT"
                  alt="Talabat"
                  className="h-12 object-contain opacity-60 hover:opacity-100 transition-opacity"
                />
                <img
                  src="https://placehold.co/200x80/03534c/CDEA68?text=RIT"
                  alt="RIT"
                  className="h-12 object-contain opacity-60 hover:opacity-100 transition-opacity"
                />
                <img
                  src="https://placehold.co/200x80/03534c/CDEA68?text=CAREEM"
                  alt="Careem"
                  className="h-12 object-contain opacity-60 hover:opacity-100 transition-opacity"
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
