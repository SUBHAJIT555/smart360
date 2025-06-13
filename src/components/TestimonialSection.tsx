import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import rashid from "../assets/testimonials/RashidAlNuaimi.webp";
import fatima from "../assets/testimonials/FatimaAlMazrouei.webp";
import mohammed from "../assets/testimonials/MohammedAlFalasi.webp";
import leila from "../assets/testimonials/LeilaRahman.webp";
import khaled from "../assets/testimonials/KhaledBinSaeed.webp";

const testimonials = [
  {
    company: "EmirateTech Solutions",
    reviewer: "Rashid Al Nuaimi",
    read: true,
    details: {
      tags: [
        "EVENT MANAGEMENT",
        "CORPORATE GALA",
        "STAGE DESIGN",
        "VENDOR COORDINATION",
        "BRAND ACTIVATION",
      ],
      image: rashid,
      text: `Working with Smart 360 on our annual tech summit was a game-changer. Their attention to detail, coordination, and creative execution turned our vision into an unforgettable experience. The professionalism of the entire team ensured everything ran flawlessly. We’re already planning our next event with them.`,
    },
  },

  {
    company: "Zahra Gifts & More",
    reviewer: "Fatima Al Mazrouei",
    read: true,
    details: {
      tags: [
        "CORPORATE GIFTS",
        "CUSTOMIZED MERCH",
        "BRAND PACKAGING",
        "GIFT CONSULTATION",
        "SEASONAL CAMPAIGNS",
      ],
      image: fatima,
      text: `Smart 360 exceeded our expectations with their beautifully curated corporate gift boxes. Every detail – from packaging to personalization – was flawless. Our clients were impressed, and we received excellent feedback. We highly recommend them for premium corporate gifting needs.`,
    },
  },

  {
    company: "Vision Print House",
    reviewer: "Mohammed Al Falasi",
    read: true,
    details: {
      tags: [
        "PREMIUM PRINTING",
        "LUXURY FINISHES",
        "MARKETING COLLATERAL",
        "BROCHURES",
        "BUSINESS CARDS",
      ],
      image: mohammed,
      text: `We partnered with Smart 360 for a large-scale printing campaign, and the outcome was impeccable. The quality, turnaround time, and attention to our branding were top-notch. Their team really understands premium printing and delivers excellence at every step.`,
    },
  },

  {
    company: "Nova WebTech",
    reviewer: "Leila Rahman",
    read: true,
    details: {
      tags: [
        "WEB DEVELOPMENT",
        "APP UI/UX",
        "CUSTOM CMS",
        "REACT",
        "MOBILE-FIRST DESIGN",
      ],
      image: leila,
      text: `Smart 360 brought our digital ideas to life with stunning web and app development. Their UI/UX capabilities are outstanding and they truly listened to our goals. The result was a sleek, user-friendly platform that elevated our brand. A highly skilled and reliable partner.`,
    },
  },

  {
    company: "DigitalPulse UAE",
    reviewer: "Khaled Bin Saeed",
    read: true,
    details: {
      tags: [
        "DIGITAL MARKETING",
        "SEO",
        "SOCIAL MEDIA CAMPAIGNS",
        "PAID ADS",
        "BRAND GROWTH",
      ],
      image: khaled,
      text: `Our digital presence skyrocketed after we engaged Smart 360 for our marketing campaigns. From SEO to targeted ad strategies, their execution was precise and results-driven. We saw measurable growth in traffic and conversions within weeks. Truly exceptional service!`,
    },
  },
];

const rowVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5 },
  }),
};

const detailsVariants = {
  collapsed: {
    opacity: 0,
    height: 0,
    marginTop: 0,
    transition: { duration: 0.3 },
  },
  open: {
    opacity: 1,
    height: "auto",
    marginTop: 16,
    transition: { duration: 0.5 },
  },
};

const TestimonialSection = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section className="py-12">
      <div className="w-full mx-auto px-5 md:px-10 lg:px-16">
        <h2 className="text-2xl md:text-4xl lg:text-6xl font-thin text-[#03534c] mb-8">
          Clients' reviews
        </h2>
        <div className="border-t border-b border-[#03534c]">
          {testimonials.map((t, idx) => (
            <motion.div
              key={t.company}
              className="grid grid-cols-12 items-center py-8 border-b border-[#03534c] last:border-b-0 gap-4"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={rowVariants}
              custom={idx}
            >
              {/* Company */}
              <div
                className={`lg:col-span-2 text-center ${
                  idx === openIdx
                    ? "md:text-center md:col-span-12 col-span-12 "
                    : "md:text-left md:col-span-3 col-span-3"
                }`}
              >
                <span className="underline text-lg text-[#03534c]">
                  {t.company}
                </span>
              </div>
              {/* Reviewer and details */}
              <div
                className={` ${
                  idx === openIdx
                    ? "md:col-span-12 col-span-12"
                    : "md:col-span-6 col-span-6"
                } lg:col-span-8`}
              >
                <div
                  className={`font-medium text-lg text-center text-[#03534c] ${
                    idx === openIdx ? "md:text-2xl " : "md:text-lg"
                  }`}
                >
                  {t.reviewer}
                </div>
                <AnimatePresence initial={false}>
                  {openIdx === idx && t.details && (
                    <motion.div
                      key="details"
                      initial="collapsed"
                      animate="open"
                      exit="collapsed"
                      variants={detailsVariants}
                      className="overflow-hidden"
                    >
                      <div className="flex gap-8 flex-col-reverse md:flex-row-reverse lg:flex-row justify-between items-center">
                        {/* Tags */}
                        <div className="flex flex-col gap-2 min-w-[220px]">
                          <span className="text-[#03534c] mb-2">Services:</span>
                          {t.details.tags.map((tag) => (
                            <span
                              key={tag}
                              className="inline-block border text-[#03534c] border-[#0aa37a] rounded-full px-4 py-1 text-md mb-1"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                        {/* Image and text */}
                        <div className="flex flex-col items-center gap-6">
                          <img
                            src={t.details.image}
                            alt={t.reviewer}
                            className="w-28 h-28 rounded-lg object-cover mb-2"
                          />
                          <p className="max-w-xl text-[#03534c] text-lg text-left">
                            {t.details.text}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
              {/* Read link */}
              <div
                className={`lg:col-span-2 ${
                  idx === openIdx
                    ? "md:col-span-12 text-center col-span-12"
                    : "md:col-span-3 text-right col-span-3"
                }`}
              >
                {t.read ? (
                  <button
                    className="underline font-medium text-lg text-[#03534c] hover:text-[#0aa37a] transition"
                    onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
                  >
                    {openIdx === idx ? "CLOSE" : "READ"}
                  </button>
                ) : (
                  <span className="text-zinc-300 font-medium text-lg">
                    READ
                  </span>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialSection;
