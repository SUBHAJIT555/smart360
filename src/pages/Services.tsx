import AboutHero from "../components/AboutHero";
import ServiceBrief from "../components/ServiceBrief";
import ServiceDetails from "../components/ServiceDetails";
import Footer from "../components/Footer";
import CallToAction from "../components/CallToAction";
import heroImage from "../assets/hero/serviceHero.webp";

import servicebrief from "../assets/serviceImages/servicebrief.webp"

const Services = () => {
  return (
    <div>
      <AboutHero
        title="Event & Digital Solutions to Financial Advisory"
        subtitle="From creative agency excellence to seamless event management and expert financial advisory, we deliver comprehensive solutions that transform your vision into reality, drive growth, and secure your financial future."
        imageUrl={heroImage}
      />
      <ServiceBrief
        heading="Full-Service Solutions Provider"
        subHeading="Your One-Stop Partner for Creative Agency, Event Management & Financial Advisory"
        paragraph="We specialize in creating impactful experiences and solutions across multiple domains. Our team of experts delivers exceptional results in event management, corporate gifting, digital marketing, creative services, financial advisory, and development - all tailored to elevate your brand and secure your financial future."
        points={[
          "Complete Event Management Services - From Planning to Execution",
          "Custom Corporate Gift Solutions for Lasting Impressions", 
          "Strategic Digital Marketing & Creative Agency Services",
          "Professional Financial Advisory & Wealth Management",
          "Interactive Kiosk Games & Digital Experiences",
          "Custom Web & Mobile App Development Solutions",
        ]}
        imageUrl={servicebrief}
        emailAddress="contact@yourcompany.com"
      />
      <ServiceDetails />
      <CallToAction />
      <Footer />
    </div>
  );
};

export default Services;
