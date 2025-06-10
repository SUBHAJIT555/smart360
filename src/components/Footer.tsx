import CustomButton from "./ui/CustomButton";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <div className="w-full bg-[#03534c] rounded-t-3xl">
      <div className="w-full bg-[#03534c] flex flex-col md:flex-row gap-10 px-20 py-20 rounded-t-3xl">
        <div className="footerAbout w-full md:w-1/4">
          <div className="footerAboutLogo text-[#CDEA68] text-4xl font-bold">
            SMART 360
          </div>
          <h3 className="text-[#babec8] text-xl font-thin mt-5 underline underline-offset-4 decoration-[#babec8] decoration-1">
            Smart 360 Commercial Brokerage LLC
          </h3>
          <p className="text-[#babec8] text-md font-normal leading-none">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Adipisci,
            officia dolor! Iusto dolorum, odit autem possimus nesciunt quos iure
            odio omnis a voluptates aliquid rem dolore voluptate, neque totam
            ipsum.
          </p>
        </div>
        <div className="usefulLink w-full md:w-1/4">
          <h3 className="text-[#CDEA68] text-xl font-normal">Useful Links</h3>
          <ul className="text-[#babec8] text-lg font-thin mt-5">
            <Link to="/">
              <li className="group flex items-center gap-2 cursor-pointer relative hover:translate-x-1 transition-transform duration-300">
                <div className="relative">
                  <span className="group-hover:translate-x-2 transition-transform duration-300">
                    Home
                  </span>
                  <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-[#CDEA68] group-hover:w-full transition-all duration-300"></span>
                </div>
                <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-[#CDEA68]">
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
                  <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-[#CDEA68] group-hover:w-full transition-all duration-300"></span>
                </div>
                <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-[#CDEA68]">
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
                  <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-[#CDEA68] group-hover:w-full transition-all duration-300"></span>
                </div>
                <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-[#CDEA68]">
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
                  <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-[#CDEA68] group-hover:w-full transition-all duration-300"></span>
                </div>
                <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-[#CDEA68]">
                  →
                </span>
              </li>
            </Link>
          </ul>
        </div>
        <div className="legals w-full md:w-1/4">
          <h3 className="text-[#CDEA68] text-xl font-normal">Legals </h3>
          <ul className="text-[#babec8] text-lg font-thin mt-5">
            <Link to="/privacy-policy">
              <li className="group flex items-center gap-2 cursor-pointer relative hover:translate-x-1 transition-transform duration-300">
                <div className="relative">
                  <span className="group-hover:translate-x-2 transition-transform duration-300">
                    Privacy Policy
                  </span>
                  <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-[#CDEA68] group-hover:w-full transition-all duration-300"></span>
                </div>
                <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-[#CDEA68]">
                  →
                </span>
              </li>
            </Link>

            <Link to="/cookie-policy"><li className="group flex items-center gap-2 cursor-pointer relative hover:translate-x-1 transition-transform duration-300">
              <div className="relative">
                <span className="group-hover:translate-x-2 transition-transform duration-300">
                  Cookie Policy
                </span>
                <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-[#CDEA68] group-hover:w-full transition-all duration-300"></span>
              </div>
              <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-[#CDEA68]">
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
                <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-[#CDEA68] group-hover:w-full transition-all duration-300"></span>
              </div>
              <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-[#CDEA68]">
                →
              </span>
            </li>
            </Link>
            
          </ul>
        </div>
        <div className="socialMedia w-full md:w-1/4">
          <h3 className="text-[#CDEA68] text-xl font-normal">Social Media</h3>
          <ul className="text-[#babec8] text-lg font-thin mt-5">
            <li className="group flex items-center gap-2 cursor-pointer relative hover:translate-x-1 transition-transform duration-300">
              <div className="relative">
                <span className="group-hover:translate-x-2 transition-transform duration-300">
                  Facebook
                </span>
                <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-[#CDEA68] group-hover:w-full transition-all duration-300"></span>
              </div>
              <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-[#CDEA68]">
                →
              </span>
            </li>
            <li className="group flex items-center gap-2 cursor-pointer relative hover:translate-x-1 transition-transform duration-300">
              <div className="relative">
                <span className="group-hover:translate-x-2 transition-transform duration-300">
                  Instagram
                </span>
                <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-[#CDEA68] group-hover:w-full transition-all duration-300"></span>
              </div>
              <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-[#CDEA68]">
                →
              </span>
            </li>
            <li className="group flex items-center gap-2 cursor-pointer relative hover:translate-x-1 transition-transform duration-300">
              <div className="relative">
                <span className="group-hover:translate-x-2 transition-transform duration-300">
                  LinkedIn
                </span>
                <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-[#CDEA68] group-hover:w-full transition-all duration-300"></span>
              </div>
              <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-[#CDEA68]">
                →
              </span>
            </li>
          </ul>
        </div>
        <div className="newsletter w-full md:w-1/4">
          <h3 className="text-[#CDEA68] text-xl font-normal mb-5">
            Newsletter
          </h3>
          <p className="text-[#babec8] text-md font-normal leading-none">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Adipisci,
            officia dolor! Iusto dolorum, odit autem possimus nesciunt quos iure
            odio omnis a voluptates aliquid rem dolore voluptate, neque totam
            ipsum.
          </p>
          <input
            type="email"
            placeholder="Enter your email"
            className="w-full mt-5 px-4 py-2 bg-transparent border border-[#babec8] rounded-lg text-[#babec8] placeholder:text-[#babec8]/50 text-md font-normal leading-none focus:outline-none focus:border-[#CDEA68] focus:ring-1 focus:ring-[#CDEA68] hover:border-[#CDEA68]/70 transition-all duration-300 ease-in-out"
          />
          <CustomButton
            className="h-[40px] w-fit bg-[#babec8]! text-[#03534c]! mt-5"
            text="Subscribe Us"
          />
        </div>
      </div>
      <div className="w-full h-px bg-[#ceea6881]"></div>
      <div className="w-full flex justify-center items-center py-5">
        <p className="text-[#babec8] text-md font-normal leading-none">
          &copy; {new Date().getFullYear()} Smart 360 Commercial Brokerage LLC.
          All rights reserved. Developed by{" "}
          <a
            href="https://www.codecobble.com"
            target="_blank"
            className="text-[#ceea68a9] text-md font-normal leading-none"
          >
            CodeCobble
          </a>
        </p>
      </div>
    </div>
  );
};

export default Footer;
