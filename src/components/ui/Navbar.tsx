import { AlignJustify } from "lucide-react";
import { X } from "lucide-react";
// import Logo from "./Logo";
import { motion, useScroll } from "framer-motion";
import { useState, useEffect } from "react";
import { Link } from "react-router";

const Navbar = () => {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isAtTop, setIsAtTop] = useState(true);
  const [isScrollingDown, setIsScrollingDown] = useState(false);

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  }, [isMenuOpen]);

  useEffect(() => {
    const handleScroll = () => {
      console.log("scrollY", scrollY?.get(), scrollY?.getPrevious());
      setHidden(
        scrollY?.get() > 50 &&
        (scrollY?.getPrevious() ?? 0) < (scrollY?.get() ?? 0)
      );
      setIsAtTop(scrollY.get() === 0);
      setIsScrollingDown((scrollY?.get() ?? 0) > (scrollY?.getPrevious() ?? 0));
    };

    return scrollY.onChange(handleScroll);
  }, [scrollY]);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };
  console.log("issclollingDown", isScrollingDown);

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const menuItems = [
    { key: 1, name: "Home", href: "/" },
    { key: 2, name: "About", href: "/about-us" },
    { key: 3, name: "Services", href: "/services" },
    { key: 4, name: "Financial Advisory", href: "/financial-advisory" },
    { key: 5, name: "Contact", href: "/contact-us" },
  ];

  return (
    <>
      <div className="flex justify-center">
        {/* Navbar */}
        <nav
          className={`fixed top-0 w-11/12 mx-auto xl:w-full z-30 transition-all duration-300 `}
        >
          <motion.div
            variants={{
              visible: { y: 0 },
              hidden: { y: "-140%" },
            }}
            animate={hidden ? "hidden" : "visible"}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className={`max-w-7xl mx-auto flex justify-between items-center px-5 py-5 rounded-lg mt-4 bg-[#03534c]/20   ${(isAtTop && !isMenuOpen) || isScrollingDown
              ? "bg-transparent"
              : "bg-[#03534c]/20 backdrop-blur-lg shadow-md"
              }`}
          >
            <div className="mr-auto">
              <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-[#fff]">
                Smart 360
              </h1>
              {/* <Logo /> */}
            </div>

            <ul className="hidden lg:flex space-x-8 list-none">
              {menuItems.map((item, index) => (
                <motion.li
                  key={item.key}
                  className="relative text-xl text-[#fff]! font-medium hover:text-[#aef6c7]! transition-colors group"
                  whileHover={{ color: "#aef6c7" }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Link to={item.href} key={index} onClick={closeMenu}>
                    {item.name}
                    {/* Top border animation */}
                    <span className="absolute top-0 left-0 w-0 h-[1px] bg-[#aef6c7] transition-all duration-300 group-hover:w-full"></span>
                    {/* Bottom border animation */}
                    <span className="absolute bottom-0 right-0 w-0 h-[1px] bg-[#aef6c7] transition-all duration-300 group-hover:w-full"></span>
                  </Link>
                </motion.li>
              ))}
            </ul>

            {/* Hamburger icon for mobile view */}
            {isMenuOpen ? (
              <X
                onClick={toggleMenu}
                className="w-5 h-5 md:w-8 md:h-8 cursor-pointer text-[#e1e1e1] lg:hidden"
              />
            ) : (
              <AlignJustify
                onClick={toggleMenu}
                className="w-5 h-5 md:w-8 md:h-8 cursor-pointer text-[#e1e1e1] lg:hidden"
              />
            )}
          </motion.div>
        </nav>
      </div>
      {/* Menu panel that slides up from below */}
      <motion.div
        initial={{ y: "100vh" }}
        animate={isMenuOpen ? { y: "calc(100dvh - 110%)" } : { y: "100vh" }}
        transition={{ duration: 0.5, ease: "easeInOut" }}
        className={`fixed bottom-0 left-0 right-0 z-30 bg-[#03534c]/20 backdrop-blur-md shadow-xl  rounded-t-3xl overflow-hidden border-t-1 border-[#aef6c7] border-l-1 border-r-1`}
        style={{ height: "calc(100dvh - 15dvh)" }}
      >
        {/* Centered menu items */}
        <div className="h-full flex flex-col justify-center items-center">
          <ul className="space-y-8 text-center">
            {menuItems.map((item, index) => (
              <motion.li
                key={index}
                whileHover={{
                  scale: 1.1,
                  color: "#4B5563",
                  transition: { duration: 0.3 },
                }}
                whileTap={{ scale: 0.95 }}
              >
                <Link
                  to={item.href}
                  onClick={closeMenu}
                  className="text-2xl text-white  font-medium hover:text-gray-600 transition-colors"
                >
                  {item.name}
                </Link>
              </motion.li>
            ))}
          </ul>
        </div>
      </motion.div>
    </>
  );
};

export default Navbar;
