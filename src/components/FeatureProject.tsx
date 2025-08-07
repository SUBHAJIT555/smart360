import { motion } from "framer-motion";
import CustomButton from "./ui/CustomButton";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Link } from "react-router";

import project1 from "../assets/projectimages/Project-1.webp";
import project2 from "../assets/projectimages/Project-2.webp";
import project3 from "../assets/projectimages/Project-3.webp";
import project4 from "../assets/projectimages/Project-4.webp";
import project5 from "../assets/projectimages/Project-5.webp";
import project6 from "../assets/projectimages/Project-6.webp";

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
          Discover our comprehensive portfolio of professional services, featuring cutting-edge web and app development, seamless event management solutions, expert financial advisory services, strategic digital marketing campaigns, and high-quality printing services. Each project showcases our dedication to excellence and our ability to deliver transformative results that help businesses thrive in today's competitive landscape.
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
                Interactive Kiosk
              </h2>
            </div>
            <div className="cardcontainer relative w-full h-[50vh] md:h-[75vh] overflow-hidden rounded-xl group hover:scale-95 transition-all duration-300">
              <img
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                src={project1}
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
                Interactive AI Photo Booth: Capture, Transform & Share! Take
                your photo, swap with custom avatars, download via QR code or
                print in HD
              </motion.h2>
            </div>
            <p className="text-xl text-[#03534c] mt-4 md:hidden">
              Interactive AI Photo Booth: Capture, Transform & Share! Take your
              photo, swap with custom avatars, download via QR code or print in
              HD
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
                Retina-Ready Website
              </h2>
            </div>
            <div className="cardcontainer relative w-full h-[50vh] md:h-[75vh] overflow-hidden rounded-xl group hover:scale-95 transition-all duration-300">
              <img
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                src={project2}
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
                Real-time Stock Trading & Learning Platform: Live Market Data,
                Interactive Charts, Expert Analysis & Educational Resources
              </motion.h2>
            </div>
            <p className="text-lg text-[#03534c] mt-4 md:hidden">
              Real-time Stock Trading & Learning Platform: Live Market Data,
              Interactive Charts, Expert Analysis & Educational Resources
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
                Print & Marketing
              </h2>
            </div>
            <div className="cardcontainer relative w-full h-[50vh] md:h-[75vh] overflow-hidden rounded-xl group hover:scale-95 transition-all duration-300">
              <img
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                src={project3}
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
                Professional Screen Printing Services: Custom Designs, Bulk
                Orders & Quality Merchandise
              </motion.h2>
            </div>
            <p className="text-lg text-[#03534c] mt-4 md:hidden">
              Professional Screen Printing Services: Custom Designs, Bulk Orders
              & Quality Merchandise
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
                Event Management
              </h2>
            </div>
            <div className="cardcontainer relative w-full h-[50vh] md:h-[75vh] overflow-hidden rounded-xl group hover:scale-95 transition-all duration-300">
              <img
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                src={project4}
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
                Event Management, LED Screen Rentals, Audio Visual Solutions and
                Professional Event Production Services
              </motion.h2>
            </div>
            <p className="text-lg text-[#03534c] mt-4 md:hidden">
              Event Management, LED Screen Rentals, Audio Visual Solutions and
              Professional Event Production Services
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
                Audio Visual
              </h2>
            </div>
            <div className="cardcontainer relative w-full h-[50vh] md:h-[75vh] overflow-hidden rounded-xl group hover:scale-95 transition-all duration-300">
              <img
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                src={project5}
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
                Event Management, LED Screen Rentals, Audio Visual Solutions and
                Professional Event Production Services
              </motion.h2>
            </div>
            <p className="text-lg text-[#03534c] mt-4 md:hidden">
              Event Management, LED Screen Rentals, Audio Visual Solutions and
              Professional Event Production Services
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
                Modern App
              </h2>
            </div>
            <div className="cardcontainer relative w-full h-[50vh] md:h-[75vh] overflow-hidden rounded-xl group hover:scale-95 transition-all duration-300">
              <img
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                src={project6}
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
                Creative AI-Powered Wallpaper Generator App with Downloadable
                Custom Designs
              </motion.h2>
            </div>
            <p className="text-lg text-[#03534c] mt-4 md:hidden">
              Creative AI-Powered Wallpaper Generator App with Downloadable
              Custom Designs
            </p>
            <div className="w-full h-[1px] bg-[#0AA79A] mt-8 md:hidden"></div>
          </motion.div>
        </div>
      </div>

      <div className="w-full flex justify-center items-center mt-10">
        <Link to="/contact-us">
          <CustomButton
            className="h-[50px] w-fit bg-[#03534c]! text-[#aef6c7]! text-base md:text-xl!"
            text="Contact Us Now For More Details"
          />
        </Link>
      </div>
    </div>
  );
};

export default FeatureProject;
