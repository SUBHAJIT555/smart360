import { motion } from "framer-motion";
import Footer from "../components/Footer";
import AboutHero from "../components/AboutHero";

const PrivacyPolicy = () => {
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
        title="Privacy Policy"
        subtitle="Your privacy matters to us. This policy outlines how we collect, use, and protect your personal information. We are committed to maintaining the trust and confidence of our visitors and clients while ensuring transparency in our data practices."
        imageUrl="https://images.unsplash.com/photo-1483389127117-b6a2102724ae?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1548&q=80"
      />
      <div className="relative">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
          className="privacy-policy max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16"
        >
          <h2 className="text-5xl font-thin tracking-tighter text-[#03534c] mb-8">
            Privacy Policy
          </h2>
          <p className="text-lg text-[#03534c] mb-8">
            At Smart 360, we take your privacy seriously. This Privacy Policy
            explains how we collect, use, disclose, and safeguard your
            information when you visit our website.
          </p>
        </motion.div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
          {/* Privacy Sections */}
          <motion.section
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            id="information-collection"
            className="mb-12"
          >
            <h3 className="text-3xl font-thin tracking-tighter text-[#03534c] mb-4">
              Information We Collect
            </h3>
            <p className="text-lg text-[#03534c] mb-4">
              We collect information that you provide directly to us, including
              but not limited to:
            </p>
            <ul className="list-disc list-inside text-lg text-[#03534c] space-y-2 ml-4">
              <li>Name and contact information</li>
              <li>Email address</li>
              <li>Phone number</li>
              <li>Company information</li>
              <li>Any other information you choose to provide</li>
            </ul>
          </motion.section>

          <motion.section
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            id="information-use"
            className="mb-12"
          >
            <h3 className="text-3xl font-thin tracking-tighter text-[#03534c] mb-4">
              How We Use Your Information
            </h3>
            <p className="text-lg text-[#03534c] mb-4">
              We use the information we collect to:
            </p>
            <ul className="list-disc list-inside text-lg text-[#03534c] space-y-2 ml-4">
              <li>Provide and maintain our services</li>
              <li>Process your requests and transactions</li>
              <li>Send you technical notices and support messages</li>
              <li>Communicate with you about products, services, and events</li>
              <li>Improve our website and services</li>
            </ul>
          </motion.section>

          <motion.section
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            id="information-sharing"
            className="mb-12"
          >
            <h3 className="text-3xl font-thin tracking-tighter text-[#03534c] mb-4">
              Information Sharing
            </h3>
            <p className="text-lg text-[#03534c] mb-4">
              We do not sell, trade, or otherwise transfer your personal
              information to outside parties. We may share your information
              with:
            </p>
            <ul className="list-disc list-inside text-lg text-[#03534c] space-y-2 ml-4">
              <li>Service providers who assist in our operations</li>
              <li>Professional advisors and consultants</li>
              <li>Law enforcement when required by law</li>
            </ul>
          </motion.section>

          <motion.section
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            id="data-security"
            className="mb-12"
          >
            <h3 className="text-3xl font-thin tracking-tighter text-[#03534c] mb-4">
              Data Security
            </h3>
            <p className="text-lg text-[#03534c] mb-4">
              We implement appropriate technical and organizational measures to
              protect your personal information against unauthorized access,
              alteration, disclosure, or destruction.
            </p>
          </motion.section>

          <motion.section
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            id="cookies"
            className="mb-12"
          >
            <h3 className="text-3xl font-thin tracking-tighter text-[#03534c] mb-4">
              Cookies and Tracking
            </h3>
            <p className="text-lg text-[#03534c] mb-4">
              We use cookies and similar tracking technologies to track activity
              on our website and hold certain information. You can instruct your
              browser to refuse all cookies or to indicate when a cookie is
              being sent.
            </p>
          </motion.section>

          <motion.section
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            id="your-rights"
            className="mb-12"
          >
            <h3 className="text-3xl font-thin tracking-tighter text-[#03534c] mb-4">
              Your Rights
            </h3>
            <p className="text-lg text-[#03534c] mb-4">
              You have the right to:
            </p>
            <ul className="list-disc list-inside text-lg text-[#03534c] space-y-2 ml-4">
              <li>Access your personal information</li>
              <li>Correct inaccurate information</li>
              <li>Request deletion of your information</li>
              <li>Object to processing of your information</li>
              <li>Request restriction of processing</li>
            </ul>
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
                We are committed to protecting your privacy and handling your
                data with transparency and care.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#0AA79A]"></span>
              <p className="text-xl text-[#03534c] underline underline-offset-5 decoration-1 decoration-[#0AA79A]">
                Your personal information is collected and processed in
                accordance with applicable data protection laws.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#0AA79A]"></span>
              <p className="text-xl text-[#03534c] underline underline-offset-5 decoration-1 decoration-[#0AA79A]">
                We regularly review and update our privacy practices to ensure
                compliance with evolving regulations.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#0AA79A]"></span>
              <p className="text-xl text-[#03534c] underline underline-offset-5 decoration-1 decoration-[#0AA79A]">
                For any privacy-related inquiries, please contact our data
                protection officer.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default PrivacyPolicy;
