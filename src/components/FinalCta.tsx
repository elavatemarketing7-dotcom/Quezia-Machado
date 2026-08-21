import React from 'react';
import { MessageCircle, Sparkles, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { DEFAULT_WHATSAPP_LINK } from '../data/expertData';

export const FinalCta: React.FC = () => {
  return (
    <section id="contato-whatsapp" className="py-16 sm:py-24 px-4 bg-[#FDFBF7] border-t border-[#EAE5DD] relative overflow-hidden text-center">
      {/* Background Gold Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#C5A059]/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-3xl mx-auto relative z-10 space-y-6">
        
        {/* Floating Tag */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#F4F1ED] border border-[#C5A059]/30 text-[11px] text-[#8E6D29] font-semibold uppercase tracking-wider shadow-sm">
          <Sparkles className="w-4 h-4 text-[#C5A059]" />
          <span>Sua Autoestima Merece Esse Cuidado</span>
        </div>

        {/* Big Decision Headline */}
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-[#1A1A1A] leading-tight font-medium">
          Pronta Para Revelar a Sua <span className="text-[#C5A059] italic">Melhor Versão</span> com Total Segurança?
        </h2>

        {/* Subtitle */}
        <p className="text-sm sm:text-base md:text-lg text-[#555555] max-w-xl mx-auto leading-relaxed">
          Dê o primeiro passo hoje. Toque no botão abaixo para falar diretamente comigo no WhatsApp e agendar sua avaliação individualizada em Campo Grande – RJ.
        </p>

        {/* Big High-Impact CTA Button */}
        <div className="pt-3 max-w-md mx-auto space-y-3">
          <a
            id="final-cta-whatsapp"
            href={DEFAULT_WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-4.5 sm:py-5 px-6 rounded-2xl bg-[#1A1A1A] hover:bg-[#C5A059] text-white font-bold text-sm sm:text-base flex items-center justify-center gap-3 shadow-xl transition-all active:scale-[0.98] cursor-pointer uppercase tracking-wider"
          >
            <MessageCircle className="w-6 h-6 fill-white shrink-0" />
            <span>Agendar Primeira Consulta no WhatsApp</span>
          </a>

          {/* Microtext */}
          <div className="flex flex-wrap items-center justify-center gap-3 text-xs text-[#777777]">
            <span className="flex items-center gap-1 font-medium">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              Primeira consulta sem compromisso
            </span>
            <span className="text-gray-300 hidden sm:inline">•</span>
            <span className="flex items-center gap-1 font-medium">
              <ShieldCheck className="w-3.5 h-3.5 text-[#C5A059]" />
              Atendimento 100% humanizado
            </span>
          </div>
        </div>

      </div>
    </section>
  );
};
