import { motion } from "framer-motion";
import {
  MdPrint,
  MdCampaign,
  MdCardGiftcard,
  MdBrush,
  MdSportsEsports,
  MdEvent,
  MdWeb,
  MdPhoneIphone,
  MdTrendingUp,
} from "react-icons/md";

const MarqueText = () => {
  return (
    <div className="w-full bg-[#03534c] rounded-t-3xl">
      <div className="relative w-full overflow-hidden bg-[#03534c] py-10 rounded-t-3xl">
        <motion.div
          className="whitespace-nowrap flex items-center"
          aria-label="WE ARE SMART 360"
          initial={{ x: 0 }}
          animate={{ x: [0, -1500] }}
          transition={{ repeat: Infinity, duration: 5, ease: "linear" }}
        >
          <span className="text-[#babec8] font-bold text-[min(18vw)] tracking-tighter uppercase px-4 font-hando select-none leading-none underline underline-offset-10 decoration-1 decoration-zinc-500">
            WE ARE SMART 360 &nbsp; WE ARE SMART 360 &nbsp; WE ARE SMART 360
          </span>
        </motion.div>
        <p className="text-[#CDEA68] text-5xl font-thin px-15 tracking-tighter  -mt-5">
          About Our Company
        </p>
      </div>
      <div className="relative w-full bg-[#CDEA68] rounded-t-3xl py-12 px-4 flex flex-col md:flex-row items-center gap-10 md:gap-20">
        {/* Text Content */}
        <div className="flex justify-center px-10">
          <h2 className="text-3xl md:text-4xl font-thin text-zinc-900 mb-4">
            <span className="font-bold text-zinc-400 text-shadow-2xs text-shadow-zinc-500">
              At Smart 360
            </span>
            , we are dedicated to delivering comprehensive, end-to-end{" "}
            <span className="underline underline-offset-2 decoration-1 decoration-zinc-500 text-shadow-2xs text-shadow-zinc-500">
              creative solutions
            </span>{" "}
            tailored to elevate your brand and business. Our expertise spans{" "}
            <span className="underline underline-offset-2 decoration-1 decoration-zinc-500 text-shadow-2xs text-shadow-zinc-500">
              premium printing
            </span>{" "}
            services, innovative{" "}
            <span className="underline underline-offset-2 decoration-1 decoration-zinc-500 text-shadow-2xs text-shadow-zinc-500">
              marketing campaigns
            </span>
            , and the creation of{" "}
            <span className="underline underline-offset-2 decoration-1 decoration-zinc-500 text-shadow-2xs text-shadow-zinc-500">
              unique corporate and customized gift items
            </span>
            . Whether you need eye-catching promotional materials, strategic
            marketing initiatives, or memorable branded gifts, our team is
            committed to providing exceptional quality and creativity at every
            stage. Partner with us to transform your ideas into impactful
            results that leave a lasting impression.
            <div className="w-full h-px bg-[#03534c] my-10"></div>
            {/* Interactive Services Section */}
            <div className="flex flex-col gap-4">
              <h2 className="text-5xl font-thin mt-15 text-[#03534c] tracking-tighter">
                Our Services
              </h2>
              <p className="text-[#03534c] text-2xl  tracking-tighter">
                We offer a wide range of services to help you achieve your
                goals.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12 w-full">
              {/* Printing Service */}
              <div className="group border-[#03534c] border-1 p-6 rounded-xl transition-all duration-300 cursor-pointer">
                <div className="flex items-center mb-3">
                  <MdPrint className="text-3xl text-[#03534c] mr-2" />
                  <h3 className="text-[#03534c] text-2xl font-bold">
                    Premium Printing
                  </h3>
                </div>
                <div className="h-px w-full bg-zinc-500 mb-3"></div>
                <p className="text-[#03534c]">
                  High-quality printing solutions for all your business needs,
                  from business cards to large format displays.
                </p>
              </div>

              {/* Marketing Service */}
              <div className="group border-[#03534c] border-1 p-6 rounded-xl transition-all duration-300 cursor-pointer">
                <div className="flex items-center mb-3">
                  <MdCampaign className="text-3xl text-[#03534c] mr-2" />
                  <h3 className="text-[#03534c] text-2xl font-bold">
                    Marketing Campaigns
                  </h3>
                </div>
                <div className="h-px w-full bg-zinc-500 mb-3"></div>
                <p className="text-[#03534c]">
                  Strategic marketing solutions that help your brand stand out
                  and reach your target audience effectively.
                </p>
              </div>

              {/* Corporate Gifts Service */}
              <div className="group border-[#03534c] border-1 p-6 rounded-xl transition-all duration-300 cursor-pointer">
                <div className="flex items-center mb-3">
                  <MdCardGiftcard className="text-3xl text-[#03534c] mr-2" />
                  <h3 className="text-[#03534c] text-2xl font-bold">
                    Corporate Gifts
                  </h3>
                </div>
                <div className="h-px w-full bg-zinc-500 mb-3"></div>
                <p className="text-[#03534c]">
                  Unique and customized corporate gift solutions that leave a
                  lasting impression on your clients and partners.
                </p>
              </div>

              {/* Creative Agency Service */}
              <div className="group border-[#03534c] border-1 p-6 rounded-xl transition-all duration-300 cursor-pointer">
                <div className="flex items-center mb-3">
                  <MdBrush className="text-3xl text-[#03534c] mr-2" />
                  <h3 className="text-[#03534c] text-2xl font-bold">
                    Creative Agency
                  </h3>
                </div>
                <div className="h-px w-full bg-zinc-500 mb-3"></div>
                <p className="text-[#03534c]">
                  Full-service creative solutions including branding, design,
                  and digital content creation to elevate your brand identity.
                </p>
              </div>

              {/* Kiosk Game Service */}
              <div className="group border-[#03534c] border-1 p-6 rounded-xl transition-all duration-300 cursor-pointer">
                <div className="flex items-center mb-3">
                  <MdSportsEsports className="text-3xl text-[#03534c] mr-2" />
                  <h3 className="text-[#03534c] text-2xl font-bold">
                    Kiosk Games
                  </h3>
                </div>
                <div className="h-px w-full bg-zinc-500 mb-3"></div>
                <p className="text-[#03534c]">
                  Interactive kiosk game solutions for engaging customer
                  experiences and promotional activities at events and retail
                  locations.
                </p>
              </div>

              {/* Event Management Service */}
              <div className="group border-[#03534c] border-1 p-6 rounded-xl transition-all duration-300 cursor-pointer">
                <div className="flex items-center mb-3">
                  <MdEvent className="text-3xl text-[#03534c] mr-2" />
                  <h3 className="text-[#03534c] text-2xl font-bold">
                    Event Management
                  </h3>
                </div>
                <div className="h-px w-full bg-zinc-500 mb-3"></div>
                <p className="text-[#03534c]">
                  Comprehensive event planning and management services for
                  corporate events, product launches, and promotional
                  activities.
                </p>
              </div>
              {/* Website Development Service */}
              <div className="group border-[#03534c] border-1 p-6 rounded-xl transition-all duration-300 cursor-pointer">
                <div className="flex items-center mb-3">
                  <MdWeb className="text-3xl text-[#03534c] mr-2" />
                  <h3 className="text-[#03534c] text-2xl font-bold">
                    Website Development
                  </h3>
                </div>
                <div className="h-px w-full bg-zinc-500 mb-3"></div>
                <p className="text-[#03534c]">
                  Custom website development solutions with modern technologies,
                  responsive design, and seamless user experience to establish
                  your digital presence.
                </p>
              </div>

              {/* App Development Service */}
              <div className="group border-[#03534c] border-1 p-6 rounded-xl transition-all duration-300 cursor-pointer">
                <div className="flex items-center mb-3">
                  <MdPhoneIphone className="text-3xl text-[#03534c] mr-2" />
                  <h3 className="text-[#03534c] text-2xl font-bold">
                    App Development
                  </h3>
                </div>
                <div className="h-px w-full bg-zinc-500 mb-3"></div>
                <p className="text-[#03534c]">
                  Mobile application development for iOS and Android platforms,
                  delivering intuitive and feature-rich apps tailored to your
                  business needs.
                </p>
              </div>

              {/* Digital Marketing Service */}
              <div className="group border-[#03534c] border-1 p-6 rounded-xl transition-all duration-300 cursor-pointer">
                <div className="flex items-center mb-3">
                  <MdTrendingUp className="text-3xl text-[#03534c] mr-2" />
                  <h3 className="text-[#03534c] text-2xl font-bold">
                    Digital Marketing
                  </h3>
                </div>
                <div className="h-px w-full bg-zinc-500 mb-3"></div>
                <p className="text-[#03534c]">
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
