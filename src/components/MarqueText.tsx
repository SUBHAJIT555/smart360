import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import {
  MdPrint,
  MdCampaign,
  MdCardGiftcard,
  MdBrush,
  MdSportsEsports,
  MdEvent,
  MdPhoneIphone,
  MdTrendingUp,
} from "react-icons/md";
import { FaMoneyBillTrendUp } from "react-icons/fa6";


const MarqueText = () => {
  const [marqueeDuration, setMarqueeDuration] = useState(5);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setMarqueeDuration(10); // slower on mobile
      } else {
        setMarqueeDuration(5); // default for desktop
      }
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className="w-full bg-[#03534c] rounded-t-3xl">
      <div className="relative w-full overflow-hidden bg-[#03534c] py-6 md:py-10 rounded-t-3xl">
        <motion.div
          className="whitespace-nowrap flex items-center"
          aria-label="WE ARE SMART 360"
          initial={{ x: 0 }}
          animate={{ x: [0, -1500] }}
          transition={{
            repeat: Infinity,
            duration: marqueeDuration,
            ease: "linear",
          }}
        >
          <span className="text-[#e1e1e1] font-bold text-[10vw] md:text-[min(18vw)] tracking-tighter uppercase px-2 md:px-4 font-hando select-none leading-none underline underline-offset-8 md:underline-offset-10 decoration-1 decoration-zinc-500">
            WE ARE SMART 360 &nbsp; WE ARE SMART 360 &nbsp; WE ARE SMART 360
          </span>
          <span className="text-[#e1e1e1] font-bold text-[10vw] md:text-[min(18vw)] tracking-tighter uppercase px-2 md:px-4 font-hando select-none leading-none underline underline-offset-8 md:underline-offset-10 decoration-1 decoration-zinc-500">
            WE ARE SMART 360 &nbsp; WE ARE SMART 360 &nbsp; WE ARE SMART 360
          </span>
        </motion.div>
        <div className="mt-6 md:mt-10 flex flex-col items-center w-full">
          <p className="text-[#AEF6C7] text-2xl md:text-5xl font-thin px-4 md:px-15 tracking-tighter">
            About Our Company
          </p>
        </div>
      </div>
      <div className="relative w-full bg-[#AEF6C7] rounded-t-3xl py-8 md:py-12 px-4 md:px-10 flex flex-col md:flex-row items-center gap-6 md:gap-20">
        {/* Text Content */}
        <div className="flex justify-center px-4 md:px-10">
          <h2 className="text-2xl md:text-4xl font-thin text-[#03534c] mb-4">
            <span className="font-bold text-[#03534c]">At Smart 360</span>, we
            are dedicated to delivering comprehensive, end-to-end{" "}
            <span className="underline underline-offset-2 decoration-1 decoration-zinc-500 font-normal">
              creative solutions
            </span>{" "}
            tailored to elevate your brand and business. Our expertise spans{" "}
            <span className="underline underline-offset-2 decoration-1 decoration-zinc-500 font-normal">
              premium printing
            </span>{" "}
            services, innovative{" "}
            <span className="underline underline-offset-2 decoration-1 decoration-zinc-500 font-normal">
              marketing campaigns
            </span>
            , expert{" "}
            <span className="underline underline-offset-2 decoration-1 decoration-zinc-500 font-normal">
              financial advisory
            </span>
            , and the creation of{" "}
            <span className="underline underline-offset-2 decoration-1 decoration-zinc-500 font-normal">
              unique corporate and customized gift items
            </span>
            . Whether you need eye-catching promotional materials, strategic
            marketing initiatives, financial guidance, or memorable branded gifts, our team is
            committed to providing exceptional quality and expertise at every
            stage. Partner with us to transform your ideas into impactful
            results that drive growth and leave a lasting impression.
            <div className="w-full h-px bg-[#03534c] my-6 md:my-10"></div>
            {/* Interactive Services Section */}
            <div className="flex flex-col gap-3 md:gap-4">
              <h2 className="text-3xl md:text-5xl font-thin mt-8 md:mt-15 text-[#03534c] tracking-tighter">
                Our Services
              </h2>
              <p className="text-[#03534c] text-xl md:text-3xl font-normal tracking-tighter">
                We offer a wide range of services to help you achieve your
                goals.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 mt-8 md:mt-12 w-full">
              {/* Service Cards - Responsive paddings and text sizes */}
              <div className="group border-[#03534c] border-1 p-4 md:p-6 rounded-xl transition-all duration-300 cursor-pointer">
                <div className="flex items-center mb-2 md:mb-3">
                  <MdPrint className="text-2xl md:text-3xl text-[#03534c] mr-2" />
                  <h3 className="text-[#03534c] text-xl md:text-2xl font-bold">
                    Premium Printing
                  </h3>
                </div>
                <div className="h-px w-full bg-zinc-500 mb-2 md:mb-3"></div>
                <p className="text-[#03534c]  text-lg md:text-2xl">
                  High-quality printing solutions for all your business needs,
                  from business cards to large format displays.
                </p>
              </div>

              {/* Marketing Service */}
              <div className="group border-[#03534c] border-1 p-4 md:p-6 rounded-xl transition-all duration-300 cursor-pointer">
                <div className="flex items-center mb-2 md:mb-3">
                  <MdCampaign className="text-2xl md:text-3xl text-[#03534c] mr-2" />
                  <h3 className="text-[#03534c] text-xl md:text-2xl font-bold">
                    Marketing Campaigns
                  </h3>
                </div>
                <div className="h-px w-full bg-zinc-500 mb-2 md:mb-3"></div>
                <p className="text-[#03534c]  text-lg md:text-2xl">
                  Strategic marketing solutions that help your brand stand out
                  and reach your target audience effectively.
                </p>
              </div>

              {/* Corporate Gifts Service */}
              <div className="group border-[#03534c] border-1 p-4 md:p-6 rounded-xl transition-all duration-300 cursor-pointer">
                <div className="flex items-center mb-2 md:mb-3">
                  <MdCardGiftcard className="text-2xl md:text-3xl text-[#03534c] mr-2" />
                  <h3 className="text-[#03534c] text-xl md:text-2xl font-bold">
                    Corporate Gifts
                  </h3>
                </div>
                <div className="h-px w-full bg-zinc-500 mb-2 md:mb-3"></div>
                <p className="text-[#03534c]  text-lg md:text-2xl">
                  Unique and customized corporate gift solutions that leave a
                  lasting impression on your clients and partners.
                </p>
              </div>

              {/* Creative Agency Service */}
              <div className="group border-[#03534c] border-1 p-4 md:p-6 rounded-xl transition-all duration-300 cursor-pointer">
                <div className="flex items-center mb-2 md:mb-3">
                  <MdBrush className="text-2xl md:text-3xl text-[#03534c] mr-2" />
                  <h3 className="text-[#03534c] text-xl md:text-2xl font-bold">
                    Creative Agency
                  </h3>
                </div>
                <div className="h-px w-full bg-zinc-500 mb-2 md:mb-3"></div>
                <p className="text-[#03534c]  text-lg md:text-2xl">
                  Full-service creative solutions including branding, design,
                  and digital content creation to elevate your brand identity.
                </p>
              </div>

              {/* Kiosk Game Service */}
              <div className="group border-[#03534c] border-1 p-4 md:p-6 rounded-xl transition-all duration-300 cursor-pointer">
                <div className="flex items-center mb-2 md:mb-3">
                  <MdSportsEsports className="text-2xl md:text-3xl text-[#03534c] mr-2" />
                  <h3 className="text-[#03534c] text-xl md:text-2xl font-bold">
                    Kiosk Games
                  </h3>
                </div>
                <div className="h-px w-full bg-zinc-500 mb-2 md:mb-3"></div>
                <p className="text-[#03534c]  text-lg md:text-2xl">
                  Interactive kiosk game solutions for engaging customer
                  experiences and promotional activities at events and retail
                  locations.
                </p>
              </div>

              {/* Event Management Service */}
              <div className="group border-[#03534c] border-1 p-4 md:p-6 rounded-xl transition-all duration-300 cursor-pointer">
                <div className="flex items-center mb-2 md:mb-3">
                  <MdEvent className="text-2xl md:text-3xl text-[#03534c] mr-2" />
                  <h3 className="text-[#03534c] text-xl md:text-2xl font-bold">
                    Event Management
                  </h3>
                </div>
                <div className="h-px w-full bg-zinc-500 mb-2 md:mb-3"></div>
                <p className="text-[#03534c]  text-lg md:text-2xl">
                  Comprehensive event planning and management services for
                  corporate events, product launches, and promotional
                  activities.
                </p>
              </div>
              {/* Website Development Service */}
              <div className="group border-[#03534c] border-1 p-4 md:p-6 rounded-xl transition-all duration-300 cursor-pointer">
                <div className="flex items-center mb-2 md:mb-3">
                  <FaMoneyBillTrendUp className="text-2xl md:text-3xl text-[#03534c] mr-2" />
                  <h3 className="text-[#03534c] text-xl md:text-2xl font-bold">
                    Financial Advisory
                  </h3>
                </div>
                <div className="h-px w-full bg-zinc-500 mb-2 md:mb-3"></div>
                <p className="text-[#03534c]  text-lg md:text-2xl">
                  Financial advisory services to help you make informed
                  decisions about your finances and investments.
                </p>
              </div>

              {/* App Development Service */}
              <div className="group border-[#03534c] border-1 p-4 md:p-6 rounded-xl transition-all duration-300 cursor-pointer">
                <div className="flex items-center mb-2 md:mb-3">
                  <MdPhoneIphone className="text-2xl md:text-3xl text-[#03534c] mr-2" />
                  <h3 className="text-[#03534c] text-xl md:text-2xl font-bold">
                    Web & App Development
                  </h3>
                </div>
                <div className="h-px w-full bg-zinc-500 mb-2 md:mb-3"></div>
                <p className="text-[#03534c]  text-lg md:text-2xl">
                  Mobile application development for iOS and Android platforms,
                  delivering intuitive and feature-rich apps tailored to your
                  business needs.
                </p>
              </div>

              {/* Digital Marketing Service */}
              <div className="group border-[#03534c] border-1 p-4 md:p-6 rounded-xl transition-all duration-300 cursor-pointer">
                <div className="flex items-center mb-2 md:mb-3">
                  <MdTrendingUp className="text-2xl md:text-3xl text-[#03534c] mr-2" />
                  <h3 className="text-[#03534c] text-xl md:text-2xl font-bold">
                    Digital Marketing
                  </h3>
                </div>
                <div className="h-px w-full bg-zinc-500 mb-2 md:mb-3"></div>
                <p className="text-[#03534c]  text-lg md:text-2xl">
                  Comprehensive digital marketing strategies including SEO,
                  social media management, content marketing, and paid
                  advertising campaigns.
                </p>
              </div>
            </div>
          </h2>
        </div>
      </div>
    </div>
  );
};

export default MarqueText;
