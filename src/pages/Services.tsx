import AboutHero from "../components/AboutHero";
import ServiceBrief from "../components/ServiceBrief";
import ServiceDetails from "../components/ServiceDetails";
import Footer from "../components/Footer";
import CallToAction from "../components/CallToAction";

const Services = () => {
  return (
    <div>
      <AboutHero
        title="Comprehensive Event & Digital Solutions"
        subtitle="From memorable event experiences to cutting-edge digital solutions, we offer end-to-end services that bring your vision to life. Our expertise spans event management, corporate gifting, digital marketing, creative design, interactive technologies, and development services."
        imageUrl="https://elements-resized.envatousercontent.com/elements-preview-images/83798af1-948d-4688-88d8-4782b29eeb53?w=1370&cf_fit=scale-down&q=85&format=auto&s=04292e1e72ffefc7cd5bfe2430dc72ab8bab7f622d61ff8870ea8e6b9b3e3200"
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
        imageUrl="https://images.unsplash.com/photo-1540575467063-178a50c2df87?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
        emailAddress="contact@yourcompany.com"
      />
      <ServiceDetails />
      <CallToAction />
      <Footer />
    </div>
  );
};

export default Services;
