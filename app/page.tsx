


import Header from "./components/Header";
import Hero from "./components/Hero";
import SecondSection from "./components/SecondSection";
import SupportSection from "./components/SupportSection";
import SpecialtiesSection from "./components/SpecialtiesSection";
import HeroSection from "./components/HeroSection";
import FAQSection from "./components/FAQSection";
import ProfessionalBackground from "./components/ProfessionalBackground";
import GetStarted from "./components/GetStarted";
import OurOffice from "./components/OurOffice";


export default function HomePage() {
  return (
    <>

      <Hero />
      <SecondSection />
      <SupportSection />
      <OurOffice />
      <SpecialtiesSection />
      
      <HeroSection />
      <FAQSection />
      <ProfessionalBackground />
      <GetStarted />
   
    </>
  );
}
