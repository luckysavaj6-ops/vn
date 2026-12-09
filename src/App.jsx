import { useState } from 'react';
import MouseGlow from './components/MouseGlow';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import TrustSection from './components/TrustSection';
import AboutSection from './components/AboutSection';
import ServicesSection from './components/ServicesSection';
import WhyChooseSection from './components/WhyChooseSection';
import ProcessSection from './components/ProcessSection';
import IndustriesSection from './components/IndustriesSection';
import PortfolioSection from './components/PortfolioSection';
import CtaSection from './components/CtaSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import {
  LegalModal,
  ProjectModal,
  ServiceModal,
  StoryModal,
} from './components/modals/SiteModals';

export default function App() {
  const [selectedService, setSelectedService] = useState(null);
  const [selectedProject, setSelectedProject] = useState(null);
  const [storyOpen, setStoryOpen] = useState(false);
  const [legalType, setLegalType] = useState(null);
  const [preselectedService, setPreselectedService] = useState('');

  const handleInquireFromModal = (serviceLabel) => {
    setPreselectedService(serviceLabel);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen bg-white text-[#090D16]">
      <MouseGlow />
      <Navbar />

      <main>
        <HeroSection />
        <TrustSection />
        <AboutSection onOpenStory={() => setStoryOpen(true)} />
        <ServicesSection onSelectService={setSelectedService} />
        <WhyChooseSection />
        <ProcessSection />
        <IndustriesSection />
        <PortfolioSection onSelectProject={setSelectedProject} />
        <CtaSection />
        <ContactSection preselectedService={preselectedService} />
      </main>

      <Footer
        onOpenLegal={setLegalType}
        onSelectService={setSelectedService}
      />

      {/* Interactive Modals */}
      <ServiceModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
        onInquire={handleInquireFromModal}
      />
      <StoryModal open={storyOpen} onClose={() => setStoryOpen(false)} />
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onInquire={handleInquireFromModal}
      />
      <LegalModal type={legalType} onClose={() => setLegalType(null)} />
    </div>
  );
}
