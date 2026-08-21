import React from 'react';
import { CalendarCheck, ShieldCheck } from 'lucide-react';
import { HOW_IT_WORKS_STEPS } from '../data/expertData';

export const HowItWorksSection: React.FC = () => {
  return (
    <section id="como-funciona" className="py-14 sm:py-20 px-4 bg-white border-t border-[#EAE5DD] relative">
      <div className="max-w-5xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#F4F1ED] border border-[#C5A059]/30 text-[11px] text-[#8E6D29] font-semibold tracking-wider uppercase mb-3">
            <CalendarCheck className="w-3.5 h-3.5 text-[#C5A059]" />
            <span>Passo a Passo Simples & Acolhedor</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif text-[#1A1A1A]">
            Como Funciona a Sua Primeira Consulta?
          </h2>
          <p className="text-xs sm:text-sm text-[#666666] mt-2 max-w-lg mx-auto">
            Uma jornada transparente, sem burocracia e totalmente focada no seu bem-estar.
          </p>
        </div>

        {/* 3 Step Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
          {HOW_IT_WORKS_STEPS.map((step, idx) => (
            <div
              key={idx}
              className="relative p-6 sm:p-7 rounded-2xl bg-[#FDFBF7] border border-[#EAE5DD] flex flex-col text-left shadow-sm hover:shadow-md hover:border-[#C5A059] transition-all group"
            >
              {/* Step Number Top Badge */}
              <div className="flex items-center justify-between mb-4">
                <span className="text-3xl sm:text-4xl font-serif font-bold text-[#C5A059]">
                  {step.step}
                </span>
                <span className="text-[10px] uppercase font-bold tracking-wider px-3 py-1 rounded-full bg-white text-[#8E6D29] border border-[#EAE5DD] shadow-xs">
                  {step.highlight}
                </span>
              </div>

              <h3 className="text-lg font-serif font-bold text-[#1A1A1A] mb-2 leading-tight group-hover:text-[#8E6D29] transition-colors">
                {step.title}
              </h3>

              <p className="text-xs sm:text-sm text-[#666666] leading-relaxed flex-1">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom Reinforcement */}
        <div className="mt-8 p-4.5 rounded-2xl bg-[#F4F1ED] border border-[#EAE5DD] max-w-2xl mx-auto flex items-center justify-center gap-3 text-center text-xs sm:text-sm text-[#444444]">
          <ShieldCheck className="w-5 h-5 text-[#C5A059] shrink-0" />
          <span>
            <strong className="text-[#1A1A1A]">Lembrete:</strong> A consulta de avaliação inicial é uma conversa franca para você conhecer o espaço e tirar todas as suas dúvidas.
          </span>
        </div>

      </div>
    </section>
  );
};
