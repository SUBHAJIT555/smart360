import { FaEnvelope, FaPhone } from "react-icons/fa";
import { motion } from "framer-motion";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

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
          We're here to help you with comprehensive solutions including event
          management, corporate gift items, digital and creative agency
          services, and expert financial advisory. Contact our team for
          personalized solutions tailored to elevate your business.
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
              <p className="text-lg text-[#03534c]"> Dubai, UAE</p>
            </div>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="w-full h-[400px] bg-gray-200 overflow-hidden"
            >
              <MapContainer
                center={[25.1300046, 55.2325182]}
                zoom={13}
                scrollWheelZoom={false}
                style={{
                  height: "100%",
                  width: "100%",
                  border: "2px solid #03534c",
                  borderRadius: "20px",
                }}
              >
                <TileLayer
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                <Marker
                  position={[25.1300046, 55.2325182]}
                  icon={L.icon({
                    iconUrl:
                      "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
                    iconSize: [25, 41],
                    iconAnchor: [12, 41],
                  })}
                >
                  <Popup>Dubai, UAE</Popup>
                </Marker>
              </MapContainer>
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
                  href="mailto:info@smartthree60.com"
                  className="group relative text-[#03534c] text-xl transition-all duration-300 hover:translate-x-2 flex items-center justify-between"
                >
                  <div className="flex items-center">
                    <FaEnvelope className="mr-3 text-[#03534c] group-hover:text-[#0AA79A]" />
                    <span>info@smartthree60.com</span>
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
                  href="tel:+971551061045"
                  target="_blank"
                  className="group relative text-[#03534c] text-xl transition-all duration-300 hover:translate-x-2 flex items-center justify-between"
                >
                  <div className="flex items-center">
                    <FaPhone className="mr-3 text-[#03534c] group-hover:text-[#0AA79A]" />
                    <span>+971 55 106 1045</span>
                  </div>
                  <div className="flex items-center">
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 mr-2">
                      →
                    </span>
                    <span className="text-[#03534c] group-hover:text-[#0AA79A]">
                      Mobile
                    </span>
                  </div>
                  <span className="absolute bottom-0 left-0 w-0 h-px bg-[#0AA79A] group-hover:w-full transition-all duration-300"></span>
                </motion.a>
                <motion.a
                  variants={fadeInUp}
                  href="tel:+971043805587"
                  target="_blank"
                  className="group relative text-[#03534c] text-xl transition-all duration-300 hover:translate-x-2 flex items-center justify-between"
                >
                  <div className="flex items-center">
                    <FaPhone className="mr-3 text-[#03534c] group-hover:text-[#0AA79A]" />
                    <span>+971 04 380 5587</span>
                  </div>
                  <div className="flex items-center">
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 mr-2">
                      →
                    </span>
                    <span className="text-[#03534c] group-hover:text-[#0AA79A]">
                      Landline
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
                  href="https://www.linkedin.com/company/smart360cb/?originalSubdomain=ae"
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
                  href="https://www.instagram.com/smart360cb/?igsh=MXBoeno4ZnViamVoeA%3D%3D&utm_source=qr#"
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
                  href="https://www.facebook.com/102365441675992/photos/a.109713370941199/109714967607706/?type=3"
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
