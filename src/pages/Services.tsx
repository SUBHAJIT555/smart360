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
        title="Event & Digital Solutions"
        subtitle="We deliver end-to-end services from events to digital solutions, specializing in event management, corporate gifting, marketing, design, interactive tech and development - bringing your vision to life."
        imageUrl={heroImage}
      />
      <ServiceBrief
        heading="Full-Service Solutions Provider"
        subHeading="Your One-Stop Partner for Events & Digital Excellence"
        paragraph="We specialize in creating impactful experiences and solutions across multiple domains. Our team of experts delivers exceptional results in event management, corporate gifting, digital marketing, creative services, interactive technologies, and development - all tailored to elevate your brand and engage your audience."
        points={[
          "Complete Event Management Services - From Planning to Execution",
          "Custom Corporate Gift Solutions for Lasting Impressions",
          "Strategic Digital Marketing & Creative Agency Services",
          "Interactive Kiosk Games & Engaging Digital Experiences",
          "Professional Audio-Video Support for Events",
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
