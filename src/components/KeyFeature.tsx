import { motion } from "framer-motion";
import { useState } from "react";
import {
  Plus,
  Minus,
  Sparkles,
  Zap,
  Shield,
  Clock,
  Puzzle,
} from "lucide-react";

interface Feature {
  title: string;
  description: string;
  icon: React.ReactNode;
}

const features: Feature[] = [
  {
    title: "Smart Analytics",
    description:
      "Get real-time insights and analytics to make data-driven decisions. Our advanced algorithms help you understand patterns and trends.",
    icon: <Sparkles className="h-6 w-6 text-[#aef6c7]" />,
  },
  {
    title: "Seamless Integration",
    description:
      "Easily integrate with your existing tools and workflows. Our platform works harmoniously with your current tech stack.",
    icon: <Puzzle className="h-6 w-6 text-[#aef6c7]" />,
  },
  {
    title: "Automated Workflows",
    description:
      "Save time and reduce errors with our intelligent automation features. Let the system handle repetitive tasks while you focus on what matters.",
    icon: <Zap className="h-6 w-6 text-[#aef6c7]" />,
  },
  {
    title: "24/7 Support",
    description:
      "Our dedicated support team is always available to help you. Get assistance whenever you need it, day or night.",
    icon: <Clock className="h-6 w-6 text-[#aef6c7]" />,
  },
  {
    title: "Advanced Security",
    description:
      "Your data is protected with enterprise-grade security measures. We implement the latest security protocols to keep your information safe.",
    icon: <Shield className="h-6 w-6 text-[#aef6c7]" />,
  },
];

const KeyFeature = () => {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  const toggleFeature = (index: number) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  return (
    <section className="relative py-24 px-4 overflow-hidden">
      <div className="relative max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <span className="inline-block px-4 py-2 text-5xl text-[#03534c] tracking-tighter font-thin mb-4">
            Why Choose Us
          </span>

          <h3 className="text-2xl text-[#03534c] mb-8 font-medium">
            Powerful Features | Everything you need to succeed
          </h3>
          <div className="w-full h-[1px] bg-[#0AA79A] mb-8"></div>
          <p className="text-[#03534c] max-w-2xl mx-auto text-xl leading-relaxed">
            Our platform combines cutting-edge technology with intuitive design
            to provide you with the tools you need to excel in your business.
          </p>
        </motion.div>

        <div className="grid gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className=" backdrop-blur-sm rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border-2 border-[#03534c]"
            >
              <button
                onClick={() => toggleFeature(index)}
                className="w-full p-8 flex items-center justify-between text-left group"
              >
                <div className="flex items-center gap-6">
                  <div className="p-3 rounded-xl bg-[#03534c]  transition-transform duration-300">
                    {feature.icon}
                  </div>
                  <h4 className="text-xl font-semibold text-[#03534c] relative  group-hover:text-shadow-lg transition-colors duration-300">
                    {feature.title}
                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#03534c] group-hover:w-full transition-all duration-300"></span>
                  </h4>
                </div>
                <div className="flex-shrink-0 ml-4 p-2 rounded-full bg-[#03534c] group-hover:bg-[#aef6c7] transition-colors duration-300">
                  {expandedIndex === index ? (
                    <Minus className="h-5 w-5 text-[#aef6c7] group-hover:text-[#03534c]" />
                  ) : (
                    <Plus className="h-5 w-5 text-[#aef6c7] group-hover:text-[#03534c]" />
                  )}
                </div>
              </button>

              <motion.div
                initial={false}
                animate={{
                  height: expandedIndex === index ? "auto" : 0,
                  opacity: expandedIndex === index ? 1 : 0,
                }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <div className="px-8 pb-8">
                  <p className="text-[#03534c] text-xl leading-relaxed underline underline-offset-4 decoration-1 decoration-[#CDEA68]">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default KeyFeature;
