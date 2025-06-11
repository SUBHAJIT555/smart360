import AboutHero from "../components/AboutHero";
import ContactForm from "../components/ContactForm";
import ContactAddress from "../components/ContactAddress";
import Footer from "../components/Footer";

const Contact = () => {
  return (
    <div>
      <AboutHero
        title="Get in Touch With Us"
        subtitle="Have a question or ready to start your next project? We're here to help! Reach out to our team for personalized solutions tailored to your needs. Whether it's event planning, digital services, or creative solutions, we're just a message away."
        imageUrl="https://elements-resized.envatousercontent.com/elements-cover-images/712cf7ed-96af-4e9f-8ef2-4565ae722548?w=2038&cf_fit=scale-down&q=85&format=auto&s=2c17c5d201226440f562d0b24f44b7ef186fc419f6f246cc37bdf9a95aa7bae5"
      />
      <ContactAddress />
      <ContactForm />
      <Footer />
    </div>
  );
}

export default Contact
