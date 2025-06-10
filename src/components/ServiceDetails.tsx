import {
  FaPrint,
  FaChartLine,
  FaGift,
  FaPalette,
  FaGamepad,
  FaCalendarAlt,
  FaGlobe,
  FaMobileAlt,
  FaBullhorn,
} from "react-icons/fa";
import CustomButton from "./ui/CustomButton";
import { motion } from "framer-motion";

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
};

const fadeInLeft = {
  hidden: { opacity: 0, x: -50 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6 },
  },
};

const fadeInRight = {
  hidden: { opacity: 0, x: 50 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6 },
  },
};

const services = [
  {
    title: "Premium Printing",
    subtitle: "High-Quality Print Solutions",
    description:
      "Transform your ideas into stunning printed materials with our state-of-the-art printing services.",
    points: [
      "High-resolution printing",
      "Custom paper selection",
      "Fast turnaround time",
      "Bulk printing discounts",
    ],
    icon: FaPrint,
    image:
      "https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Market Campaign",
    subtitle: "Strategic Marketing Solutions",
    description:
      "Launch successful marketing campaigns that resonate with your target audience and drive results.",
    points: [
      "Market research",
      "Campaign strategy",
      "Performance analytics",
      "Multi-channel approach",
    ],
    icon: FaChartLine,
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Corporate Gifts",
    subtitle: "Customized Corporate Solutions",
    description:
      "Make a lasting impression with thoughtfully designed corporate gifts that strengthen business relationships.",
    points: [
      "Custom branding",
      "Premium quality",
      "Wide selection",
      "Bulk ordering",
    ],
    icon: FaGift,
    image:
      "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Creative Agency",
    subtitle: "Innovative Design Solutions",
    description:
      "Bring your brand to life with creative designs that capture attention and tell your story.",
    points: [
      "Brand identity",
      "Visual design",
      "Creative strategy",
      "Art direction",
    ],
    icon: FaPalette,
    image:
      "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Kiosk Games",
    subtitle: "Interactive Entertainment",
    description:
      "Create engaging interactive experiences with our custom kiosk game development services.",
    points: [
      "Custom game development",
      "Interactive UI/UX",
      "Multi-platform support",
      "Analytics integration",
    ],
    icon: FaGamepad,
    image:
      "https://images.unsplash.com/photo-1550745165-9bc0b252726f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Event Management",
    subtitle: "Seamless Event Solutions",
    description:
      "From planning to execution, we handle every aspect of your event with precision and creativity.",
    points: [
      "Event planning",
      "Venue selection",
      "Vendor management",
      "On-site coordination",
    ],
    icon: FaCalendarAlt,
    image:
      "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Website Development",
    subtitle: "Modern Web Solutions",
    description:
      "Build powerful, responsive websites that deliver exceptional user experiences.",
    points: [
      "Responsive design",
      "SEO optimization",
      "Performance focused",
      "Security first",
    ],
    icon: FaGlobe,
    image:
      "https://images.unsplash.com/photo-1547658719-da2b51169166?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "App Development",
    subtitle: "Native & Cross-Platform Apps",
    description:
      "Develop cutting-edge mobile applications that engage users and drive business growth.",
    points: [
      "iOS & Android",
      "Cross-platform",
      "UI/UX design",
      "App store optimization",
    ],
    icon: FaMobileAlt,
    image:
      "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Digital Marketing",
    subtitle: "Data-Driven Marketing",
    description:
      "Drive growth and engagement through strategic digital marketing campaigns.",
    points: [
      "SEO/SEM",
      "Social media",
      "Content marketing",
      "Analytics & reporting",
    ],
    icon: FaBullhorn,
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
  },
];

const ServiceDetails = () => {
  return (
    <div className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
        >
          <h2 className="text-5xl font-thin tracking-tighter text-[#03534c] mb-4">
            Our Services
          </h2>
          <p className="text-xl text-[#03534c]">
            Comprehensive solutions for your business needs
          </p>
        </motion.div>

        <div className="space-y-24">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              className={`flex flex-col ${
                index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
              } items-center gap-12`}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={index % 2 === 0 ? fadeInLeft : fadeInRight}
            >
              <div className="flex-1">
                <motion.div
                  className="flex items-center gap-4 mb-6"
                  variants={fadeInUp}
                >
                  <service.icon className="w-12 h-12 text-[#03534c]" />
                  <h3 className="text-4xl font-thin text-[#03534c] tracking-tighter underline underline-offset-5 decoration-1 decoration-[#CDEA68]">
                    {service.title}
                  </h3>
                </motion.div>
                <motion.h4
                  className="text-xl text-[#03534c] mb-4"
                  variants={fadeInUp}
                >
                  {service.subtitle}
                </motion.h4>
                <motion.p
                  className="text-[#03534c] text-lg mb-6"
                  variants={fadeInUp}
                >
                  {service.description}
                </motion.p>
                <motion.ul className="space-y-2" variants={fadeInUp}>
                  {service.points.map((point) => (
                    <motion.li
                      key={point}
                      className="flex items-center text-xl underline underline-offset-5 decoration-1 decoration-[#CDEA68] text-[#03534c]"
                      variants={fadeInUp}
                    >
                      <div className="h-2 w-2 rounded-full bg-[#CDEA68] mr-3"></div>
                      {point}
                    </motion.li>
                  ))}
                </motion.ul>
                <motion.div variants={fadeInUp}>
                  <CustomButton
                    className="h-[50px] w-fit bg-[#03534c]! text-[#CDEA68]! mt-4"
                    text="Get Started With Us"
                  />
                </motion.div>
              </div>
              <motion.div className="flex-1" variants={fadeInUp}>
                <div className="relative h-[400px] w-full">
                  <div
                    className={`absolute top-2 ${
                      index % 2 === 0 ? "left-2" : "right-2"
                    } w-full h-full bg-[#03534c] rounded-xl -z-10`}
                  ></div>
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full rounded-xl border-2 border-[#CDEA68] object-cover"
                    onError={(e) => {
                      e.currentTarget.src =
                        "https://via.placeholder.com/800x450?text=Service+Image";
                    }}
                  />
                  <div className="pointer-events-none absolute right-0 bottom-0 w-full h-full" />
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ServiceDetails;
