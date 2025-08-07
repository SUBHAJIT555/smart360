import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { IoChevronDown } from "react-icons/io5";

const Faq = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqItems = [
    {
      question: "What services do you offer?",
      answer:
        "We offer comprehensive creative solutions including premium printing services, marketing campaigns, corporate gifts, and customized promotional materials. Our team specializes in delivering high-quality results across all our service offerings.",
    },
    {
      question: "How long does a typical project take?",
      answer:
        "Project timelines vary depending on scope and complexity. We work closely with clients to establish realistic deadlines and ensure timely delivery while maintaining our high quality standards.",
    },
    {
      question: "Do you offer custom solutions?",
      answer:
        "Yes, we specialize in creating customized solutions tailored to your specific needs and brand requirements. Our team works closely with you to understand your vision and deliver personalized results.",
    },
    {
      question: "What is your pricing structure?",
      answer:
        "Our pricing is based on project scope, materials, and complexity. We provide detailed quotes after understanding your requirements. We believe in transparent pricing and will always discuss costs upfront.",
    },
    {
      question: "Do you offer rush services?",
      answer:
        "Yes, we understand that sometimes you need things done quickly. We offer expedited services for urgent projects, though additional fees may apply depending on the timeline requirements.",
    },
    {
      question: "What file formats do you accept?",
      answer:
        "We accept all major design file formats including PDF, AI, EPS, PSD, and high-resolution JPG/PNG files. For best results, we recommend vector formats for printing projects.",
    },
    {
      question: "What financial advisory services do you provide?",
      answer:
        "We provide comprehensive financial advisory services including investment planning, retirement planning, tax optimization strategies, and wealth management solutions tailored to your financial goals.",
    },
    {
      question: "How do you ensure the security of financial information?",
      answer:
        "We maintain strict confidentiality protocols and use industry-standard encryption for all financial data. Our systems are regularly audited and updated to ensure maximum security of your sensitive information.",
    },
    {
      question: "What qualifications do your financial advisors have?",
      answer:
        "Our financial advisors are certified professionals with relevant industry certifications and extensive experience in financial planning and wealth management. They regularly undergo training to stay updated with market trends and regulations.",
    },
  ];

  return (
    <div className="w-full px-5 md:px-10 lg:px-15 py-10">
      <h2 className="text-2xl md:text-4xl lg:text-6xl font-thin mt-15 text-[#03534c] tracking-tighter">
        Frequently Asked Questions
      </h2>
      <p className="text-[#03534c] text-xl md:text-2xl tracking-tighter">
        We offer a wide range of services to help you achieve your goals.
      </p>

      <div className="flex flex-col gap-6 mt-12">
        {faqItems.map((item, index) => (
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

export default Faq;
