
import HeroSection from "../components/HeroSection";
import ImageHover from "../components/FeatureProject";
import MarqueText from "../components/MarqueText";
import TestimonialSection from "../components/TestimonialSection";
import Footer from "../components/Footer";
import Faq from "../components/Faq";
import CallToAction from "../components/CallToAction";


const Home = () => {
  return (
    <div>
      <HeroSection />
      <MarqueText />
      <ImageHover />
      <TestimonialSection />
      <Faq />
      <CallToAction />
      <Footer />
    </div>
  );
};

export default Home;
