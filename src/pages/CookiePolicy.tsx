import { motion } from "framer-motion";
import Footer from "../components/Footer";
import AboutHero from "../components/AboutHero";

const CookiePolicy = () => {
  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <>
      <AboutHero
        title="Cookie Policy"
        subtitle="This Cookie Policy explains how Smart 360 uses cookies and similar technologies to recognize you when you visit our website. It explains what these technologies are and why we use them, as well as your rights to control our use of them."
        imageUrl="https://images.unsplash.com/photo-1483389127117-b6a2102724ae?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1548&q=80"
      />
      <div className="relative">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
          className="cookie-policy max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16"
        >
          <h2 className="text-5xl font-thin tracking-tighter text-[#03534c] mb-8">
            Cookie Policy
          </h2>
          <p className="text-lg text-[#03534c] mb-8">
            This Cookie Policy explains how Smart 360 uses cookies and similar
            technologies to recognize you when you visit our website. It
            explains what these technologies are and why we use them, as well as
            your rights to control our use of them.
          </p>
        </motion.div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
          {/* Cookie Policy Sections */}
          <motion.section
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            id="what-are-cookies"
            className="mb-12"
          >
            <h3 className="text-3xl font-thin tracking-tighter text-[#03534c] mb-4">
              What Are Cookies
            </h3>
            <p className="text-lg text-[#03534c] mb-4">
              Cookies are small data files that are placed on your computer or
              mobile device when you visit a website. Cookies are widely used by
              website owners to make their websites work, or to work more
              efficiently, as well as to provide reporting information.
            </p>
          </motion.section>

          <motion.section
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            id="types-of-cookies"
            className="mb-12"
          >
            <h3 className="text-3xl font-thin tracking-tighter text-[#03534c] mb-4">
              Types of Cookies We Use
            </h3>
            <p className="text-lg text-[#03534c] mb-4">
              We use the following types of cookies:
            </p>
            <ul className="list-disc list-inside text-lg text-[#03534c] space-y-2 ml-4">
              <li>
                Essential Cookies: Required for the website to function properly
              </li>
              <li>
                Performance Cookies: Help us understand how visitors interact
                with our website
              </li>
              <li>
                Functionality Cookies: Remember your preferences and settings
              </li>
              <li>
                Targeting Cookies: Used to deliver relevant advertisements
              </li>
            </ul>
          </motion.section>

          <motion.section
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            id="how-we-use-cookies"
            className="mb-12"
          >
            <h3 className="text-3xl font-thin tracking-tighter text-[#03534c] mb-4">
              How We Use Cookies
            </h3>
            <p className="text-lg text-[#03534c] mb-4">
              We use cookies for the following purposes:
            </p>
            <ul className="list-disc list-inside text-lg text-[#03534c] space-y-2 ml-4">
              <li>To provide you with a better user experience</li>
              <li>To analyze website traffic and usage patterns</li>
              <li>To remember your preferences and settings</li>
              <li>To improve our website's performance and security</li>
              <li>To deliver personalized content and advertisements</li>
            </ul>
          </motion.section>

          <motion.section
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            id="third-party-cookies"
            className="mb-12"
          >
            <h3 className="text-3xl font-thin tracking-tighter text-[#03534c] mb-4">
              Third-Party Cookies
            </h3>
            <p className="text-lg text-[#03534c] mb-4">
              Some cookies are placed by third-party services that appear on our
              pages. We use trusted third-party services that track this
              information on our behalf. These third parties may include:
            </p>
            <ul className="list-disc list-inside text-lg text-[#03534c] space-y-2 ml-4">
              <li>Analytics providers</li>
              <li>Advertising networks</li>
              <li>Social media platforms</li>
              <li>Payment processors</li>
            </ul>
          </motion.section>

          <motion.section
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            id="cookie-controls"
            className="mb-12"
          >
            <h3 className="text-3xl font-thin tracking-tighter text-[#03534c] mb-4">
              Managing Cookies
            </h3>
            <p className="text-lg text-[#03534c] mb-4">
              You can control and/or delete cookies as you wish. You can delete
              all cookies that are already on your computer and you can set most
              browsers to prevent them from being placed. However, if you do
              this, you may have to manually adjust some preferences every time
              you visit our website and some services and functionalities may
              not work.
            </p>
          </motion.section>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="flex flex-col gap-4"
          >
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#0AA79A]"></span>
              <p className="text-xl text-[#03534c] underline underline-offset-5 decoration-1 decoration-[#0AA79A]">
                We use cookies to enhance your browsing experience and provide
                essential website functionality.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#0AA79A]"></span>
              <p className="text-xl text-[#03534c] underline underline-offset-5 decoration-1 decoration-[#0AA79A]">
                You can control your cookie preferences through your browser
                settings at any time.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#0AA79A]"></span>
              <p className="text-xl text-[#03534c] underline underline-offset-5 decoration-1 decoration-[#0AA79A]">
                We regularly review and update our cookie policy to ensure
                compliance with privacy regulations.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#0AA79A]"></span>
              <p className="text-xl text-[#03534c] underline underline-offset-5 decoration-1 decoration-[#0AA79A]">
                For any questions about our cookie policy, please contact our
                data protection officer.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default CookiePolicy;
