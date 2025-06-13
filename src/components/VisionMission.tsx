import { motion, type Variants } from "framer-motion";
import visionImage from "../assets/aboutimages/vision.webp";
import misionImage from "../assets/aboutimages/mision.webp";

const VisionMission = () => {
  const containerVariants :Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  const imageVariants: Variants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
  };

  const headingVariants: Variants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        {/* Vision Section */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="flex flex-col md:flex-row items-center gap-12 mb-20"
        >
          {/* Text Content */}
          <div className="md:w-1/2">
            <motion.h2
              variants={headingVariants}
              className="text-5xl font-thin text-[#03534c] tracking-tighter mb-6"
            >
              Our Vision
            </motion.h2>
            <motion.h3
              variants={itemVariants}
              className="text-2xl font-semibold text-[#03534c] mb-4"
            >
              Building a Better Future
            </motion.h3>
            <motion.p
              variants={itemVariants}
              className="text-[#03534c] text-xl mb-6"
            >
              We envision a world where technology empowers individuals and
              organizations to achieve their full potential. Our commitment to
              innovation and excellence drives us to create solutions that make
              a meaningful impact.
            </motion.p>
            <motion.ul variants={containerVariants} className="space-y-3">
              <motion.li
                variants={itemVariants}
                whileHover={{ x: 10 }}
                className="flex items-center text-[#03534c] text-xl underline underline-offset-10 decoration-1 decoration-[#0AA79A]"
              >
                <span className="w-2 h-2 bg-[#0AA79A] rounded-full mr-3"></span>
                Empowering innovation through technology
              </motion.li>
              <motion.li
                variants={itemVariants}
                whileHover={{ x: 10 }}
                className="flex items-center text-[#03534c] text-xl underline underline-offset-10 decoration-1 decoration-[#0AA79A]"
              >
                <span className="w-2 h-2 bg-[#0AA79A] rounded-full mr-3"></span>
                Creating sustainable solutions
              </motion.li>
              <motion.li
                variants={itemVariants}
                whileHover={{ x: 10 }}
                className="flex items-center text-[#03534c] text-xl underline underline-offset-10 decoration-1 decoration-[#0AA79A]"
              >
                <span className="w-2 h-2 bg-[#0AA79A] rounded-full mr-3"></span>
                Fostering global collaboration
              </motion.li>
            </motion.ul>
          </div>
          {/* Image */}
          <motion.div
            variants={imageVariants}
            whileHover="hover"
            className="md:w-1/2"
          >
            <div className="relative h-[400px] w-full">
              <div className="absolute top-2 left-2 w-full h-full bg-[#03534c] rounded-xl -z-10"></div>
              <img
                src={visionImage}
                alt="Our Vision"
                className="w-full h-full rounded-xl border-2 border-[#e1e1e1] object-cover"
              />
              <div className="pointer-events-none absolute right-0 bottom-0 w-full h-full" />
            </div>
          </motion.div>
        </motion.div>

        {/* Mission Section */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="flex flex-col md:flex-row-reverse items-center gap-12"
        >
          {/* Text Content */}
          <div className="md:w-1/2">
            <motion.h2
              variants={headingVariants}
              className="text-5xl font-thin text-[#03534c] tracking-tighter mb-6"
            >
              Our Mission
            </motion.h2>
            <motion.h3
              variants={itemVariants}
              className="text-2xl font-semibold text-[#03534c] mb-4"
            >
              Delivering Excellence
            </motion.h3>
            <motion.p
              variants={itemVariants}
              className="text-[#03534c] text-xl mb-6"
            >
              Our mission is to provide cutting-edge solutions that transform
              businesses and enhance lives. We strive to maintain the highest
              standards of quality while fostering innovation and growth.
            </motion.p>
            <motion.ul variants={containerVariants} className="space-y-3">
              <motion.li
                variants={itemVariants}
                whileHover={{ x: 10 }}
                className="flex items-center text-[#03534c] text-xl underline underline-offset-10 decoration-1 decoration-[#0AA79A]"
              >
                <span className="w-2 h-2 bg-[#0AA79A] rounded-full mr-3"></span>
                Delivering exceptional value to our clients
              </motion.li>
              <motion.li
                variants={itemVariants}
                whileHover={{ x: 10 }}
                className="flex items-center text-[#03534c] text-xl underline underline-offset-10 decoration-1 decoration-[#0AA79A]"
              >
                <span className="w-2 h-2 bg-[#0AA79A] rounded-full mr-3"></span>
                Maintaining the highest quality standards
              </motion.li>
              <motion.li
                variants={itemVariants}
                whileHover={{ x: 10 }}
                className="flex items-center text-[#03534c] text-xl underline underline-offset-10 decoration-1 decoration-[#0AA79A]"
              >
                <span className="w-2 h-2 bg-[#0AA79A] rounded-full mr-3"></span>
                Driving continuous improvement
              </motion.li>
            </motion.ul>
          </div>
          {/* Image */}
          <motion.div
            variants={imageVariants}
            whileHover="hover"
            className="md:w-1/2"
          >
            <div className="relative h-[400px] w-full">
              <div className="absolute top-2 right-2 w-full h-full bg-[#03534c]  rounded-xl -z-10"></div>
              <img
                src={misionImage}
                alt="Our Mission"
                className="w-full h-full rounded-xl border-2 border-[#e1e1e1] object-cover"
              />
              <div className="pointer-events-none absolute right-0 bottom-0 w-full h-full" />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default VisionMission;
