import React from 'react';
import { ShieldCheck, Sparkles, Crown, Smile, HeartHandshake, MapPin } from 'lucide-react';
import { TRUST_DIFFERENTIALS } from '../data/expertData';

export const WhyTrustSection: React.FC = () => {
  // Map icon strings to Lucide components
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'ShieldCheck':
        return <ShieldCheck className="w-6 h-6 text-[#C5A059]" />;
      case 'Sparkles':
        return <Sparkles className="w-6 h-6 text-[#C5A059]" />;
      case 'Crown':
        return <Crown className="w-6 h-6 text-[#C5A059]" />;
      case 'Smile':
        return <Smile className="w-6 h-6 text-[#C5A059]" />;
      case 'HeartHandshake':
        return <HeartHandshake className="w-6 h-6 text-[#C5A059]" />;
      case 'MapPin':
        return <MapPin className="w-6 h-6 text-[#C5A059]" />;
      default:
        return <Sparkles className="w-6 h-6 text-[#C5A059]" />;
    }
  };

  return (
    <section id="por-que-confiar" className="py-14 sm:py-20 px-4 bg-[#FDFBF7] border-t border-[#EAE5DD] relative">
      <div className="max-w-5xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#F4F1ED] border border-[#C5A059]/30 text-[11px] text-[#8E6D29] font-semibold tracking-wider uppercase mb-3">
            <ShieldCheck className="w-3.5 h-3.5 text-[#C5A059]" />
            <span>Transparência & Exclusividade</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif text-[#1A1A1A]">
            Por Que Confiar no Meu Trabalho?
          </h2>
          <p className="text-xs sm:text-sm text-[#666666] mt-2 max-w-lg mx-auto">
            Pilares inegociáveis que garantem sua tranquilidade antes, durante e após o seu procedimento.
          </p>
        </div>

        {/* 6 Minimalist Differential Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {TRUST_DIFFERENTIALS.map((diff, idx) => (
            <div
              key={idx}
              className="p-6 sm:p-7 rounded-2xl bg-white border border-[#EAE5DD] hover:border-[#C5A059] transition-all duration-300 hover:-translate-y-1 shadow-sm hover:shadow-md flex flex-col text-left group"
            >
              <div className="w-12 h-12 rounded-2xl bg-[#FDFBF7] border border-[#EAE5DD] flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                {getIcon(diff.icon)}
              </div>

              <h3 className="text-base font-serif font-bold text-[#1A1A1A] mb-2 leading-snug group-hover:text-[#8E6D29] transition-colors">
                {diff.title}
              </h3>

              <p className="text-xs sm:text-sm text-[#666666] leading-relaxed flex-1">
                {diff.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
