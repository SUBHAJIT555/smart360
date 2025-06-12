import AboutHero from "../components/AboutHero";
import ContactForm from "../components/ContactForm";
import ContactAddress from "../components/ContactAddress";
import Footer from "../components/Footer";
import heroImage from "../assets/hero/contactHero.webp";

const Contact = () => {
  return (
    <div>
      <AboutHero
        title="Get in Touch With Us"
        subtitle="Have a question or ready to start your next project? We're here to help! Reach out to our team for personalized solutions tailored to your needs. Whether it's event planning, digital services, or creative solutions, we're just a message away."
        imageUrl={heroImage}
      />
      <ContactAddress />
      <ContactForm />
      <Footer />
    </div>
  );
}

export default Contact
