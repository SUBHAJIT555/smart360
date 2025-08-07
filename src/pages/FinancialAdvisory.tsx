import AboutHero from "../components/AboutHero";
import heroImage from "../assets/Expert-Financial-Advisory-02.webp";
import AboutFinance from "../components/AboutFinance";
import Steps from "../components/Steps";
import CallToAction from "../components/CallToAction";
import Footer from "../components/Footer";
import WhySmart360 from "../components/WhySmart360";

const FinancialAdvisory = () => {
  return (
    <div>
      <AboutHero
        title="Expert Financial Advisory Services"
        subtitle="We provide comprehensive financial guidance and solutions, specializing in investment planning, wealth management, retirement strategies, and tax optimization - helping you make informed decisions for a secure financial future."
        imageUrl={heroImage}
      />   
      <AboutFinance />
      <Steps />
      <WhySmart360 />
      <CallToAction />
      <Footer />    
    </div>
  );
}

export default FinancialAdvisory
