import { motion } from "framer-motion";
import {
  LightBulbIcon,
  CalendarIcon,
  GiftIcon,
  ChartBarIcon,
  CodeBracketIcon,
} from "@heroicons/react/24/outline";
import { GamepadIcon } from "lucide-react";

import creativeAgency from "../assets/aboutimages/CreativeAgency.webp";
import eventManagement from "../assets/aboutimages/eventManagement.webp";
import corporateGifts from "../assets/aboutimages/corporateGifts.webp";
import digitalMarketing from "../assets/aboutimages/DigitalMarketing.webp";
import webAppDevelopment from "../assets/aboutimages/webAppDevelopment.webp";
import kioskGames from "../assets/aboutimages/kioskGame.webp";

const services = [
  {
    title: "Creative Agency",
    icon: LightBulbIcon,
    description: "Innovative solutions and creative strategies for your brand. We specialize in branding, design, and marketing campaigns that help businesses stand out in today's competitive market. Our team of creative experts works closely with you to bring your vision to life.",
    image: creativeAgency,
  },
  {
    title: "Event Management",
    icon: CalendarIcon,
    description: "Seamless event planning and execution. We handle everything from venue selection to catering, ensuring your event runs smoothly and exceeds expectations.",
    image: eventManagement,
  },
  {
    title: "Corporate Gifts",
    icon: GiftIcon,
    description: "Customized corporate gifting solutions. We offer a wide range of corporate gifts, from branded merchandise to personalized items, to show your appreciation to your clients and employees.",
    image: corporateGifts,
  },
  {
    title: "Digital Marketing",
    icon: ChartBarIcon,
    description: "Data-driven digital marketing strategies. We use the latest tools and techniques to help you reach your target audience and achieve your marketing goals.",
    image: digitalMarketing,
  },
  {
    title: "Web & App Development",
    icon: CodeBracketIcon,
    description: "Cutting-edge web and mobile applications. We develop custom web and mobile applications to help you achieve your business goals.",
    image: webAppDevelopment,
  },
  {
    title: "Kiosk Games",
    icon: GamepadIcon,
    description: "Kiosk games for your business. We develop custom kiosk games to help you engage your customers and increase your sales.",
    image: kioskGames,
  },
];

const AboutCompany = () => {
  return (
    <section className="py-20  relative overflow-hidden">
      <div className="container mx-auto px-4 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-4xl md:text-6xl font-thin tracking-tighter underline underline-offset-10 decoration-1 decoration-[#0AA79A] text-[#03534c] mb-6"
          >
            About Smart360
          </motion.h1>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-xl md:text-2xl text-[#03534c] font-normal mb-8"
          >
            Transforming Ideas into Digital Excellence
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="max-w-3xl mx-auto"
          >
            <p className="text-[#03534c] text-xl leading-relaxed mb-6">
              We are a full-service digital agency dedicated to helping
              businesses thrive in the digital landscape. With our comprehensive
              suite of services and innovative approach, we create solutions
              that drive growth and deliver exceptional results for our clients.
            </p>
            <ul className="text-left space-y-3 text-zinc-700">
              <motion.li
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.5 }}
                className="flex items-center gap-2"
              >
                <span className="w-2 h-2 bg-[#0AA79A] rounded-full"></span>
                <span className="text-[#03534c] font-normal text-xl underline underline-offset-10 decoration-1 decoration-[#0AA79A]">
                  Innovative digital solutions tailored to your needs
                </span>
              </motion.li>
              <motion.li
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.6 }}
                className="flex items-center gap-2"
              >
                <span className="w-2 h-2 bg-[#0AA79A] rounded-full"></span>
                <span className="text-[#03534c] font-normal text-xl underline underline-offset-10 decoration-1 decoration-[#0AA79A]">
                  Expert team of professionals
                </span>
              </motion.li>
              <motion.li
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.7 }}
                className="flex items-center gap-2"
              >
                <span className="w-2 h-2 bg-[#0AA79A] rounded-full"></span>
                <span className="text-[#03534c] font-normal text-xl underline underline-offset-10 decoration-1 decoration-[#0AA79A]">
                  Proven track record of success
                </span>
              </motion.li>
            </ul>
          </motion.div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className=" border-2 border-[#03534c]  rounded-2xl overflow-hidden "
            >
              <div className="h-60 w-full border-b-1  border-[#03534c] relative">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover rounded-t-2xl py-2 px-2"
                />
                <div className="absolute inset-0 " />
              </div>
              <div className="p-6">
                <div className="flex items-center mb-4">
                  <service.icon className="h-8 w-8 text-[#aef6c7] bg-[#03534c] rounded-full p-1 mr-3"/>
                  <h3 className="text-xl font-semibold text-[#03534c] underline underline-offset-10 decoration-1 decoration-[#0AA79A]">
                    {service.title}
                  </h3>
                </div>
                <p className="text-[#03534c] text-2xl font-normal">{service.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutCompany;
