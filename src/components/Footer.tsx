import CustomButton from "./ui/CustomButton";
import { Link } from "react-router";
import { motion } from "framer-motion";
import { useForm, type FieldValues } from "react-hook-form";
import { useRef, useState } from "react";
import Turnstile, { type TurnstileHandle } from "./Turnstile";
import smart360Icon from "../assets/companyLogo/Smart360.webp";

const Footer = () => {
  const [message, setMessage] = useState<string>("");
  const [captchaToken, setCaptchaToken] = useState<string | null>(null);
  const turnstileRef = useRef<TurnstileHandle>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm({
    defaultValues: {
      email: "",
    },
  });

  const onSubmit = async (data: FieldValues) => {
    if (!captchaToken) return;

    try {
      const formData = new FormData();
      formData.append("email", data.email);
      formData.append("formType", "newsletter");
      // Token only. send-enquiry.php does not call Siteverify.
      formData.append("cf-turnstile-response", captchaToken);

      const response = await fetch(
        `send-enquiry.php`,
        {
          method: "POST",
          body: formData,
        }
      );

      const responseData = await response.json();

      if (responseData.status === "error") {
        throw new Error(responseData.message);
      }

      setMessage(responseData.message);

      setTimeout(() => setMessage(""), 3000);

      reset();
      turnstileRef.current?.reset();
    } catch (error) {
      console.error(error);
      if (error instanceof Error) {
        setMessage(error.message);
      }
    }
  };

  return (
    <>
      <footer className="w-full bg-[#03534c] rounded-t-3xl">
        <div className="w-full mx-auto px-5 py-10 sm:px-6 lg:px-8 xl:px-12 bg-[#03534c] rounded-t-3xl">
          <div className="lg:flex lg:items-start lg:gap-8">
            <div className="mt-8 grid grid-cols-2 gap-8 lg:mt-0 lg:grid-cols-6 lg:gap-y-16">
              {/* About */}
              <div className="col-span-2">
                <div className="text-[#e1e1e1] text-4xl font-bold flex items-center gap-2">
                  <img
                    src={smart360Icon}
                    alt="Smart360 Icon"
                    className="w-15 h-15"
                  />
                  SMART 360
                </div>
                <h3 className="text-[#aef6c7] text-xl font-thin underline underline-offset-4 decoration-[#aef6c7] decoration-1">
                  Smart 360 Commercial Brokerage L.L.C.
                </h3>
                <p className="mt-4 text-[#e1e1e1] text-md font-normal leading-none max-w-sm">
                  Smart 360 is your comprehensive solutions partner. We offer
                  brand identity, digital marketing, web development, printing,
                  event services, and expert financial advisory services to help
                  businesses thrive. Our team transforms ideas into impactful
                  results while ensuring your financial success.
                </p>
              </div>

              {/* Useful Links */}
              <div className="col-span-2 sm:col-span-1">
                <h3 className="text-[#aef6c7] text-xl font-normal underline underline-offset-4 decoration-[#aef6c7] decoration-1">
                  Useful Links
                </h3>
                <ul className="text-[#e1e1e1] text-lg font-thin mt-5">
                  <Link to="/">
                    <motion.li
                      className="footer-link group relative flex items-center cursor-pointer"
                      whileHover={{ x: 8 }}
                      whileTap={{ scale: 0.96 }}
                      transition={{
                        type: "spring",
                        stiffness: 300,
                        damping: 20,
                      }}
                    >
                      <span className="relative inline-block transition-colors">
                        Home
                        <span className="absolute left-0 -bottom-0.5 h-[1px] bg-[#aef6c7] w-0 group-hover:w-full transition-all duration-300"></span>
                      </span>
                      <span className="ml-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                        →
                      </span>
                    </motion.li>
                  </Link>
                  <Link to="/about-us">
                    <motion.li
                      className="footer-link group relative flex items-center cursor-pointer"
                      whileHover={{ x: 8 }}
                      whileTap={{ scale: 0.96 }}
                      transition={{
                        type: "spring",
                        stiffness: 300,
                        damping: 20,
                      }}
                    >
                      <span className="relative inline-block transition-colors">
                        About
                        <span className="absolute left-0 -bottom-0.5 h-[1px] bg-[#aef6c7] w-0 group-hover:w-full transition-all duration-300"></span>
                      </span>
                      <span className="ml-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                        →
                      </span>
                    </motion.li>
                  </Link>
                  <Link to="/services">
                    <motion.li
                      className="footer-link group relative flex items-center cursor-pointer"
                      whileHover={{ x: 8 }}
                      whileTap={{ scale: 0.96 }}
                      transition={{
                        type: "spring",
                        stiffness: 300,
                        damping: 20,
                      }}
                    >
                      <span className="relative inline-block transition-colors">
                        Services
                        <span className="absolute left-0 -bottom-0.5 h-[1px] bg-[#aef6c7] w-0 group-hover:w-full transition-all duration-300"></span>
                      </span>
                      <span className="ml-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                        →
                      </span>
                    </motion.li>
                  </Link>

                  <Link to="/financial-advisory">
                    <motion.li
                      className="footer-link group relative flex items-center cursor-pointer"
                      whileHover={{ x: 8 }}
                      whileTap={{ scale: 0.96 }}
                      transition={{
                        type: "spring",
                        stiffness: 300,
                        damping: 20,
                      }}
                    >
                      <span className="relative inline-block transition-colors">
                        Financial Advisory
                        <span className="absolute left-0 -bottom-0.5 h-[1px] bg-[#aef6c7] w-0 group-hover:w-full transition-all duration-300"></span>
                      </span>
                      <span className="ml-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                        →
                      </span>
                    </motion.li>
                  </Link>
                  <Link to="/contact-us">
                    <motion.li
                      className="footer-link group relative flex items-center cursor-pointer"
                      whileHover={{ x: 8 }}
                      whileTap={{ scale: 0.96 }}
                      transition={{
                        type: "spring",
                        stiffness: 300,
                        damping: 20,
                      }}
                    >
                      <span className="relative inline-block transition-colors">
                        Contact
                        <span className="absolute left-0 -bottom-0.5 h-[1px] bg-[#aef6c7] w-0 group-hover:w-full transition-all duration-300"></span>
                      </span>
                      <span className="ml-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                        →
                      </span>
                    </motion.li>
                  </Link>
                </ul>
              </div>

              {/* Legals */}
              <div className="col-span-2 sm:col-span-1">
                <h3 className="text-[#aef6c7] text-xl font-normal underline underline-offset-4 decoration-[#aef6c7] decoration-1">
                  Legals
                </h3>
                <ul className="text-[#e1e1e1] text-lg font-thin mt-5">
                  <Link to="/privacy-policy">
                    <motion.li
                      className="footer-link group relative flex items-center cursor-pointer"
                      whileHover={{ x: 8 }}
                      whileTap={{ scale: 0.96 }}
                      transition={{
                        type: "spring",
                        stiffness: 300,
                        damping: 20,
                      }}
                    >
                      <span className="relative inline-block transition-colors">
                        Privacy Policy
                        <span className="absolute left-0 -bottom-0.5 h-[1px] bg-[#aef6c7] w-0 group-hover:w-full transition-all duration-300"></span>
                      </span>
                      <span className="ml-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                        →
                      </span>
                    </motion.li>
                  </Link>
                  <Link to="/cookie-policy">
                    <motion.li
                      className="footer-link group relative flex items-center cursor-pointer"
                      whileHover={{ x: 8 }}
                      whileTap={{ scale: 0.96 }}
                      transition={{
                        type: "spring",
                        stiffness: 300,
                        damping: 20,
                      }}
                    >
                      <span className="relative inline-block transition-colors">
                        Cookie Policy
                        <span className="absolute left-0 -bottom-0.5 h-[1px] bg-[#aef6c7] w-0 group-hover:w-full transition-all duration-300"></span>
                      </span>
                      <span className="ml-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                        →
                      </span>
                    </motion.li>
                  </Link>
                  <Link to="/terms-and-conditions">
                    <motion.li
                      className="footer-link group relative flex items-center cursor-pointer"
                      whileHover={{ x: 8 }}
                      whileTap={{ scale: 0.96 }}
                      transition={{
                        type: "spring",
                        stiffness: 300,
                        damping: 20,
                      }}
                    >
                      <span className="relative inline-block transition-colors">
                        Terms & Condition
                        <span className="absolute left-0 -bottom-0.5 h-[1px] bg-[#aef6c7] w-0 group-hover:w-full transition-all duration-300"></span>
                      </span>
                      <span className="ml-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                        →
                      </span>
                    </motion.li>
                  </Link>
                </ul>
              </div>

              {/* Social Media */}
              <div className="col-span-2 sm:col-span-1">
                <h3 className="text-[#aef6c7] text-xl font-normal underline underline-offset-4 decoration-[#aef6c7] decoration-1">
                  Social Media
                </h3>
                <ul className="text-[#e1e1e1] text-lg font-thin mt-5">
                  <Link
                    to="https://www.facebook.com/102365441675992/photos/a.109713370941199/109714967607706/?type=3"
                    target="_blank"
                  >
                    <motion.li
                      className="footer-link group relative flex items-center cursor-pointer"
                      whileHover={{ x: 8 }}
                      whileTap={{ scale: 0.96 }}
                      transition={{
                        type: "spring",
                        stiffness: 300,
                        damping: 20,
                      }}
                    >
                      <span className="relative inline-block transition-colors">
                        Facebook
                        <span className="absolute left-0 -bottom-0.5 h-[1px] bg-[#aef6c7] w-0 group-hover:w-full transition-all duration-300"></span>
                      </span>
                      <span className="ml-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                        →
                      </span>
                    </motion.li>
                  </Link>
                  <Link
                    to="https://www.instagram.com/smart360cb/?igsh=MXBoeno4ZnViamVoeA%3D%3D&utm_source=qr#"
                    target="_blank"
                  >
                    <motion.li
                      className="footer-link group relative flex items-center cursor-pointer"
                      whileHover={{ x: 8 }}
                      whileTap={{ scale: 0.96 }}
                      transition={{
                        type: "spring",
                        stiffness: 300,
                        damping: 20,
                      }}
                    >
                      <span className="relative inline-block transition-colors">
                        Instagram
                        <span className="absolute left-0 -bottom-0.5 h-[1px] bg-[#aef6c7] w-0 group-hover:w-full transition-all duration-300"></span>
                      </span>
                      <span className="ml-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                        →
                      </span>
                    </motion.li>
                  </Link>
                  <Link
                    to="https://www.linkedin.com/company/smart360cb/?originalSubdomain=ae"
                    target="_blank"
                  >
                    <motion.li
                      className="footer-link group relative flex items-center cursor-pointer"
                      whileHover={{ x: 8 }}
                      whileTap={{ scale: 0.96 }}
                      transition={{
                        type: "spring",
                        stiffness: 300,
                        damping: 20,
                      }}
                    >
                      <span className="relative inline-block transition-colors">
                        LinkedIn
                        <span className="absolute left-0 -bottom-0.5 h-[1px] bg-[#aef6c7] w-0 group-hover:w-full transition-all duration-300"></span>
                      </span>
                      <span className="ml-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                        →
                      </span>
                    </motion.li>
                  </Link>
                </ul>
              </div>

              {/* Newsletter */}
              <div className="col-span-2 sm:col-span-1">
                <h3 className="text-[#aef6c7] text-xl font-normal mb-5 underline underline-offset-4 decoration-[#aef6c7] decoration-1">
                  Newsletter
                </h3>
                <p className="text-[#e1e1e1] text-md font-normal leading-none">
                  Stay updated with our latest news, industry insights, and
                  exclusive offers.
                </p>
                <form onSubmit={handleSubmit(onSubmit)}>
                  <input type="hidden" name="formType" value="newsletter" />
                  <input
                    type="email"
                    required
                    {...register("email")}
                    placeholder="Enter Your Email"
                    className="w-full mt-5 px-4 py-3 bg-transparent border border-[#aef6c7] rounded-lg text-[#e1e1e1] placeholder:text-[#aef6c7]/50 text-md focus:outline-none focus:border-[#e1e1e1] focus:ring-1 focus:ring-[#e1e1e1] hover:border-[#e1e1e1] transition-all duration-300 ease-in-out"
                  />
                  <Turnstile
                    ref={turnstileRef}
                    theme="dark"
                    size="compact"
                    className="mt-4"
                    onChange={setCaptchaToken}
                  />
                  <CustomButton
                    type="submit"
                    className="h-[50px] w-fit bg-transparent! border! border-[#aef6c7]! text-[#aef6c7]! mt-5"
                    text={isSubmitting ? "Submitting..." : "Subscribe Us"}
                    disabled={isSubmitting || !captchaToken}
                  />
                </form>
                {message && (
                  <p className="text-green-500 text-sm mt-2">{message}</p>
                )}
                {errors.email && (
                  <p className="text-red-500 text-sm mt-2">
                    {errors.email.message}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="w-full h-px bg-[#ceea6881] mt-8"></div>

          {/* Bottom Bar */}
          <div className="w-full flex justify-center items-center py-5 px-10">
            <p className="text-[#e1e1e1] text-md leading-none text-center">
              &copy; {new Date().getFullYear()}{" "}
              <Link to="/" className="text-[#aef6c7] text-md font-normal">
                Smart 360 Commercial Brokerage LLC.
              </Link>{" "}
              All rights reserved.&nbsp; Developed by:&nbsp;
              <a
                href="https://www.codecobble.com"
                target="_blank"
                className="text-[#aef6c7] text-md font-normal"
                rel="noopener noreferrer"
              >
                CodeCobble
              </a>
            </p>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;
