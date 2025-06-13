import { motion, type Variants } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import CustomButton from "./ui/CustomButton";
import {
  Calendar,
  Gift,
  Megaphone,
  Gamepad2,
  Video,
  Code2,
  Sparkles,
  Zap,
} from "lucide-react";
import { Link } from "react-router";

interface ServiceBriefProps {
  heading: string;
  subHeading: string;
  paragraph: string;
  points: string[];
  imageUrl: string;
  emailAddress: string;
}

const ServiceBrief = ({
  heading,
  subHeading,
  paragraph,
  points,
  imageUrl,
}: ServiceBriefProps) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const containerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  const pointVariants: Variants = {
    hidden: {
      opacity: 0,
      x: -50,
    },
    visible: (index: number) => ({
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.5,
        delay: index * 0.15,
        ease: "easeOut",
      },
    }),
  };

  // Map of icons for different types of points
  const getIconForPoint = (index: number) => {
    const icons = [
      <Calendar className="h-5 w-5 text-[#aef6c7]" />, // Event Management
      <Gift className="h-5 w-5 text-[#aef6c7]" />, // Corporate Gifts
      <Megaphone className="h-5 w-5 text-[#aef6c7]" />, // Digital Marketing
      <Gamepad2 className="h-5 w-5 text-[#aef6c7]" />, // Interactive Kiosk Games
      <Video className="h-5 w-5 text-[#aef6c7]" />, // Audio-Video Support
      <Code2 className="h-5 w-5 text-[#aef6c7]" />, // Web & Mobile Development
      <Sparkles className="h-5 w-5 text-[#aef6c7]" />, // Fallback
      <Zap className="h-5 w-5 text-[#aef6c7]" />, // Fallback
    ];
    return icons[index % icons.length];
  };

  return (
    <motion.div
      ref={ref}
      variants={containerVariants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-8">
          <motion.h2
            variants={itemVariants}
            className="text-5xl font-thin text-[#03534c] tracking-tight"
          >
            {heading}
          </motion.h2>

          <motion.h3
            variants={itemVariants}
            className="text-2xl font-semibold text-[#03534c]"
          >
            {subHeading}
          </motion.h3>

          <motion.p
            variants={itemVariants}
            className="text-lg text-[#03534c] leading-relaxed"
          >
            {paragraph}
          </motion.p>

          <motion.ul variants={containerVariants} className="space-y-4">
            {points.map((point, index) => (
              <motion.li
                key={index}
                custom={index}
                variants={pointVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                className="flex items-start gap-3"
              >
                <div className="flex-shrink-0 p-1 rounded-full bg-[#03534c]">
                  {getIconForPoint(index)}
                </div>
                <span className="text-[#03534c] text-xl underline underline-offset-5 decoration-1 decoration-[#0AA79A]">
                  {point}
                </span>
              </motion.li>
            ))}
          </motion.ul>

          <motion.div variants={itemVariants}>
            <Link to="/contact-us">
              <CustomButton
                className="h-[50px] w-fit bg-[#03534c]! text-[#aef6c7]! text-xl!"
                text="Contact Us Now "
              />
            </Link>
          </motion.div>
        </div>

        <motion.div
          variants={itemVariants}
          className="relative h-[500px] rounded-lg overflow-hidden shadow-xl"
        >
          <img
            src={imageUrl}
            alt={heading}
            className="w-full h-full object-cover"
          />
        </motion.div>
      </div>
    </motion.div>
  );
};

export default ServiceBrief;
