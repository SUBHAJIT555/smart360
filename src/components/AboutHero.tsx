import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import CustomButton from "./ui/CustomButton";
import { Link } from "react-router";

interface AboutHeroProps {
  title: string;
  subtitle: string;
  imageUrl?: string;
}

const AboutHero: React.FC<AboutHeroProps> = ({
  title,
  subtitle,
  imageUrl = "https://images.pexels.com/photos/5011647/pexels-photo-5011647.jpeg",
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <div
      ref={containerRef}
      className="relative h-screen w-full overflow-hidden"
    >
      {/* Background Image with Parallax */}
      <motion.div
        className="absolute inset-0 w-full h-[120%] -top-10"
        style={{ y }}
      >
        <img
          src={imageUrl}
          alt="Hero Background"
          className="w-full h-full object-cover"
        />
        {/* Enhanced Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70" />
      </motion.div>

      {/* Content */}
      <motion.div
        className="relative h-full flex items-center justify-center text-center px-4"
        style={{ opacity }}
      >
        <div className="max-w-4xl space-y-8">
          <motion.div
            className="space-y-4"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-3xl md:text-5xl lg:text-7xl font-bold text-[#aef6c7] leading-tight tracking-tight">
              {title}
            </h1>
            <div className="w-24 h-1 bg-[#aef6c7] mx-auto rounded-full" />
          </motion.div>

          <motion.p
            className="md:text-lg lg:text-xl text-[#aef6c7] font-light max-w-2xl mx-auto leading-relaxed"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {subtitle}
          </motion.p>

          <motion.div
            className="flex justify-center"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <Link to="/contact-us">
              <CustomButton
                className="h-[50px] w-fit bg-[#03534c]! text-[#aef6c7]! md:text-xl!"
                text="Get Started With Us"
              />
            </Link>
          </motion.div>
        </div>
      </motion.div>

      {/* Enhanced Scroll Indicator */}
      <motion.div
        className="absolute bottom-12 left-1/2 transform -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        <div className="flex flex-col items-center space-y-2">
          <span className="text-sm text-[#aef6c7] font-light tracking-wider">
            SCROLL
          </span>
          <div className="w-6 h-10 border-2 border-[#aef6c7]/30 rounded-full flex justify-center">
            <motion.div
              className="w-1 h-3 bg-[#aef6c7] rounded-full mt-2"
              animate={{
                y: [0, 12, 0],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default AboutHero;
