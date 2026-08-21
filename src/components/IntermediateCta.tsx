import React from 'react';
import { MessageCircle, ShieldCheck, Sparkles, CheckCircle2 } from 'lucide-react';
import { DEFAULT_WHATSAPP_LINK } from '../data/expertData';

export const IntermediateCta: React.FC = () => {
  return (
    <section className="py-14 sm:py-20 px-4 bg-[#F4F1ED] border-y border-[#EAE5DD] relative overflow-hidden">
      {/* Glow background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-[#C5A059]/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-3xl mx-auto text-center relative z-10 space-y-5">
        
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white border border-[#C5A059]/30 text-[11px] text-[#8E6D29] font-semibold tracking-wider uppercase shadow-sm">
          <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" />
          <span>Tire Suas Dúvidas em 1 Clique</span>
        </div>

        <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif text-[#1A1A1A] leading-tight">
          Ainda com Receio de Ficar Artificial ou Tem Dúvidas?
        </h2>

        <p className="text-sm sm:text-base text-[#555555] max-w-xl mx-auto leading-relaxed">
          Eu compreendo perfeitamente o seu medo. Por isso, você pode me chamar no WhatsApp agora para conversar sobre o que você deseja melhorar, sem nenhuma pressão e sem compromisso.
        </p>

        {/* Action Button */}
        <div className="pt-2 max-w-md mx-auto space-y-3">
          <a
            href={DEFAULT_WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-4.5 px-6 rounded-2xl bg-[#1A1A1A] hover:bg-[#C5A059] text-white font-bold text-sm sm:text-base flex items-center justify-center gap-2.5 shadow-lg transition-all active:scale-[0.98] cursor-pointer uppercase tracking-wider"
          >
            <MessageCircle className="w-5 h-5 fill-white" />
            <span>Conversar com a Quezia no WhatsApp</span>
          </a>

          <div className="flex items-center justify-center gap-4 text-xs text-[#777777]">
            <span className="flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              Resposta rápida
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-[#C5A059]" />
              Sem compromisso de contratação
            </span>
          </div>
        </div>

      </div>
    </section>
  );
};
