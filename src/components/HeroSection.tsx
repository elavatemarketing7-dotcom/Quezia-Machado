import React from 'react';
import { MessageCircle, Sparkles, ShieldCheck, CheckCircle, Award } from 'lucide-react';
import { EXPERT_INFO, DEFAULT_WHATSAPP_LINK } from '../data/expertData';

interface HeroSectionProps {
  onOpenQuiz: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenQuiz }) => {
  return (
    <section id="hero" className="relative pt-6 pb-14 sm:pt-10 sm:pb-20 px-4 overflow-hidden bg-[#FDFBF7]">
      {/* Background Subtle Warm Gradient Glow */}
      <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-96 h-96 bg-[#C5A059]/10 rounded-full blur-3xl pointer-events-none"></div>
      
      <div className="max-w-4xl mx-auto flex flex-col items-center text-center relative z-10">
        
        {/* Top Floating Authority Tag */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#F4F1ED] border border-[#C5A059]/30 text-[11px] text-[#8E6D29] font-semibold tracking-wider uppercase mb-6 shadow-sm">
          <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" />
          <span>Atendimento Exclusivo • Campo Grande – RJ</span>
        </div>

        {/* 1st Person Headline */}
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif text-[#1A1A1A] leading-[1.12] tracking-tight max-w-3xl font-medium">
          Eu sou <span className="text-[#C5A059] italic">{EXPERT_INFO.name}</span>, e cuido da sua beleza com a naturalidade e propósito que você merece.
        </h1>

        {/* Subheadline oriented to benefit and safety */}
        <p className="mt-5 text-sm sm:text-base md:text-lg text-[#555555] max-w-2xl leading-relaxed">
          Sem exageros, artificialismo ou fórmulas prontas. Um método personalizado que valoriza seus traços originais, resgata a firmeza da sua pele e celebra sua individualidade.
        </p>

        {/* Expert Hero Image in Clean Minimalist Frame */}
        <div className="relative mt-8 sm:mt-10 mb-8 max-w-sm sm:max-w-md w-full">
          <div className="relative rounded-3xl p-1 bg-gradient-to-b from-[#C5A059]/60 via-[#E2C08D]/40 to-[#EAE5DD] shadow-xl">
            <div className="relative rounded-[22px] overflow-hidden bg-[#F4F1ED] aspect-[4/5] max-h-[460px]">
              <img
                src={EXPERT_INFO.photos.hero}
                alt={`Dra. ${EXPERT_INFO.name}`}
                className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              
              {/* Subtle Bottom Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60 pointer-events-none"></div>

              {/* Floating Bottom Card Over Image */}
              <div className="absolute bottom-3 left-3 right-3 p-3.5 rounded-2xl bg-white/95 backdrop-blur-md border border-[#EAE5DD] text-left flex items-center justify-between shadow-lg">
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="font-serif text-base font-bold text-[#1A1A1A]">
                      {EXPERT_INFO.name}
                    </span>
                    <Award className="w-3.5 h-3.5 text-[#C5A059]" />
                  </div>
                  <span className="text-[10px] text-[#C5A059] tracking-wider uppercase font-semibold block">
                    {EXPERT_INFO.title}
                  </span>
                </div>
                <div className="flex items-center gap-1 text-[10px] text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-full font-bold">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                  <span>Agenda Aberta</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Primary Call to Action Button */}
        <div className="w-full max-w-md space-y-3">
          <a
            id="hero-cta-button"
            href={DEFAULT_WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-4.5 px-6 rounded-2xl bg-[#1A1A1A] hover:bg-[#C5A059] text-white font-bold text-sm sm:text-base flex items-center justify-center gap-2.5 shadow-xl hover:shadow-[#C5A059]/25 transition-all duration-300 active:scale-[0.98] cursor-pointer uppercase tracking-wider"
          >
            <MessageCircle className="w-5 h-5 fill-white shrink-0" />
            <span>Agendar Consulta via WhatsApp</span>
          </a>

          {/* Microtext below button */}
          <div className="flex items-center justify-center gap-3 text-xs text-[#777777]">
            <span className="flex items-center gap-1 font-medium">
              <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
              Primeira avaliação sem compromisso
            </span>
            <span className="text-gray-300">•</span>
            <span className="flex items-center gap-1 font-medium">
              <ShieldCheck className="w-3.5 h-3.5 text-[#C5A059]" />
              Sigilo & Privacidade
            </span>
          </div>

          {/* Secondary Quiz Prompt Banner */}
          <button
            onClick={onOpenQuiz}
            className="w-full py-3 px-4 rounded-xl bg-white border border-[#EAE5DD] text-[#1A1A1A] text-xs font-semibold hover:border-[#C5A059] hover:bg-[#F9F7F2] transition active:scale-95 flex items-center justify-center gap-2 cursor-pointer shadow-sm"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" />
            <span>Prefere uma avaliação rápida? <strong className="text-[#8E6D29] underline underline-offset-2">Faça o Quiz de 1 Minuto</strong></span>
          </button>
        </div>

      </div>
    </section>
  );
};
