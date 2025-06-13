import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare } from "lucide-react";
import { useEffect, useState } from "react";

const WhatsAppButton = () => {
  const [isVisible, setIsVisible] = useState(false);

  // Show button when page is scrolled up to given distance
  const toggleVisibility = () => {
    if (window.scrollY > 300) {
      setIsVisible(true);
    } else {
      setIsVisible(false);
    }
  };

  // Set the scroll event listener
  useEffect(() => {
    window.addEventListener("scroll", toggleVisibility);
    return () => {
      window.removeEventListener("scroll", toggleVisibility);
    };
  }, []);

  const handleWhatsAppClick = () => {
    // Replace with your WhatsApp number
    const phoneNumber = "+971504602632";
    const message = "Hello! I'm interested in your services.";
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
      message
    )}`;
    window.open(whatsappUrl, "_blank");
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          initial={{ opacity: 0, y: 200 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 200 }}
          transition={{ duration: 0.3 }}
          onClick={handleWhatsAppClick}
          className="fixed bottom-24 right-8 p-3 rounded-full bg-[#03534c] text-[#aef6c7] border border-[#aef6c7] hover:bg-[#0aa37a] hover:text-[#03534c] hover:border-[#03534c] transition-colors duration-300 z-50"
          aria-label="Contact on WhatsApp"
        >
          <MessageSquare className="w-6 h-6" />
        </motion.button>
      )}
    </AnimatePresence>
  );
};

export default WhatsAppButton;
