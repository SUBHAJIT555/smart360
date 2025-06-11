import CustomButton from "./ui/CustomButton";
import { Link } from "react-router";

const Footer = () => {
  return (
    <div className="w-full bg-[#03534c] rounded-t-3xl">
      <div className="w-full bg-[#03534c] flex flex-col md:flex-row gap-10 px-20 py-10 rounded-t-3xl">
        <div className="footerAbout w-full md:w-1/4">
          <div className="footerAboutLogo text-[#e1e1e1] text-4xl font-bold">
            SMART 360
          </div>
          <h3 className="text-[#aef6c7] text-xl font-thin mt-5 underline underline-offset-4 decoration-[#aef6c7] decoration-1">
            Smart 360 Commercial Brokerage LLC
          </h3>
          <p className="text-[#e1e1e1] text-md font-normal leading-none">
            Smart 360 is your creative and digital solutions partner. We offer
            brand identity, digital marketing, web development, printing, and
            event services to help businesses thrive. Our team transforms ideas
            into impactful results.
          </p>
        </div>
        <div className="usefulLink w-full md:w-1/4">
          <h3 className="text-[#aef6c7] text-xl font-normal underline underline-offset-4 decoration-[#aef6c7] decoration-1">
            Useful Links
          </h3>
          <ul className="text-[#e1e1e1] text-lg font-thin mt-5">
            <Link to="/">
              <li className="group flex items-center gap-2 cursor-pointer relative hover:translate-x-1 transition-transform duration-300">
                <div className="relative">
                  <span className="group-hover:translate-x-2 transition-transform duration-300">
                    Home
                  </span>
                  <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-[#aef6c7] group-hover:w-full transition-all duration-300"></span>
                </div>
                <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-[#aef6c7]">
                  →
                </span>
              </li>
            </Link>

            <Link to="/about-us">
              <li className="group flex items-center gap-2 cursor-pointer relative hover:translate-x-1 transition-transform duration-300">
                <div className="relative">
                  <span className="group-hover:translate-x-2 transition-transform duration-300">
                    About
                  </span>
                  <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-[#aef6c7] group-hover:w-full transition-all duration-300"></span>
                </div>
                <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-[#aef6c7]">
                  →
                </span>
              </li>
            </Link>

            <Link to="/services">
              <li className="group flex items-center gap-2 cursor-pointer relative hover:translate-x-1 transition-transform duration-300">
                <div className="relative">
                  <span className="group-hover:translate-x-2 transition-transform duration-300">
                    Services
                  </span>
                  <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-[#aef6c7] group-hover:w-full transition-all duration-300"></span>
                </div>
                <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-[#aef6c7]">
                  →
                </span>
              </li>
            </Link>

            <Link to="/contact-us">
              <li className="group flex items-center gap-2 cursor-pointer relative hover:translate-x-1 transition-transform duration-300">
                <div className="relative">
                  <span className="group-hover:translate-x-2 transition-transform duration-300">
                    Contact
                  </span>
                  <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-[#aef6c7] group-hover:w-full transition-all duration-300"></span>
                </div>
                <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-[#aef6c7]">
                  →
                </span>
              </li>
            </Link>
          </ul>
        </div>
        {/* legals */}
        <div className="legals w-full md:w-1/4">
          <h3 className="text-[#aef6c7] text-xl font-normal underline underline-offset-4 decoration-[#aef6c7] decoration-1">
            Legals
          </h3>
          <ul className="text-[#e1e1e1] text-lg font-thin mt-5">
            <Link to="/privacy-policy">
              <li className="group flex items-center gap-2 cursor-pointer relative hover:translate-x-1 transition-transform duration-300">
                <div className="relative">
                  <span className="group-hover:translate-x-2 transition-transform duration-300">
                    Privacy Policy
                  </span>
                  <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-[#aef6c7] group-hover:w-full transition-all duration-300"></span>
                </div>
                <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-[#aef6c7]">
                  →
                </span>
              </li>
            </Link>

            <Link to="/cookie-policy">
              <li className="group flex items-center gap-2 cursor-pointer relative hover:translate-x-1 transition-transform duration-300">
                <div className="relative">
                  <span className="group-hover:translate-x-2 transition-transform duration-300">
                    Cookie Policy
                  </span>
                  <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-[#aef6c7] group-hover:w-full transition-all duration-300"></span>
                </div>
                <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-[#aef6c7]">
                  →
                </span>
              </li>
            </Link>

            <Link to="/terms-and-conditions">
              <li className="group flex items-center gap-2 cursor-pointer relative hover:translate-x-1 transition-transform duration-300">
                <div className="relative">
                  <span className="group-hover:translate-x-2 transition-transform duration-300">
                    Terms & Condition
                  </span>
                  <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-[#aef6c7] group-hover:w-full transition-all duration-300"></span>
                </div>
                <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-[#aef6c7]">
                  →
                </span>
              </li>
            </Link>
          </ul>
        </div>
        {/* social media */}
        <div className="socialMedia w-full md:w-1/4">
          <h3 className="text-[#aef6c7] text-xl font-normal underline underline-offset-4 decoration-[#aef6c7] decoration-1">
            Social Media
          </h3>
          <ul className="text-[#e1e1e1] text-lg font-thin mt-5">
            <Link to="https://www.facebook.com/BAHARNANIADV" target="_blank">
              <li className="group flex items-center gap-2 cursor-pointer relative hover:translate-x-1 transition-transform duration-300">
                <div className="relative">
                  <span className="group-hover:translate-x-2 transition-transform duration-300">
                    Facebook
                  </span>
                  <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-[#aef6c7] group-hover:w-full transition-all duration-300"></span>
                </div>
                <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-[#aef6c7]">
                  →
                </span>
              </li>
            </Link>

            <Link to="https://www.instagram.com/baharnaniadv/" target="_blank">
              <li className="group flex items-center gap-2 cursor-pointer relative hover:translate-x-1 transition-transform duration-300">
                <div className="relative">
                  <span className="group-hover:translate-x-2 transition-transform duration-300">
                    Instagram
                  </span>
                  <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-[#aef6c7] group-hover:w-full transition-all duration-300"></span>
                </div>
                <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-[#aef6c7]">
                  →
                </span>
              </li>
            </Link>

            <Link
              to="https://www.linkedin.com/company/baharnaniadvertisingdubai/?originalSubdomain=ae"
              target="_blank"
            >
              <li className="group flex items-center gap-2 cursor-pointer relative hover:translate-x-1 transition-transform duration-300">
                <div className="relative">
                  <span className="group-hover:translate-x-2 transition-transform duration-300">
                    LinkedIn
                  </span>
                  <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-[#aef6c7] group-hover:w-full transition-all duration-300"></span>
                </div>
                <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-[#aef6c7]">
                  →
                </span>
              </li>
            </Link>
          </ul>
        </div>
        {/* newsletter */}
        <div className="newsletter w-full md:w-1/4">
          <h3 className="text-[#aef6c7] text-xl font-normal mb-5 underline underline-offset-4 decoration-[#aef6c7] decoration-1">
            Newsletter
          </h3>
          <p className="text-[#e1e1e1] text-md font-normal leading-none">
            Stay updated with our latest news, industry insights, and exclusive
            offers. Subscribe to our newsletter to receive regular updates about
            our services, special promotions, and valuable content delivered
            straight to your inbox.
          </p>
          <input
            type="email"
            placeholder="Enter Your Email"
            className="w-full mt-5 px-4 py-3 bg-transparent border border-[#aef6c7] rounded-lg text-[#e1e1e1] placeholder:text-[#aef6c7]/50 text-md font-normal leading-none focus:outline-none focus:border-[#e1e1e1] focus:ring-1 focus:ring-[#e1e1e1] hover:border-[#e1e1e1] transition-all duration-300 ease-in-out"
          />
          <CustomButton
            className="h-[50px] w-fit bg-transparent! border! border-[#aef6c7]! text-[#aef6c7]! mt-5"
            text="Subscribe Us"
          />
        </div>
      </div>
      <div className="w-full h-px bg-[#ceea6881]"></div>
      <div className="w-full flex justify-center items-center py-5 px-10">
        <p className="text-[#e1e1e1] text-md leading-none">
          &copy; {new Date().getFullYear()} Smart 360 Commercial Brokerage
          LLC.&nbsp; All rights reserved.&nbsp; Developed by :{" "}
          <a
            href="https://www.codecobble.com"
            target="_blank"
            className="text-[#aef6c7] text-md font-normal leading-none"
          >
            CodeCobble
          </a>
        </p>
      </div>
    </div>
  );
};

export default Footer;
