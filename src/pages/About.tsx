import AboutHero from "../components/AboutHero";
import AboutCompany from "../components/AboutCompany";
import VisionMission from "../components/VisionMission";
import KeyFeature from "../components/KeyFeature";
import CallToAction from "../components/CallToAction";
import Footer from "../components/Footer";

import heroImage from "../assets/hero/aboutHero.webp";

const About = () => {
  return (
    <>
      <AboutHero
        title="Transforming Ideas Into Reality"
        subtitle="We're not just a company, we're your creative partners in innovation and success. Together, we'll build something extraordinary, pushing boundaries and creating impactful solutions that make a real difference in the digital world."
        imageUrl={heroImage}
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
