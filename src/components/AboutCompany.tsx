import { motion } from "framer-motion";
import {
  LightBulbIcon,
  CalendarIcon,
  GiftIcon,
  ChartBarIcon,
  CodeBracketIcon,
} from "@heroicons/react/24/outline";
import { GamepadIcon } from "lucide-react";

const services = [
  {
    title: "Creative Agency",
    icon: LightBulbIcon,
    description: "Innovative solutions and creative strategies for your brand",
    image:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&auto=format&fit=crop&q=60",
  },
  {
    title: "Event Management",
    icon: CalendarIcon,
    description: "Seamless event planning and execution",
    image:
      "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800&auto=format&fit=crop&q=60",
  },
  {
    title: "Corporate Gifts",
    icon: GiftIcon,
    description: "Customized corporate gifting solutions",
    image:
      "https://images.unsplash.com/photo-1607083206968-13611e3d76db?w=800&auto=format&fit=crop&q=60",
  },
  {
    title: "Digital Marketing",
    icon: ChartBarIcon,
    description: "Data-driven digital marketing strategies",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&auto=format&fit=crop&q=60",
  },
  {
    title: "Web & App Development",
    icon: CodeBracketIcon,
    description: "Cutting-edge web and mobile applications",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&auto=format&fit=crop&q=60",
  },
  {
    title: "Kiosk Games",
    icon: GamepadIcon,
    description: "Kiosk games for your business",
    image:
      "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800&auto=format&fit=crop&q=60",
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
              <div className="h-48 w-full border-b-1  border-[#03534c] relative">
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
