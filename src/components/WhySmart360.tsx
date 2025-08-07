import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { IoChevronDown } from "react-icons/io5";

const WhySmart360 = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const whySmart360Items = [
    {
      question: "Independent Advisory",
      answer:
        "Client interests always come first. We maintain complete independence in our advisory services, ensuring that every recommendation is made with your best interests at heart.",
    },
    {
      question: "Strong Partnerships", 
      answer:
        "Access to top-tier banks, brokers, and developers. Our extensive network of trusted partners allows us to provide you with the best financial solutions and opportunities available in the market.",
    },
    {
      question: "360° Support",
      answer:
        "Advisory + Execution = Seamless experience. We don't just advise—we execute. Our comprehensive approach ensures that your financial strategies are implemented efficiently and effectively.",
    },
    {
      question: "Discretion & Integrity",
      answer:
        "Trusted by professionals, entrepreneurs, and HNWIs across the region. Our commitment to discretion and integrity has earned us the trust of high-net-worth individuals and business professionals throughout the region.",
    },
    {
      question: "Expert Financial Team",
      answer: 
        "Smart360's team consists of seasoned financial advisors with decades of combined experience in banking, investments, and wealth management. Our experts stay ahead of market trends to deliver innovative solutions.",
    },
    {
      question: "Personalized Solutions",
      answer:
        "We understand that every client is unique. Smart360 takes time to understand your specific financial goals and circumstances to create customized strategies that align with your objectives.",
    },
    {
      question: "Global Perspective",
      answer:
        "Smart360 provides access to international investment opportunities and banking solutions. Our global network enables clients to diversify their portfolios across multiple markets and jurisdictions.",
    },
    {
      question: "Technology-Driven",
      answer:
        "We leverage cutting-edge financial technology to provide real-time portfolio monitoring, detailed analytics, and secure digital access to your financial information through Smart360's advanced platforms.",
    },
  ];

  return (
    <div className="w-full px-5 md:px-10 lg:px-15 py-10">
      <h2 className="text-2xl md:text-4xl lg:text-6xl font-thin mt-15 text-[#03534c] tracking-tighter">
        Why Smart Three Sixty?
      </h2>
      <p className="text-[#03534c] text-xl md:text-2xl tracking-tighter mb-8">
        Let Smart Three Sixty be your financial compass—advising you today, for
        a stronger tomorrow.
      </p>

      <div className="flex flex-col gap-6 mt-12">
        {whySmart360Items.map((item, index) => (
          <motion.div
            key={index}
            className="group border-[#03534c] border-1 p-6 rounded-xl transition-all duration-300 cursor-pointer"
            onClick={() => setOpenIndex(openIndex === index ? null : index)}
            initial={false}
          >
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-[#03534c] text-xl md:text-2xl font-normal">
                {item.question}
              </h3>
              <motion.div
                animate={{ rotate: openIndex === index ? 180 : 0 }}
                transition={{ duration: 0.3 }}
                className="text-[#03534c] text-2xl"
              >
                <IoChevronDown />
              </motion.div>
            </div>
            <AnimatePresence>
              {openIndex === index && (
                <>
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: "100%" }}
                    exit={{ width: 0 }}
                    transition={{ duration: 0.5, ease: "easeInOut" }}
                    className="h-px bg-[#03534c] mb-4"
                  />
                  <motion.p
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="text-[#03534c] text-base md:text-xl overflow-hidden"
                  >
                    {item.answer}
                  </motion.p>
                </>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default WhySmart360;
