import CustomButton from "./ui/CustomButton";
import { Link } from "react-router";

const Footer = () => {
  return (
    <>
      <footer className="w-full bg-[#03534c] rounded-t-3xl">
        <div className="w-full mx-auto px-5 py-10 sm:px-6 lg:px-8 xl:px-12 bg-[#03534c] rounded-t-3xl">
          <div className="lg:flex lg:items-start lg:gap-8">
            <div className="mt-8 grid grid-cols-2 gap-8 lg:mt-0 lg:grid-cols-6 lg:gap-y-16">
              {/* About */}
              <div className="col-span-2">
                <div className="text-[#e1e1e1] text-4xl font-bold">
                  SMART 360
                </div>
                <h3 className="text-[#aef6c7] text-xl font-thin underline underline-offset-4 decoration-[#aef6c7] decoration-1">
                  Smart 360 Commercial Brokerage LLC
                </h3>
                <p className="mt-4 text-[#e1e1e1] text-md font-normal leading-none">
                  Smart 360 is your creative and digital solutions partner. We
                  offer brand identity, digital marketing, web development,
                  printing, and event services to help businesses thrive. Our
                  team transforms ideas into impactful results.
                </p>
              </div>

              {/* Useful Links */}
              <div className="col-span-2 sm:col-span-1">
                <h3 className="text-[#aef6c7] text-xl font-normal underline underline-offset-4 decoration-[#aef6c7] decoration-1">
                  Useful Links
                </h3>
                <ul className="text-[#e1e1e1] text-lg font-thin mt-5">
                  <Link to="/">
                    <li className="footer-link">Home</li>
                  </Link>
                  <Link to="/about-us">
                    <li className="footer-link">About</li>
                  </Link>
                  <Link to="/services">
                    <li className="footer-link">Services</li>
                  </Link>
                  <Link to="/contact-us">
                    <li className="footer-link">Contact</li>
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
                    <li className="footer-link">Privacy Policy</li>
                  </Link>
                  <Link to="/cookie-policy">
                    <li className="footer-link">Cookie Policy</li>
                  </Link>
                  <Link to="/terms-and-conditions">
                    <li className="footer-link">Terms & Condition</li>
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
                    to="https://www.facebook.com/BAHARNANIADV"
                    target="_blank"
                  >
                    <li className="footer-link">Facebook</li>
                  </Link>
                  <Link
                    to="https://www.instagram.com/baharnaniadv/"
                    target="_blank"
                  >
                    <li className="footer-link">Instagram</li>
                  </Link>
                  <Link
                    to="https://www.linkedin.com/company/baharnaniadvertisingdubai/?originalSubdomain=ae"
                    target="_blank"
                  >
                    <li className="footer-link">LinkedIn</li>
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
                <input
                  type="email"
                  placeholder="Enter Your Email"
                  className="w-full mt-5 px-4 py-3 bg-transparent border border-[#aef6c7] rounded-lg text-[#e1e1e1] placeholder:text-[#aef6c7]/50 text-md focus:outline-none focus:border-[#e1e1e1] focus:ring-1 focus:ring-[#e1e1e1] hover:border-[#e1e1e1] transition-all duration-300 ease-in-out"
                />
                <CustomButton
                  className="h-[50px] w-fit bg-transparent! border! border-[#aef6c7]! text-[#aef6c7]! mt-5"
                  text="Subscribe Us"
                />
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="w-full h-px bg-[#ceea6881] mt-8"></div>

          {/* Bottom Bar */}
          <div className="w-full flex justify-center items-center py-5 px-10">
            <p className="text-[#e1e1e1] text-md leading-none text-center">
              &copy; {new Date().getFullYear()} Smart 360 Commercial Brokerage
              LLC. All rights reserved.&nbsp; Developed by:&nbsp;
              <a
                href="https://www.codecobble.com"
                target="_blank"
                className="text-[#aef6c7] text-md font-normal"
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
