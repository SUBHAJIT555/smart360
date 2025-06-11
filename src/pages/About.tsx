import AboutHero from "../components/AboutHero";
import AboutCompany from "../components/AboutCompany";
import VisionMission from "../components/VisionMission";
import KeyFeature from "../components/KeyFeature";
import CallToAction from "../components/CallToAction";
import Footer from "../components/Footer";

const About = () => {
  return (
    <>
      <AboutHero
        title="Transforming Ideas Into Reality"
        subtitle="We're not just a company, we're your creative partners in innovation and success. Together, we'll build something extraordinary, pushing boundaries and creating impactful solutions that make a real difference in the digital world."
        imageUrl="https://elements-resized.envatousercontent.com/envato-dam-assets-production/EVA/TRX/5e/08/7b/5a/77/v1_E10/E109XHV1.jpg?w=1600&cf_fit=scale-down&mark-alpha=18&mark=https%3A%2F%2Felements-assets.envato.com%2Fstatic%2Fwatermark4.png&q=85&format=auto&s=8929b4da28d933d66206c27ba28c9287b9e432e698715af5bde5393058250704"
      />
      <AboutCompany />
      <VisionMission />
      <KeyFeature />
      <CallToAction />
      <Footer />
    </>
  );
};

export default About;
