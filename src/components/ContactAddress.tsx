import { FaEnvelope, FaPhone } from "react-icons/fa";
import { motion } from "framer-motion";

const ContactAddress = () => {
  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  return (
    <div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-8 mb-10 ">
        <motion.h2
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
          className="text-4xl font-thin tracking-tighter text-[#03534c] mb-10"
        >
          Please reach out to us
        </motion.h2>
        <motion.p
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
          className="text-lg text-[#03534c] mb-10 max-w-3xl"
        >
          We're here to help you with your event planning, digital solutions,
          and creative needs. Reach out to our team for personalized solutions
          tailored to your needs.
        </motion.p>
        <div className="flex flex-col md:flex-row gap-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="w-full md:w-1/2"
          >
            <div className="mb-6">
              <h3 className="text-2xl font-thin tracking-tighter text-[#03534c] mb-2">
                Our Address :
              </h3>
              <p className="text-lg text-[#03534c]">Al Quoz 3, Dubai, UAE</p>
            </div>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="w-full h-[400px] bg-gray-200 rounded-full"
            >
              {/* Replace this div with actual Google Maps iframe */}
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3610.5750949624386!2d55.229566615002946!3d25.162659783918825!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f69c4ae8eb43b%3A0x34670daac58a6f22!2sBaharnani%20Advertising%20LLC!5e0!3m2!1sen!2sae!4v1625147283456!5m2!1sen!2sae"
                width="100%"
                height="100%"
                style={{ border: "2px solid #03534c", borderRadius: "20px" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </motion.div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="w-full md:w-1/2 space-y-6 flex flex-col justify-between"
          >
            <motion.div variants={fadeInUp}>
              <h3 className="text-2xl font-thin tracking-tighter text-[#03534c] mb-4">
                Contact Information :
              </h3>
              <motion.div variants={staggerContainer} className="space-y-4">
                <motion.a
                  variants={fadeInUp}
                  href="mailto:info@company.com"
                  className="group relative text-[#03534c] text-xl transition-all duration-300 hover:translate-x-2 flex items-center justify-between"
                >
                  <div className="flex items-center">
                    <FaEnvelope className="mr-3 text-[#03534c] group-hover:text-[#0AA79A]" />
                    <span>info@company.com</span>
                  </div>
                  <div className="flex items-center">
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 mr-2">
                      →
                    </span>
                    <span className="text-[#03534c] group-hover:text-[#0AA79A]">
                      mail
                    </span>
                  </div>
                  <span className="absolute bottom-0 left-0 w-0 h-px bg-[#0AA79A] group-hover:w-full transition-all duration-300"></span>
                </motion.a>
                <motion.a
                  variants={fadeInUp}
                  href="tel:+971123456789"
                  className="group relative text-[#03534c] text-xl transition-all duration-300 hover:translate-x-2 flex items-center justify-between"
                >
                  <div className="flex items-center">
                    <FaPhone className="mr-3 text-[#03534c] group-hover:text-[#0AA79A]" />
                    <span>+971 12 345 6789</span>
                  </div>
                  <div className="flex items-center">
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 mr-2">
                      →
                    </span>
                    <span className="text-[#03534c] group-hover:text-[#0AA79A]">
                      call
                    </span>
                  </div>
                  <span className="absolute bottom-0 left-0 w-0 h-px bg-[#0AA79A] group-hover:w-full transition-all duration-300"></span>
                </motion.a>
              </motion.div>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <h3 className="text-2xl font-thin tracking-tighter text-[#03534c] mb-4">
                Follow Us On :
              </h3>
              <motion.div
                variants={staggerContainer}
                className="flex flex-col gap-4"
              >
                <motion.a
                  variants={fadeInUp}
                  href="https://www.linkedin.com/company/baharnaniadvertisingdubai/?originalSubdomain=ae"
                  target="_blank"
                  className="group relative text-[#03534c] text-xl transition-all duration-300 hover:translate-x-2 flex items-center justify-between"
                >
                  <span>LinkedIn</span>
                  <div className="flex items-center">
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 mr-2">
                      →
                    </span>
                    <span className="text-[#03534c] group-hover:text-[#0AA79A]">
                      in
                    </span>
                  </div>
                  <span className="absolute bottom-0 left-0 w-0 h-px bg-[#0AA79A] group-hover:w-full transition-all duration-300"></span>
                </motion.a>

                <motion.a
                  variants={fadeInUp}
                  href="https://www.instagram.com/baharnaniadv/"
                  target="_blank"
                  className="group relative text-[#03534c] text-xl transition-all duration-300 hover:translate-x-2 flex items-center justify-between"
                >
                  <span>Instagram</span>
                  <div className="flex items-center">
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 mr-2">
                      →
                    </span>
                    <span className="text-[#03534c] group-hover:text-[#0AA79A]">
                      ig
                    </span>
                  </div>
                  <span className="absolute bottom-0 left-0 w-0 h-px bg-[#0AA79A] group-hover:w-full transition-all duration-300"></span>
                </motion.a>

                <motion.a
                  variants={fadeInUp}
                  href="https://www.facebook.com/BAHARNANIADV"
                  target="_blank"
                  className="group relative text-[#03534c] text-xl  transition-all duration-300 hover:translate-x-2 flex items-center justify-between"
                >
                  <span>Facebook</span>
                  <div className="flex items-center">
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 mr-2">
                      →
                    </span>
                    <span className="text-[#03534c] group-hover:text-[#0AA79A]">
                      fb
                    </span>
                  </div>
                  <span className="absolute bottom-0 left-0 w-0 h-px bg-[#0AA79A] group-hover:w-full transition-all duration-300"></span>
                </motion.a>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: "easeInOut" }}
        className="w-full h-[1px] bg-[#0AA79A] my-20 origin-left"
      />
    </div>
  );
};

export default ContactAddress;
