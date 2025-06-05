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
      <section className="min-h-[70vh] flex items-center">
        <div
          ref={containerRef}
          className="pl-8 md:pl-24 pt-12 flex flex-col gap-2"
        >
          <h2 className="text-3xl font-thin tracking-tighter">
            Welcome to Smart 360
          </h2>
          <h1 className="text-[clamp(2.5rem,8vw,6rem)] font-extrabold leading-none text-secondary tracking-tighter">
            WE CREATE
          </h1>
          <div className="flex items-center -space-x-8 min-h-[6rem] w-full">
            <img
              ref={imageRef}
              src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80"
              alt="dummy"
              className={`w-32 h-20 rounded-lg object-cover shadow-lg ${
                showImage ? "" : "opacity-0"
              }`}
            />
            <span
              ref={eyeOpeningRef}
              className="text-[clamp(2.5rem,8vw,6rem)] font-extrabold leading-none text-secondary tracking-tighter whitespace-nowrap"
              style={{ minWidth: "min-content" }}
            >
              EYE-OPENING
            </span>
          </div>
          <h1 className="text-[clamp(2.5rem,8vw,6rem)] font-extrabold leading-none text-secondary tracking-tighter">
            PRESENTATIONS
          </h1>
          <CustomButton className="h-[50px] w-fit" text="Get Started With Us" />
        </div>
      </section>
      <div className="h-px w-full bg-zinc-400 mb-7"></div>
      <section className="py-12 px-8 md:px-24">
        <h2 className="text-3xl font-thin tracking-tighter text-[#03534c] mb-8">
          Companies we work with
        </h2>
        <div className="overflow-hidden w-full">
          <div className="marquee flex">
            {/* One set of logos, duplicated for seamless loop */}
            {[1, 2, 3, 4, 5].map((_, i) => (
              <div className="flex gap-16 items-center" key={i}>
                <img
                  src="https://placehold.co/200x80?text=COMPANY+1"
                  alt="Company 1"
                  className="h-12 object-contain opacity-60 hover:opacity-100 transition-opacity"
                />
                <img
                  src="https://placehold.co/200x80?text=COMPANY+2"
                  alt="Company 2"
                  className="h-12 object-contain opacity-60 hover:opacity-100 transition-opacity"
                />
                <img
                  src="https://placehold.co/200x80?text=COMPANY+3"
                  alt="Company 3"
                  className="h-12 object-contain opacity-60 hover:opacity-100 transition-opacity"
                />
                <img
                  src="https://placehold.co/200x80?text=COMPANY+4"
                  alt="Company 4"
                  className="h-12 object-contain opacity-60 hover:opacity-100 transition-opacity"
                />
                <img
                  src="https://placehold.co/200x80?text=COMPANY+5"
                  alt="Company 5"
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
            animation: marquee 10s linear infinite;
          }
          @keyframes marquee {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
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
