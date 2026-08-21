import React from 'react';
import { Sparkles, MessageCircle, MapPin, Heart, HelpCircle, Eye, User, Video } from 'lucide-react';
import { EXPERT_INFO, DEFAULT_WHATSAPP_LINK } from '../data/expertData';

interface NavbarMarqueeProps {
  onOpenQuiz: () => void;
}

export const NavbarMarquee: React.FC<NavbarMarqueeProps> = ({ onOpenQuiz }) => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const navItems = [
    { id: 'sobre-mim', label: 'Sobre mim', icon: User },
    { id: 'video-apresentacao', label: 'Vídeo de Apresentação', icon: Video },
    { id: 'provas-visuais', label: 'Prova Visual', icon: Eye },
    { id: 'harmonizacao-coracao', label: 'Harmonização de 💚', icon: Heart },
    { id: 'por-que-confiar', label: 'Por que confiar em mim', icon: HelpCircle },
    { id: 'como-funciona', label: 'Como Funciona', icon: Sparkles },
    { id: 'onde-encontrar', label: 'Onde nos Encontrar', icon: MapPin },
    { id: 'contato-whatsapp', label: 'Contato WhatsApp', icon: MessageCircle },
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-[#FDFBF7]/95 backdrop-blur-md border-b border-[#EAE5DD] shadow-sm">
      {/* Top Header Bar with Expert Branding & Quick Quiz Trigger */}
      <div className="max-w-5xl mx-auto px-4 py-2.5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="relative">
            <img
              src={EXPERT_INFO.photos.hero}
              alt={EXPERT_INFO.name}
              className="w-10 h-10 rounded-full object-cover border-2 border-[#C5A059] shadow-sm"
              referrerPolicy="no-referrer"
            />
            <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 border-2 border-[#FDFBF7] rounded-full animate-pulse"></span>
          </div>
          <div>
            <span className="font-serif text-lg font-bold tracking-tight text-[#1A1A1A] block leading-tight">
              {EXPERT_INFO.name}
            </span>
            <span className="text-[10px] text-[#C5A059] tracking-[0.2em] uppercase font-semibold">
              {EXPERT_INFO.title}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Quiz Trigger button */}
          <button
            onClick={onOpenQuiz}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#C5A059]/10 text-[#8E6D29] border border-[#C5A059]/30 text-xs font-semibold hover:bg-[#C5A059]/20 transition active:scale-95 cursor-pointer shadow-sm"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" />
            <span>Fazer Quiz</span>
          </button>

          {/* Quick WhatsApp button */}
          <a
            href={DEFAULT_WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#1A1A1A] text-white text-xs font-bold hover:bg-[#C5A059] transition-all active:scale-95 shadow-sm"
          >
            <MessageCircle className="w-3.5 h-3.5 text-[#C5A059]" />
            <span className="hidden sm:inline">WhatsApp</span>
            <span className="sm:hidden">Agendar</span>
          </a>
        </div>
      </div>

      {/* Slowly moving Navigation Ticker / Logradouro */}
      <div className="w-full bg-[#1A1A1A] text-[#FDFBF7] border-b border-[#C5A059]/30 overflow-hidden py-2 relative select-none">
        <div className="animate-marquee flex items-center gap-6 text-[10px] uppercase tracking-[0.2em] font-medium">
          {/* Loop twice to make continuous infinite scroll */}
          {[...navItems, ...navItems].map((item, idx) => {
            const Icon = item.icon;
            return (
              <button
                key={`${item.id}-${idx}`}
                onClick={() => scrollToSection(item.id)}
                className="inline-flex items-center gap-2 text-[#FDFBF7] hover:text-[#C5A059] transition-colors whitespace-nowrap cursor-pointer group"
              >
                <Icon className="w-3 h-3 text-[#C5A059] group-hover:scale-110 transition-transform" />
                <span>{item.label}</span>
                <span className="text-[#C5A059]/50 ml-2">•</span>
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
};
