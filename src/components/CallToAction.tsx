import { motion, useScroll, useTransform } from "framer-motion";
import CustomButton from "../components/ui/CustomButton";
import { useRef } from "react";
import { Link } from "react-router";

const CallToAction = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
  const scale = useTransform(
    scrollYProgress,
    [0, 0.2, 0.8, 1],
    [0.8, 1, 1, 0.8]
  );
  const y = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [100, 0, 0, -100]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
      },
    },
  };

  const buttonVariants = {
    hover: {
    //   scale: 1.05,
      transition: {
        duration: 0.2,
      },
    },
    tap: {
      scale: 0.95,
    },
  };

  return (
    <motion.section
      ref={containerRef}
      style={{ opacity, scale, y }}
      className="relative py-24 px-4 overflow-hidden"
    >
      <div className="relative max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-block px-4 py-2 text-5xl text-[#03534c] tracking-tighter font-thin mb-4"
          >
            Ready to Transform?
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-2xl text-[#03534c] mb-8 font-medium"
          >
            Take the Next Step Towards Excellence
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "100%" }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="w-full h-[1px] bg-[#0AA79A] mb-8"
          />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="space-y-6"
          >
            <motion.div variants={itemVariants} className="space-y-4">
              <h3 className="text-2xl font-semibold text-[#03534c]">
                Why Wait? Start Your Journey Today
              </h3>
              <p className="text-[#03534c] text-lg leading-relaxed">
                Join thousands of satisfied customers who have already
                transformed their business with our innovative solutions.
              </p>
            </motion.div>

            <motion.div variants={containerVariants} className="space-y-4">
              {[
                "24/7 Expert Support",
                "Free Consultation",
                "Risk-Free Trial",
              ].map((text, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="flex items-center gap-4"
                >
                  <motion.div
                    // whileHover={{ scale: 1.2 }}
                    className="w-2 h-2 rounded-full bg-[#0AA79A]"
                  />
                  <p className="text-[#03534c] text-xl underline underline-offset-4 decoration-1 decoration-[#0AA79A]">
                    {text}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border-2 border-[#03534c]"
          >
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              className="space-y-6"
            >
              <motion.h3
                variants={itemVariants}
                className="text-2xl font-semibold text-[#03534c] text-center"
              >
                Schedule a Meeting
              </motion.h3>
              <motion.p
                variants={itemVariants}
                className="text-[#03534c] text-xl text-center"
              >
                Experience the power of our platform firsthand
              </motion.p>

              <motion.div variants={itemVariants} className="space-y-4">
                <motion.div
                  variants={buttonVariants}
                  whileHover="hover"
                  whileTap="tap"
                >
                  <Link to="tel:+971551061045" target="_blank">
                    <CustomButton
                      className="h-[50px] w-fit bg-[#03534c]! text-[#AEF6C7]!"
                      text="Give Us a Call"
                    />
                  </Link>
                </motion.div>

                <motion.div variants={itemVariants} className="relative">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: "100%" }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.6, delay: 0.6 }}
                    className="absolute inset-0 flex items-center"
                  >
                    <div className="w-full border-t border-[#0AA79A]" />
                  </motion.div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-2 bg-[#03534c] text-[#AEF6C7] text-lg rounded-md">
                      or
                    </span>
                  </div>
                </motion.div>

                <motion.div
                  variants={buttonVariants}
                  whileHover="hover"
                  whileTap="tap"
                >
                  <Link to="/contact-us">
                    <CustomButton
                      className="h-[50px] w-fit bg-[#03534c]! text-[#AEF6C7]!"
                      text="Get Started With Us"
                    />
                  </Link>
                </motion.div>
              </motion.div>

              <motion.p
                variants={itemVariants}
                className="text-lg text-[#03534c] text-center"
              >
                Start your journey today with a free consultation.
              </motion.p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
};

export default CallToAction;
