import React from 'react';
import { Sparkles, MessageCircle, ArrowRight, ShieldCheck, Star, CheckCircle2 } from 'lucide-react';
import { EXPERT_INFO, DEFAULT_WHATSAPP_LINK } from '../data/expertData';

interface InitialChoiceModalProps {
  onStartQuiz: () => void;
  onGoDirectToSite: () => void;
}

export const InitialChoiceModal: React.FC<InitialChoiceModalProps> = ({
  onStartQuiz,
  onGoDirectToSite,
}) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2.5 sm:p-4 bg-black/65 backdrop-blur-md overflow-y-auto animate-fadeIn">
      <div className="relative w-full max-w-[400px] max-h-[94vh] flex flex-col bg-white/98 backdrop-blur-xl border border-white/90 rounded-[28px] sm:rounded-[36px] p-4 sm:p-6 shadow-2xl overflow-y-auto my-auto text-center">
        
        {/* Framed Photo of Quezia Machado */}
        <div className="flex flex-col items-center text-center shrink-0">
          <div className="relative mb-2 sm:mb-3">
            <div className="w-18 h-18 sm:w-22 sm:h-22 rounded-full p-0.5 border-2 border-[#C5A059] shadow-sm">
              <img
                src={EXPERT_INFO.photos.hero}
                alt={EXPERT_INFO.name}
                className="w-full h-full rounded-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Live Online Badge */}
            <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white border border-[#C5A059]/40 text-[9px] text-[#8E6D29] font-bold shadow-xs whitespace-nowrap">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
              <span>Online para Você</span>
            </div>
          </div>

          {/* Expert Title */}
          <span className="text-[9px] sm:text-[10px] uppercase tracking-[0.2em] text-[#C5A059] font-bold mb-0.5">
            {EXPERT_INFO.title} • {EXPERT_INFO.location}
          </span>
          <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#1A1A1A] leading-tight">
            {EXPERT_INFO.name}
          </h2>
          <p className="text-[11px] sm:text-xs text-[#666666] mt-1 max-w-xs leading-relaxed">
            Bem-vinda à sua experiência de cuidado facial e naturalidade. Como prefere iniciar hoje?
          </p>
        </div>

        {/* Action Choice Cards (Compact) */}
        <div className="mt-4 sm:mt-5 space-y-2 sm:space-y-2.5">
          {/* Choice 1: Start Quiz (Recommended Highlight) */}
          <button
            onClick={onStartQuiz}
            className="w-full relative group p-2.5 sm:p-3 rounded-xl sm:rounded-2xl bg-[#FDFBF7] border-2 border-[#C5A059] text-left transition-all hover:scale-[1.01] active:scale-[0.98] shadow-xs cursor-pointer"
          >
            <div className="absolute -top-2 right-3 bg-[#C5A059] text-white text-[8px] sm:text-[9px] font-black uppercase tracking-wider px-2 py-0.2 rounded-full shadow-xs flex items-center gap-1">
              <Sparkles className="w-2.5 h-2.5" />
              <span>Mais Recomendado</span>
            </div>
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-[#C5A059]/15 border border-[#C5A059]/30 flex items-center justify-center shrink-0 text-[#8E6D29]">
                <Sparkles className="w-4 h-4 text-[#C5A059]" />
              </div>
              <div className="flex-1 pr-1">
                <h3 className="text-xs sm:text-sm font-bold text-[#1A1A1A]">
                  Fazer Avaliação Personalizada (Quiz)
                </h3>
                <p className="text-[10px] sm:text-[11px] text-[#666666] leading-snug">
                  Descubra o tratamento ideal em 1 minuto
                </p>
              </div>
              <ArrowRight className="w-4 h-4 text-[#C5A059] group-hover:translate-x-0.5 transition-transform shrink-0" />
            </div>
          </button>

          {/* Choice 2: Direct WhatsApp */}
          <a
            href={DEFAULT_WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full block p-2.5 sm:p-3 rounded-xl sm:rounded-2xl bg-emerald-50/90 border border-emerald-300 text-left transition-all hover:scale-[1.01] active:scale-[0.98] group cursor-pointer shadow-xs"
          >
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center shrink-0 text-emerald-600">
                <MessageCircle className="w-4 h-4" />
              </div>
              <div className="flex-1 pr-1">
                <h3 className="text-xs sm:text-sm font-bold text-emerald-900">
                  Falar no WhatsApp com a Dra.
                </h3>
                <p className="text-[10px] sm:text-[11px] text-emerald-700 leading-snug">
                  Tire dúvidas diretamente sem compromisso
                </p>
              </div>
              <ArrowRight className="w-4 h-4 text-emerald-600 group-hover:translate-x-0.5 transition-transform shrink-0" />
            </div>
          </a>

          {/* Choice 3: Direct to Website */}
          <button
            onClick={onGoDirectToSite}
            className="w-full p-2 sm:p-2.5 rounded-xl sm:rounded-2xl bg-white border border-[#EAE5DD] text-left transition-all hover:bg-[#FDFBF7] hover:border-[#C5A059] text-[#666666] hover:text-[#1A1A1A] group cursor-pointer"
          >
            <div className="flex items-center justify-between px-1">
              <div>
                <h3 className="text-[11px] sm:text-xs font-semibold text-[#1A1A1A]">
                  Ir direto para o site
                </h3>
                <p className="text-[9px] sm:text-[10px] text-[#777777]">
                  Ver fotos, antes/depois e método
                </p>
              </div>
              <span className="text-[11px] sm:text-xs text-[#C5A059] font-medium flex items-center gap-1">
                Acessar <ArrowRight className="w-3 h-3" />
              </span>
            </div>
          </button>
        </div>

        {/* Micro Trust Indicators */}
        <div className="mt-3.5 pt-2.5 border-t border-gray-100 flex items-center justify-around text-[9px] sm:text-[10px] text-[#777777] shrink-0">
          <span className="flex items-center gap-1">
            <CheckCircle2 className="w-3 h-3 text-[#C5A059]" /> VIP
          </span>
          <span className="flex items-center gap-1">
            <ShieldCheck className="w-3 h-3 text-[#C5A059]" /> 100% Seguro
          </span>
          <span className="flex items-center gap-1">
            <Star className="w-3 h-3 text-[#C5A059]" /> Naturalidade
          </span>
        </div>

      </div>
    </div>
  );
};
