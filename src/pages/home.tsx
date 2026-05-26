import AboutSection from "@/components/layout/about-section";
import ContactSection from "@/components/layout/contact-section";
import Footer from "@/components/layout/footer";
import Hero from "@/components/layout/hero";
import ServiceSection from "@/components/layout/service-section";

const Home = () => {
  return (
    <div>
      <Hero/>
      <ServiceSection/>
      <AboutSection/>
      <ContactSection/>
      <Footer/>
    </div>
  );
}

export default Home;
