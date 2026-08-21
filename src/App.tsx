import React, { useState } from 'react';
import { NavbarMarquee } from './components/NavbarMarquee';
import { InitialChoiceModal } from './components/InitialChoiceModal';
import { InteractiveQuiz } from './components/InteractiveQuiz';
import { HeroSection } from './components/HeroSection';
import { VideoSection } from './components/VideoSection';
import { AboutSection } from './components/AboutSection';
import { ResultsGallery } from './components/ResultsGallery';
import { HarmonizacaoHeartSection } from './components/HarmonizacaoHeartSection';
import { WhyTrustSection } from './components/WhyTrustSection';
import { IntermediateCta } from './components/IntermediateCta';
import { HowItWorksSection } from './components/HowItWorksSection';
import { ExpertBackstageSection } from './components/ExpertBackstageSection';
import { LocationSection } from './components/LocationSection';
import { FinalCta } from './components/FinalCta';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

export default function App() {
  const [showInitialModal, setShowInitialModal] = useState<boolean>(true);
  const [showQuiz, setShowQuiz] = useState<boolean>(false);

  const handleStartQuiz = () => {
    setShowInitialModal(false);
    setShowQuiz(true);
  };

  const handleGoDirectToSite = () => {
    setShowInitialModal(false);
    setShowQuiz(false);
  };

  const handleOpenQuizFromNavbar = () => {
    setShowQuiz(true);
  };

  const handleCloseQuizToSite = () => {
    setShowQuiz(false);
  };

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#1A1A1A] font-sans relative overflow-x-hidden selection:bg-[#C5A059]/20 selection:text-[#1A1A1A]">
      
      {/* 1. Top Navbar with Moving Ticker Logradouro & Quick Navigation */}
      <NavbarMarquee onOpenQuiz={handleOpenQuizFromNavbar} />

      {/* Main Page Sections */}
      <main className="relative z-10">
        {/* 2. Hero Section (First fold: 1st-person headline, image, WhatsApp CTA) */}
        <HeroSection onOpenQuiz={handleOpenQuizFromNavbar} />

        {/* 3. Video Showcase of Procedure with Exact Requested Copy */}
        <VideoSection />

        {/* 4. Quem Sou Eu (Personal Authority & Differentials) */}
        <AboutSection />

        {/* 5. Resultados Reais (Antes e Depois Gallery with Lightbox) */}
        <ResultsGallery />

        {/* 6. Harmonização de 💚 (Special Collection Gallery) */}
        <HarmonizacaoHeartSection />

        {/* 7. Por Que Confiar Em Mim (6 Differential Cards) */}
        <WhyTrustSection />

        {/* 8. CTA Intermediário (Objection Breaker + WhatsApp) */}
        <IntermediateCta />

        {/* 9. Como Funciona a Primeira Consulta (3 Simple Steps) */}
        <HowItWorksSection />

        {/* 10. Mais Provas & Bastidores (Expert in Action) */}
        <ExpertBackstageSection />

        {/* 11. Onde Nos Encontrar (Campo Grande - RJ + Interactive Map) */}
        <LocationSection />

        {/* 12. Final CTA (Decision Headline + WhatsApp Highlight) */}
        <FinalCta />
      </main>

      {/* 13. Luxury Signature Footer */}
      <Footer />

      {/* 14. Floating WhatsApp Button with Online Badge */}
      <FloatingWhatsApp />

      {/* 15. Initial Welcome Gateway Modal (User chooses Quiz, Direct Site, or WhatsApp) */}
      {showInitialModal && (
        <InitialChoiceModal
          onStartQuiz={handleStartQuiz}
          onGoDirectToSite={handleGoDirectToSite}
        />
      )}

      {/* 16. Interactive Quiz Overlay with "Analisando..." loader and Result Page */}
      {showQuiz && (
        <InteractiveQuiz
          onCloseToSite={handleCloseQuizToSite}
        />
      )}

    </div>
  );
}
