import React from 'react';
import { Sparkles, CheckCircle2, MessageCircle } from 'lucide-react';
import { EXPERT_INFO, DEFAULT_WHATSAPP_LINK } from '../data/expertData';

export const AboutSection: React.FC = () => {
  return (
    <section id="sobre-mim" className="py-14 sm:py-20 px-4 bg-[#FDFBF7] relative">
      <div className="max-w-5xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#F4F1ED] border border-[#C5A059]/30 text-[11px] text-[#8E6D29] font-semibold tracking-wider uppercase mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" />
            <span>Autoridade & Dedicação Pessoal</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif text-[#1A1A1A]">
            Quem Sou Eu
          </h2>
          <p className="text-xs sm:text-sm text-[#666666] mt-2 max-w-lg mx-auto">
            Mais do que estética: uma paixão em transformar vidas resgatando a confiança no espelho.
          </p>
        </div>

        {/* 2-Column Responsive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          
          {/* Photos of Quezia (Authority & Behind-the-scenes) */}
          <div className="md:col-span-5 space-y-4">
            <div className="relative rounded-3xl p-1 bg-gradient-to-b from-[#C5A059]/50 via-[#E2C08D]/30 to-[#EAE5DD] shadow-lg">
              <div className="relative rounded-[22px] overflow-hidden bg-[#F4F1ED] aspect-[3/4] max-h-[420px]">
                <img
                  src={EXPERT_INFO.photos.about1}
                  alt="Quezia Machado Esteticista"
                  className="w-full h-full object-cover object-top"
                  referrerPolicy="no-referrer"
                />
                
                <div className="absolute bottom-3 left-3 right-3 p-3 rounded-2xl bg-white/95 backdrop-blur-md border border-[#EAE5DD] text-center shadow-md">
                  <span className="font-serif font-bold text-sm text-[#1A1A1A] block">
                    {EXPERT_INFO.name}
                  </span>
                  <span className="text-[10px] text-[#C5A059] tracking-wider uppercase font-semibold">
                    {EXPERT_INFO.title} • {EXPERT_INFO.location}
                  </span>
                </div>
              </div>
            </div>

            {/* Second Supporting Photo */}
            <div className="p-3.5 rounded-2xl bg-white border border-[#EAE5DD] flex items-center gap-3.5 shadow-sm">
              <img
                src={EXPERT_INFO.photos.about2}
                alt="Atendimento Quezia Machado"
                className="w-14 h-14 rounded-xl object-cover border border-[#C5A059]/40 shrink-0"
                referrerPolicy="no-referrer"
              />
              <div className="text-left">
                <span className="text-xs font-bold text-[#1A1A1A] block">
                  Atendimento 100% Individualizado
                </span>
                <p className="text-[11px] text-[#666666] leading-snug">
                  Cuidado minucioso em cada detalhe anatômico em Campo Grande - RJ.
                </p>
              </div>
            </div>
          </div>

          {/* 1st Person Human Story and Bullets */}
          <div className="md:col-span-7 space-y-5 text-left">
            
            <div className="space-y-3.5 text-sm sm:text-base text-[#444444] leading-relaxed">
              <p>
                <strong className="text-[#1A1A1A] font-serif text-lg sm:text-xl block mb-1">
                  Olá, eu sou a Quezia Machado.
                </strong>
                Minha missão nunca foi mudar quem você é, e sim realçar os detalhes únicos que fazem você ser quem você é. Acredito que a verdadeira estética não grita — ela sussurra elegância, viço e descanso.
              </p>

              <p>
                Durante anos de atuação como <strong>Esteticista & Cosmetóloga</strong>, desenvolvi uma sensibilidade apurada para entender o que realmente incomoda cada mulher que se senta à minha frente. Não aplico receitas prontas nem sigo modismos que deixam todas com o mesmo rosto.
              </p>

              <div className="p-4 rounded-2xl bg-[#F4F1ED] border border-[#EAE5DD] text-[#1A1A1A] italic font-serif text-sm sm:text-base">
                "Aqui, você é cuidada diretamente por mim do primeiro minuto ao pós-atendimento. Sua segurança, conforto e felicidade ao se olhar no espelho são inegociáveis."
              </div>
            </div>

            {/* Differential Bullets */}
            <div className="pt-2 space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-[#C5A059]/15 border border-[#C5A059] flex items-center justify-center shrink-0 mt-0.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#8E6D29]" />
                </div>
                <span className="text-xs sm:text-sm text-[#333333]">
                  <strong className="text-[#1A1A1A]">Avaliação honesta:</strong> só recomendo procedimentos que realmente agregam valor à sua imagem.
                </span>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-[#C5A059]/15 border border-[#C5A059] flex items-center justify-center shrink-0 mt-0.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#8E6D29]" />
                </div>
                <span className="text-xs sm:text-sm text-[#333333]">
                  <strong className="text-[#1A1A1A]">Zero artificialismo:</strong> foco supremo em naturalidade, proporção áurea e harmonia suave.
                </span>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-[#C5A059]/15 border border-[#C5A059] flex items-center justify-center shrink-0 mt-0.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#8E6D29]" />
                </div>
                <span className="text-xs sm:text-sm text-[#333333]">
                  <strong className="text-[#1A1A1A]">Produtos padrão ouro:</strong> uso estrito de ativos e bioestimuladores certificados pela Anvisa.
                </span>
              </div>
            </div>

            {/* Direct WhatsApp Action */}
            <div className="pt-2">
              <a
                href={DEFAULT_WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-[#1A1A1A] hover:bg-[#C5A059] text-white text-xs sm:text-sm font-bold shadow-md transition active:scale-95 cursor-pointer uppercase tracking-wider"
              >
                <MessageCircle className="w-4 h-4 fill-white" />
                <span>Quero conversar com a Quezia</span>
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
