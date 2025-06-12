import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const testimonials = [
  {
    company: "Karman Ventures",
    reviewer: "William Barnes",
    read: true,
    details: {
      tags: ["VENTURE CAPITAL", "PITCH DECK", "STRATEGY"],
      image: "https://randomuser.me/api/portraits/men/32.jpg",
      text: `Smart 360 provided us with a compelling pitch deck that helped us communicate our vision to investors. Their strategic input and design expertise were invaluable throughout the process.`,
    },
  },
  {
    company: "Planetly",
    reviewer: "Nina Walloch",
    read: true,
    details: {
      tags: [
        "AGENCY",
        "BIG NEWS DECK",
        "BRANDED TEMPLATE",
        "INVESTOR DECK",
        "PRODUCT PRESENTATION",
        "SALES DECK",
        "STARTUP PITCH",
      ],
      image: "https://randomuser.me/api/portraits/women/44.jpg",
      text: `Ihor and his team tackled the projects with great professionalism and creativity. They understood our brand value and turned this into excellent slide designs. The process was seamless and very effective, so we decided to roll this out across all our presentation decks. Furthermore, their understanding, professionalism, and creativity have secured a continued partnership.`,
    },
  },
  {
    company: "Workiz Easy",
    reviewer: "Tomer Levy",
    read: true,
    details: {
      tags: ["SALES ENABLEMENT", "TRAINING DECK", "CUSTOM DESIGN"],
      image: "https://randomuser.me/api/portraits/men/45.jpg",
      text: `The Smart 360 team created a training deck that was both visually engaging and easy to follow. Our sales team found it extremely helpful and motivating.`,
    },
  },
  {
    company: "GreenTech Solutions",
    reviewer: "Sarah Kim",
    read: true,
    details: {
      tags: ["PITCH DECK", "CORPORATE DESIGN", "MARKETING MATERIALS"],
      image: "https://randomuser.me/api/portraits/women/65.jpg",
      text: `The Smart 360 team delivered beyond our expectations. Their attention to detail and creative approach helped us secure new investors and elevate our brand. We highly recommend their services!`,
    },
  },
  {
    company: "NextGen Apps",
    reviewer: "Alex Johnson",
    read: true,
    details: {
      tags: ["APP LAUNCH", "PRODUCT PRESENTATION", "BRANDING"],
      image: "https://randomuser.me/api/portraits/men/85.jpg",
      text: `We worked with Smart 360 for our app launch presentation. The branding and storytelling were spot on, and the visuals made a huge impact at our event.`,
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
                <span className="underline text-lg">{t.company}</span>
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
                  className={`font-medium text-lg text-center ${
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
                              className="inline-block border border-zinc-600 rounded-full px-4 py-1 text-md mb-1"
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
                          <p className="max-w-xl text-zinc-700 text-lg text-left">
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
                    className="underline font-medium text-lg text-[#03534c] hover:text-[#03534c] transition"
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
