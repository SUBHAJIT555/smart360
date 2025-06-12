import { motion } from "framer-motion";
import CustomButton from "./ui/CustomButton";
import { useInView } from "framer-motion";
import { useRef } from "react";

import aiPhotoBooth from "../assets/projectimages/Project-1.webp";
import quartz from "../assets/projectimages/Project-2.webp";

const FeatureProject = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <div className="w-full py-10 md:py-20">
      <div className="w-full px-5 md:px-15 border-b-[1px] border-zinc-700 pb-10 md:pb-15">
        <h3 className="text-2xl md:text-4xl lg:text-6xl font-thin tracking-tighter text-[#03534c]">
          Featured Projects
        </h3>
        <p className="text-xl md:text-2xl lg:text-3xl font-thin text-[#03534c] mt-5">
          Explore our showcase of innovative design solutions, from eye-catching
          print materials to impactful marketing campaigns. Each project
          demonstrates our commitment to creativity, quality, and delivering
          results that exceed expectations. See how we've helped businesses
          transform their ideas into compelling visual stories.
        </p>
      </div>
      <div className="px-5 md:px-15">
        <div className="cards w-full flex flex-col md:flex-row gap-5 md:gap-15 mt-5 md:mt-10">
          {/* container one  */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
            transition={{ duration: 0.5 }}
            className="w-full md:w-1/2"
          >
            <div className="flex items-baseline gap-2">
              <div className="h-3 w-3 bg-[#03534c] rounded-full"></div>
              <h2 className="text-2xl md:text-3xl font-normal text-[#03534c] mb-4">
                Project 1
              </h2>
            </div>
            <div className="cardcontainer relative w-full h-[50vh] md:h-[75vh] overflow-hidden rounded-xl group hover:scale-95 transition-all duration-300">
              <img
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                src="https://images.pexels.com/photos/30675194/pexels-photo-30675194/free-photo-of-creative-watercolor-art-workspace-with-supplies.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
                alt=""
              />
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 hidden md:block"></div>
              <motion.h2
                className="px-5 absolute inset-0 items-center justify-center text-4xl md:text-6xl font-thin text-[#e1e1e1] tracking-tighter text-center hidden md:flex"
                initial={{ y: 100, opacity: 0 }}
                whileHover={{ y: 0, opacity: 1 }}
                transition={{
                  type: "spring",
                  stiffness: 100,
                  damping: 15,
                  duration: 0.5,
                }}
              >
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Cumque,
                temporibus?
              </motion.h2>
            </div>
            <p className="text-lg text-[#03534c] mt-4 md:hidden">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Cumque,
              temporibus?
            </p>
            <div className="w-full h-[1px] bg-[#0AA79A] mt-8 md:hidden"></div>
          </motion.div>

          {/* container two  */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="w-full md:w-1/2"
          >
            <div className="flex items-baseline gap-2">
              <div className="h-3 w-3 bg-[#03534c] rounded-full"></div>
              <h2 className="text-2xl md:text-3xl font-normal text-[#03534c] mb-4">
                Project 2
              </h2>
            </div>
            <div className="cardcontainer relative w-full h-[50vh] md:h-[75vh] overflow-hidden rounded-xl group hover:scale-95 transition-all duration-300">
              <img
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                src="https://images.pexels.com/photos/9786024/pexels-photo-9786024.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
                alt=""
              />
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 hidden md:block"></div>
              <motion.h2
                className="px-5 absolute inset-0 items-center justify-center text-4xl md:text-6xl font-thin text-[#e1e1e1] tracking-tighter text-center hidden md:flex"
                initial={{ y: 100, opacity: 0 }}
                whileHover={{ y: 0, opacity: 1 }}
                transition={{
                  type: "spring",
                  stiffness: 100,
                  damping: 15,
                  duration: 0.5,
                }}
              >
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Cumque,
                temporibus?
              </motion.h2>
            </div>
            <p className="text-lg text-[#03534c] mt-4 md:hidden">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Cumque,
              temporibus?
            </p>
            <div className="w-full h-[1px] bg-[#0AA79A] mt-8 md:hidden"></div>
          </motion.div>
        </div>
      </div>

      <div className="px-5 md:px-15">
        <div className="cards w-full flex flex-col md:flex-row gap-5 md:gap-15 mt-5 md:mt-10">
          {/* container one  */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="w-full md:w-1/2"
          >
            <div className="flex items-baseline gap-2">
              <div className="h-3 w-3 bg-[#03534c] rounded-full"></div>
              <h2 className="text-2xl md:text-3xl font-normal text-[#03534c] mb-4">
                Project 3
              </h2>
            </div>
            <div className="cardcontainer relative w-full h-[50vh] md:h-[75vh] overflow-hidden rounded-xl group hover:scale-95 transition-all duration-300">
              <img
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                src={aiPhotoBooth}
                alt=""
              />
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 hidden md:block"></div>
              <motion.h2
                className="px-5 absolute inset-0 items-center justify-center text-4xl md:text-6xl font-thin text-[#e1e1e1] tracking-tighter text-center hidden md:flex"
                initial={{ y: 100, opacity: 0 }}
                whileHover={{ y: 0, opacity: 1 }}
                transition={{
                  type: "spring",
                  stiffness: 100,
                  damping: 15,
                  duration: 0.5,
                }}
              >
                Interactive AI Photo Booth: Scan, Swap, Print & Download Your
                Event Photos
              </motion.h2>
            </div>
            <p className="text-lg text-[#03534c] mt-4 md:hidden">
              Interactive AI Photo Booth: Scan, Swap, Print & Download Your
              Event Photos
            </p>
            <div className="w-full h-[1px] bg-[#0AA79A] mt-8 md:hidden"></div>
          </motion.div>

          {/* container two  */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="w-full md:w-1/2"
          >
            <div className="flex items-baseline gap-2">
              <div className="h-3 w-3 bg-[#03534c] rounded-full"></div>
              <h2 className="text-2xl md:text-3xl font-normal text-[#03534c] mb-4">
                Project 4
              </h2>
            </div>
            <div className="cardcontainer relative w-full h-[50vh] md:h-[75vh] overflow-hidden rounded-xl group hover:scale-95 transition-all duration-300">
              <img
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                src={quartz}
                alt="quartz project"
              />
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 hidden md:block"></div>
              <motion.h2
                className="px-5 absolute inset-0 items-center justify-center text-4xl md:text-6xl font-thin text-[#e1e1e1] tracking-tighter text-center hidden md:flex"
                initial={{ y: 100, opacity: 0 }}
                whileHover={{ y: 0, opacity: 1 }}
                transition={{
                  type: "spring",
                  stiffness: 100,
                  damping: 15,
                  duration: 0.5,
                }}
              >
                Real-time Stock Trading Platform with Dynamic Market Indicators
                and Interactive Charts
              </motion.h2>
            </div>
            <p className="text-lg text-[#03534c] mt-4 md:hidden">
              Real-time Stock Trading Platform with Dynamic Market Indicators
              and Interactive Charts
            </p>
            <div className="w-full h-[1px] bg-[#0AA79A] mt-8 md:hidden"></div>
          </motion.div>
        </div>
      </div>
      <div className="w-full flex justify-center items-center mt-10">
        <CustomButton
          className="h-[50px] w-fit bg-[#03534c]! text-[#aef6c7]! text-base md:text-xl!"
          text="Contact Us Now For More Details"
        />
      </div>
    </div>
  );
};

export default FeatureProject;
