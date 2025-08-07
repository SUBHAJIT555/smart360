import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface ServiceData {
  id: number;
  title: string;
  description: string;
  services?: string[];
  offerings?: string[];
  expertise?: string[];
  keyOfferings?: string[];
  realEstateAdvisory?: string[];
  mortgageAdvisory?: string[];
}

const Steps = () => {
  const [activeService, setActiveService] = useState(1);

  const servicesData: ServiceData[] = [
    {
      id: 1,
      title: "Bank Account Opening",
      description:
        "Opening a local or international bank account has become increasingly complex due to evolving compliance requirements. At Smart Three Sixty, we simplify the process by working closely with our trusted banking partners, ensuring faster turnarounds and full transparency.",
      services: [
        "UAE and offshore corporate account setup",
        "Personal accounts for residents and non-residents",
        "End-to-end assistance with documentation, KYC & compliance",
        "Strategic bank selection based on client profile and needs",
      ],
    },
    {
      id: 2,
      title: "Trading Account Setup",
      description:
        "Whether you're an individual investor or a professional trader, we help you open and manage regulated trading accounts across global markets. Our goal is to ensure that you're equipped with the right tools, platforms, and broker support for effective trading.",
      offerings: [
        "Setup of equity, forex, and commodity trading accounts",
        "Broker comparison and selection",
        "Compliance and onboarding documentation",
        "Platform walkthroughs and basic risk advisory",
      ],
    },
    {
      id: 3,
      title: "Private Banking Solutions",
      description:
        "Smart Three Sixty connects high-net-worth individuals and family offices to elite private banking solutions through our network of international banking institutions. Our services are designed to support wealth preservation, international banking needs, and long-term legacy planning.",
      expertise: [
        "Multi-currency accounts and global fund access",
        "Tailored wealth structuring and trust solutions",
        "Investment advisory for private placements & exclusive funds",
        "Estate planning, succession solutions, and offshore services",
      ],
    },
    {
      id: 4,
      title: "Investment Advisory",
      description:
        "Our Investment Advisory is client-first, research-driven, and completely personalized. Whether your goals are capital preservation, passive income, or aggressive growth, we align your investments with your life and business objectives.",
      keyOfferings: [
        "Portfolio design across equity, fixed income, and alternatives",
        "Risk-matched asset allocation",
        "Advisory on mutual funds, ETFs, structured notes, and private equity",
        "Ongoing monitoring and rebalancing support",
      ],
    },
    {
      id: 5,
      title: "Real Estate & Mortgage Advisory",
      description:
        "Smart Three Sixty delivers comprehensive Real Estate & Mortgage Advisory services that help individuals and businesses make profitable, informed property decisions—backed by real-time market insights and access to top developers and lenders.",
      realEstateAdvisory: [
        "Investment consulting across residential, commercial & off-plan properties",
        "ROI-focused portfolio planning and asset selection",
        "Buy-to-let, resale, and long-term holding strategies",
        "Full transaction support—from shortlisting to post-sale services",
      ],
      mortgageAdvisory: [
        "Retail and corporate mortgage planning",
        "Loan structuring and refinancing guidance",
        "Comparisons across leading UAE banks",
        "Bulk mortgage and commercial financing for business owners and developers",
      ],
    },
  ];

  const getActiveService = () => {
    return (
      servicesData.find((service) => service.id === activeService) ||
      servicesData[0]
    );
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  };

  const buttonVariants = {
    rest: { scale: 1 },
    hover: { scale: 1.05 },
    tap: { scale: 0.95 },
  };

  const contentVariants = {
    hidden: { opacity: 0, x: 20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.6,
      },
    },
    exit: {
      opacity: 0,
      x: -20,
      transition: {
        duration: 0.3,
      },
    },
  };

  return (
    <motion.div
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      variants={containerVariants}
    >
      {/* Section Header */}
      <motion.div
        className="text-center mb-12 sm:mb-16 lg:mb-20"
        variants={itemVariants}
      >
        <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-thin text-[#03534c] tracking-tighter mb-4">
          Our Comprehensive Services
        </h2>
        <motion.div
          className="w-24 h-1 bg-[#03534c] mx-auto rounded-full mb-6"
          initial={{ width: 0 }}
          whileInView={{ width: "6rem" }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
        ></motion.div>
        <p className="text-lg sm:text-xl lg:text-2xl text-[#03534c] max-w-3xl mx-auto leading-relaxed">
          Comprehensive financial solutions tailored to your unique needs and
          goals
        </p>
      </motion.div>

      {/* Mobile Layout */}
      <div className="lg:hidden">
        {/* Mobile Service Selector */}
        <motion.div className="mb-8" variants={itemVariants}>
          <div className="flex overflow-x-auto space-x-3 pb-4 scrollbar-hide">
            {servicesData.map((service) => (
              <motion.button
                key={service.id}
                onClick={() => setActiveService(service.id)}
                variants={buttonVariants}
                whileHover="hover"
                whileTap="tap"
                className={`flex-shrink-0 px-6 py-3 rounded-full transition-all duration-300 ease-out ${
                  activeService === service.id
                    ? "bg-[#03534c] text-[#aef6c7] shadow-lg"
                    : "bg-[#e1e1e1]/50 border-white text-[#03534c] hover:bg-[#e1e1e1] border-2 hover:border-[#03534c]/30"
                }`}
              >
                <span className="text-sm font-semibold whitespace-nowrap">
                  {String(service.id).padStart(2, "0")} {service.title}
                </span>
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Mobile Content */}
        <motion.div
          className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-2xl p-6 border-2 border-[#03534c]/20 relative overflow-hidden"
          variants={itemVariants}
        >
          {/* Decorative background elements */}
          <motion.div
            className="absolute top-0 right-0 w-24 h-24 bg-[#aef6c7]/10 rounded-full -translate-y-12 translate-x-12"
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          ></motion.div>
          <motion.div
            className="absolute bottom-0 left-0 w-20 h-20 bg-[#03534c]/5 rounded-full translate-y-8 -translate-x-8"
            animate={{ rotate: -360 }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          ></motion.div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeService}
              variants={contentVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="relative"
            >
              <div className="mb-6">
                <h2 className="text-2xl sm:text-3xl font-bold text-[#03534c] mb-4 tracking-tight">
                  {String(getActiveService().id).padStart(2, "0")}{" "}
                  {getActiveService().title}
                </h2>
                <p className="text-[#03534c] leading-relaxed text-base opacity-90">
                  {getActiveService().description}
                </p>
              </div>

              {/* Services/Offerings Section */}
              {getActiveService().services && (
                <motion.div className="mb-6" variants={itemVariants}>
                  <h3 className="text-lg sm:text-xl font-semibold text-[#03534c] mb-4">
                    Our Services Include:
                  </h3>
                  <ul className="space-y-3">
                    {getActiveService().services?.map((service, index) => (
                      <motion.li
                        key={index}
                        className="flex items-start space-x-3 group"
                        variants={itemVariants}
                        whileHover={{ x: 5 }}
                        transition={{ duration: 0.2 }}
                      >
                        <motion.span
                          className="bg-[#03534c] h-2 w-2 rounded-full font-bold mt-1 text-lg group-hover:scale-110 transition-transform duration-200 shrink-0"
                          whileHover={{ scale: 1.2 }}
                        ></motion.span>
                        <span className="text-[#03534c] text-sm sm:text-base group-hover:text-[#03534c] transition-colors duration-200">
                          {service}
                        </span>
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              )}

              {getActiveService().offerings && (
                <motion.div className="mb-6" variants={itemVariants}>
                  <h3 className="text-lg sm:text-xl font-semibold text-[#03534c] mb-4">
                    We Provide:
                  </h3>
                  <ul className="space-y-3">
                    {getActiveService().offerings?.map((offering, index) => (
                      <motion.li
                        key={index}
                        className="flex items-start space-x-3 group"
                        variants={itemVariants}
                        whileHover={{ x: 5 }}
                        transition={{ duration: 0.2 }}
                      >
                        <motion.span
                          className="bg-[#03534c] h-2 w-2 rounded-full font-bold mt-1 text-lg group-hover:scale-110 transition-transform duration-200 shrink-0"
                          whileHover={{ scale: 1.2 }}
                        ></motion.span>
                        <span className="text-[#03534c] text-sm sm:text-base group-hover:text-[#03534c] transition-colors duration-200">
                          {offering}
                        </span>
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              )}

              {getActiveService().expertise && (
                <motion.div className="mb-6" variants={itemVariants}>
                  <h3 className="text-lg sm:text-xl font-semibold text-[#03534c] mb-4">
                    Our Expertise Includes:
                  </h3>
                  <ul className="space-y-3">
                    {getActiveService().expertise?.map((expertise, index) => (
                      <motion.li
                        key={index}
                        className="flex items-start space-x-3 group"
                        variants={itemVariants}
                        whileHover={{ x: 5 }}
                        transition={{ duration: 0.2 }}
                      >
                        <motion.span
                          className="bg-[#03534c] h-2 w-2 rounded-full font-bold mt-1 text-lg group-hover:scale-110 transition-transform duration-200 shrink-0"
                          whileHover={{ scale: 1.2 }}
                        ></motion.span>
                        <span className="text-[#03534c] text-sm sm:text-base group-hover:text-[#03534c] transition-colors duration-200">
                          {expertise}
                        </span>
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              )}

              {getActiveService().keyOfferings && (
                <motion.div className="mb-6" variants={itemVariants}>
                  <h3 className="text-lg sm:text-xl font-semibold text-[#03534c] mb-4">
                    Key Offerings:
                  </h3>
                  <ul className="space-y-3">
                    {getActiveService().keyOfferings?.map((offering, index) => (
                      <motion.li
                        key={index}
                        className="flex items-start space-x-3 group"
                        variants={itemVariants}
                        whileHover={{ x: 5 }}
                        transition={{ duration: 0.2 }}
                      >
                        <motion.span
                          className="bg-[#03534c] h-2 w-2 rounded-full font-bold mt-1 text-lg group-hover:scale-110 transition-transform duration-200 shrink-0"
                          whileHover={{ scale: 1.2 }}
                        ></motion.span>
                        <span className="text-[#03534c] text-sm sm:text-base group-hover:text-[#03534c] transition-colors duration-200">
                          {offering}
                        </span>
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              )}

              {/* Special handling for Real Estate & Mortgage Advisory */}
              {getActiveService().realEstateAdvisory && (
                <motion.div className="space-y-6" variants={itemVariants}>
                  <div>
                    <h3 className="text-lg sm:text-xl font-semibold text-[#03534c] mb-4">
                      Real Estate Advisory:
                    </h3>
                    <ul className="space-y-3">
                      {getActiveService().realEstateAdvisory?.map(
                        (advisory, index) => (
                          <motion.li
                            key={index}
                            className="flex items-start space-x-3 group"
                            variants={itemVariants}
                            whileHover={{ x: 5 }}
                            transition={{ duration: 0.2 }}
                          >
                            <motion.span
                              className="bg-[#03534c] h-2 w-2 rounded-full font-bold mt-1 text-lg group-hover:scale-110 transition-transform duration-200 shrink-0"
                              whileHover={{ scale: 1.2 }}
                            ></motion.span>
                            <span className="text-[#03534c] text-sm sm:text-base group-hover:text-[#03534c] transition-colors duration-200">
                              {advisory}
                            </span>
                          </motion.li>
                        )
                      )}
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-lg sm:text-xl font-semibold text-[#03534c] mb-4">
                      Mortgage Advisory:
                    </h3>
                    <ul className="space-y-3">
                      {getActiveService().mortgageAdvisory?.map(
                        (advisory, index) => (
                          <motion.li
                            key={index}
                            className="flex items-start space-x-3 group"
                            variants={itemVariants}
                            whileHover={{ x: 5 }}
                            transition={{ duration: 0.2 }}
                          >
                            <motion.span
                              className="bg-[#03534c] h-2 w-2 rounded-full font-bold mt-1 text-lg group-hover:scale-110 transition-transform duration-200 shrink-0"
                              whileHover={{ scale: 1.2 }}
                            ></motion.span>
                            <span className="text-[#03534c] text-sm sm:text-base group-hover:text-[#03534c] transition-colors duration-200">
                              {advisory}
                            </span>
                          </motion.li>
                        )
                      )}
                    </ul>
                  </div>
                </motion.div>
              )}

              {/* Additional note for Real Estate section */}
              {getActiveService().id === 5 && (
                <motion.div
                  className="mt-6 p-4 bg-[#aef6c7]/10 rounded-xl border-l-4 border-[#03534c] backdrop-blur-sm"
                  variants={itemVariants}
                >
                  <p className="text-[#03534c] italic text-sm leading-relaxed">
                    We guide you at every stage—helping you find the right
                    property, secure optimal financing, and close your
                    transaction with confidence.
                  </p>
                </motion.div>
              )}
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Desktop Layout */}
      <div className="hidden lg:grid lg:grid-cols-3 gap-8 xl:gap-12">
        {/* Left Navigation Panel */}
        <motion.div className="lg:col-span-1" variants={itemVariants}>
          <div className="space-y-4">
            {servicesData.map((service) => (
              <motion.button
                key={service.id}
                onClick={() => setActiveService(service.id)}
                variants={buttonVariants}
                whileHover="hover"
                whileTap="tap"
                className={`w-full text-left p-5 lg:p-6 rounded-xl transition-all duration-500 ease-out ${
                  activeService === service.id
                    ? "bg-[#03534c] text-[#aef6c7] shadow-xl border-2 border-[#aef6c7]"
                    : "bg-[#e1e1e1]/50 border-white text-[#03534c] hover:bg-[#e1e1e1] border-2 hover:border-[#03534c]/30"
                }`}
              >
                <div className="flex items-center space-x-4">
                  <span
                    className={`text-xl lg:text-2xl font-bold ${
                      activeService === service.id
                        ? "text-[#aef6c7]"
                        : "text-[#03534c]"
                    }`}
                  >
                    {String(service.id).padStart(2, "0")}
                  </span>
                  <span className="font-semibold text-base lg:text-lg">
                    {service.title}
                  </span>
                </div>
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Right Content Panel */}
        <motion.div className="lg:col-span-2" variants={itemVariants}>
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-2xl p-8 lg:p-10 border-2 border-[#03534c]/20 relative overflow-hidden">
            {/* Decorative background elements */}
            <motion.div
              className="absolute top-0 right-0 w-32 h-32 bg-[#aef6c7]/10 rounded-full -translate-y-16 translate-x-16"
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            ></motion.div>
            <motion.div
              className="absolute bottom-0 left-0 w-24 h-24 bg-[#03534c]/5 rounded-full translate-y-12 -translate-x-12"
              animate={{ rotate: -360 }}
              transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            ></motion.div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeService}
                variants={contentVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="relative"
              >
                <div className="mb-8">
                  <h2 className="text-3xl lg:text-4xl xl:text-5xl font-bold text-[#03534c] mb-6 tracking-tight">
                    {String(getActiveService().id).padStart(2, "0")}
                    {"."}
                    {getActiveService().title}
                  </h2>
                  <p className="text-[#03534c] leading-relaxed text-lg lg:text-xl opacity-90">
                    {getActiveService().description}
                  </p>
                </div>
                <div className="w-full h-px bg-[#4caf50] mx-auto rounded-full mb-6"></div>

                {/* Services/Offerings Section */}
                {getActiveService().services && (
                  <motion.div className="mb-8" variants={itemVariants}>
                    <h3 className="text-2xl lg:text-3xl font-semibold text-[#03534c] mb-6">
                      Our Services Include:
                    </h3>
                    <ul className="space-y-4">
                      {getActiveService().services?.map((service, index) => (
                        <motion.li
                          key={index}
                          className="flex items-start space-x-4 group"
                          variants={itemVariants}
                          whileHover={{ x: 5 }}
                          transition={{ duration: 0.2 }}
                        >
                          <motion.span
                            className="bg-[#03534c] h-2 w-2 rounded-full font-bold mt-1 text-lg group-hover:scale-110 transition-transform duration-200 shrink-0"
                            whileHover={{ scale: 1.2 }}
                          ></motion.span>
                          <span className="text-[#03534c] text-base lg:text-lg group-hover:text-[#03534c] transition-colors duration-200">
                            {service}
                          </span>
                        </motion.li>
                      ))}
                    </ul>
                  </motion.div>
                )}

                {getActiveService().offerings && (
                  <motion.div className="mb-8" variants={itemVariants}>
                    <h3 className="text-2xl lg:text-3xl font-semibold text-[#03534c] mb-6">
                      We Provide:
                    </h3>
                    <ul className="space-y-4">
                      {getActiveService().offerings?.map((offering, index) => (
                        <motion.li
                          key={index}
                          className="flex items-start space-x-4 group"
                          variants={itemVariants}
                          whileHover={{ x: 5 }}
                          transition={{ duration: 0.2 }}
                        >
                          <motion.span
                            className="bg-[#03534c] h-2 w-2 rounded-full font-bold mt-1 text-lg group-hover:scale-110 transition-transform duration-200 shrink-0"
                            whileHover={{ scale: 1.2 }}
                          ></motion.span>
                          <span className="text-[#03534c] text-base lg:text-lg group-hover:text-[#03534c] transition-colors duration-200">
                            {offering}
                          </span>
                        </motion.li>
                      ))}
                    </ul>
                  </motion.div>
                )}

                {getActiveService().expertise && (
                  <motion.div className="mb-8" variants={itemVariants}>
                    <h3 className="text-2xl lg:text-3xl font-semibold text-[#03534c] mb-6">
                      Our Expertise Includes:
                    </h3>
                    <ul className="space-y-4">
                      {getActiveService().expertise?.map((expertise, index) => (
                        <motion.li
                          key={index}
                          className="flex items-start space-x-4 group"
                          variants={itemVariants}
                          whileHover={{ x: 5 }}
                          transition={{ duration: 0.2 }}
                        >
                          <motion.span
                            className="bg-[#03534c] h-2 w-2 rounded-full font-bold mt-1 text-lg group-hover:scale-110 transition-transform duration-200 shrink-0"
                            whileHover={{ scale: 1.2 }}
                          ></motion.span>
                          <span className="text-[#03534c] text-base lg:text-lg group-hover:text-[#03534c] transition-colors duration-200">
                            {expertise}
                          </span>
                        </motion.li>
                      ))}
                    </ul>
                  </motion.div>
                )}

                {getActiveService().keyOfferings && (
                  <motion.div className="mb-8" variants={itemVariants}>
                    <h3 className="text-2xl lg:text-3xl font-semibold text-[#03534c] mb-6">
                      Key Offerings:
                    </h3>
                    <ul className="space-y-4">
                      {getActiveService().keyOfferings?.map(
                        (offering, index) => (
                          <motion.li
                            key={index}
                            className="flex items-start space-x-4 group"
                            variants={itemVariants}
                            whileHover={{ x: 5 }}
                            transition={{ duration: 0.2 }}
                          >
                            <motion.span
                              className="bg-[#03534c] h-2 w-2 rounded-full font-bold mt-1 text-lg group-hover:scale-110 transition-transform duration-200 shrink-0"
                              whileHover={{ scale: 1.2 }}
                            ></motion.span>
                            <span className="text-[#03534c] text-base lg:text-lg group-hover:text-[#03534c] transition-colors duration-200">
                              {offering}
                            </span>
                          </motion.li>
                        )
                      )}
                    </ul>
                  </motion.div>
                )}

                {/* Special handling for Real Estate & Mortgage Advisory */}
                {getActiveService().realEstateAdvisory && (
                  <motion.div className="space-y-8" variants={itemVariants}>
                    <div>
                      <h3 className="text-2xl lg:text-3xl font-semibold text-[#03534c] mb-6">
                        Real Estate Advisory:
                      </h3>
                      <ul className="space-y-4">
                        {getActiveService().realEstateAdvisory?.map(
                          (advisory, index) => (
                            <motion.li
                              key={index}
                              className="flex items-start space-x-4 group"
                              variants={itemVariants}
                              whileHover={{ x: 5 }}
                              transition={{ duration: 0.2 }}
                            >
                              <motion.span
                                className="bg-[#03534c] h-2 w-2 rounded-full font-bold mt-1 text-lg group-hover:scale-110 transition-transform duration-200 shrink-0"
                                whileHover={{ scale: 1.2 }}
                              ></motion.span>
                              <span className="text-[#03534c] text-base lg:text-lg group-hover:text-[#03534c] transition-colors duration-200">
                                {advisory}
                              </span>
                            </motion.li>
                          )
                        )}
                      </ul>
                    </div>

                    <div>
                      <h3 className="text-2xl lg:text-3xl font-semibold text-[#03534c] mb-6">
                        Mortgage Advisory:
                      </h3>
                      <ul className="space-y-4">
                        {getActiveService().mortgageAdvisory?.map(
                          (advisory, index) => (
                            <motion.li
                              key={index}
                              className="flex items-start space-x-4 group"
                              variants={itemVariants}
                              whileHover={{ x: 5 }}
                              transition={{ duration: 0.2 }}
                            >
                              <motion.span
                                className="bg-[#03534c] h-2 w-2 rounded-full font-bold mt-1 text-lg group-hover:scale-110 transition-transform duration-200 shrink-0"
                                whileHover={{ scale: 1.2 }}
                              ></motion.span>
                              <span className="text-[#03534c] text-base lg:text-lg group-hover:text-[#03534c] transition-colors duration-200">
                                {advisory}
                              </span>
                            </motion.li>
                          )
                        )}
                      </ul>
                    </div>
                  </motion.div>
                )}

                {/* Additional note for Real Estate section */}
                {getActiveService().id === 5 && (
                  <motion.div
                    className="mt-8 p-6 bg-[#aef6c7]/10 rounded-xl border-l-4 border-[#03534c] backdrop-blur-sm"
                    variants={itemVariants}
                  >
                    <p className="text-[#03534c] italic text-base lg:text-lg leading-relaxed">
                      We guide you at every stage—helping you find the right
                      property, secure optimal financing, and close your
                      transaction with confidence.
                    </p>
                  </motion.div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      </div>

      <style>{`
        /* Hide scrollbar for mobile service selector */
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </motion.div>
  );
};

export default Steps;
