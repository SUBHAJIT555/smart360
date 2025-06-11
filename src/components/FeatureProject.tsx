import { motion } from "framer-motion";
import CustomButton from "./ui/CustomButton";

const FeatureProject = () => {
  return (
    <div className="w-full py-10 md:py-20">
      <div className="w-full px-5 md:px-15 border-b-[1px] border-zinc-700 pb-10 md:pb-15">
        <h3 className="text-4xl md:text-6xl font-thin tracking-tighter text-[#03534c]">
          Featured Projects
        </h3>
        <p className="text-3xl font-thin text-[#03534c] mt-5">
          Explore our showcase of innovative design solutions, from eye-catching print materials to impactful marketing campaigns. Each project demonstrates our commitment to creativity, quality, and delivering results that exceed expectations. See how we've helped businesses transform their ideas into compelling visual stories.
        </p>
      </div>
      <div className="px-5 md:px-15">
        <div className="cards w-full flex flex-col md:flex-row gap-5 md:gap-15 mt-5 md:mt-10">
          {/* container one  */}
          <div className="w-full md:w-1/2">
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
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <motion.h2
                className="absolute inset-0 flex items-center justify-center text-4xl md:text-6xl font-normal text-[#aef6c7] tracking-tighter text-center"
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
          </div>

          {/* container two  */}
          <div className="w-full md:w-1/2">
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
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <motion.h2
                className="absolute inset-0 flex items-center justify-center text-4xl md:text-6xl font-normal text-[#aef6c7] tracking-tighter text-center"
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
          </div>
        </div>
      </div>

      <div className="px-5 md:px-15">
        <div className="cards w-full flex flex-col md:flex-row gap-5 md:gap-15 mt-5 md:mt-10">
          {/* container one  */}
          <div className="w-full md:w-1/2">
            <div className="flex items-baseline gap-2">
              <div className="h-3 w-3 bg-[#03534c] rounded-full"></div>
              <h2 className="text-2xl md:text-3xl font-normal text-[#03534c] mb-4">
                Project 3
              </h2>
            </div>
            <div className="cardcontainer relative w-full h-[50vh] md:h-[75vh] overflow-hidden rounded-xl group hover:scale-95 transition-all duration-300">
              <img
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                src="https://images.pexels.com/photos/30675194/pexels-photo-30675194/free-photo-of-creative-watercolor-art-workspace-with-supplies.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
                alt=""
              />
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <motion.h2
                className="absolute inset-0 flex items-center justify-center text-4xl md:text-6xl font-normal text-[#aef6c7] tracking-tighter text-center"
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
          </div>

          {/* container two  */}
          <div className="w-full md:w-1/2">
            <div className="flex items-baseline gap-2">
              <div className="h-3 w-3 bg-[#03534c] rounded-full"></div>
              <h2 className="text-2xl md:text-3xl font-normal text-[#03534c] mb-4">
                Project 4
              </h2>
            </div>
            <div className="cardcontainer relative w-full h-[50vh] md:h-[75vh] overflow-hidden rounded-xl group hover:scale-95 transition-all duration-300">
              <img
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                src="https://images.pexels.com/photos/9786024/pexels-photo-9786024.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
                alt=""
              />
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <motion.h2
                className="absolute inset-0 flex items-center justify-center text-4xl md:text-6xl font-normal text-[#aef6c7] tracking-tighter text-center"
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
          </div>
        </div>
      </div>
      <div className="w-full flex justify-center items-center mt-10">
        <CustomButton
          className="h-[50px] w-fit bg-[#03534c]! text-[#aef6c7]! text-xl!"
          text="Contact Us Now For More Details"
        />
      </div>
    </div>
  );
};

export default FeatureProject;
