import React, { useState, useEffect } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { DEFAULT_WHATSAPP_LINK } from '../data/expertData';

export const FloatingWhatsApp: React.FC = () => {
  const [showTooltip, setShowTooltip] = useState<boolean>(true);

  useEffect(() => {
    // Hide tooltip after 9 seconds or keep collapsed
    const timer = setTimeout(() => {
      setShowTooltip(false);
    }, 9000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-2 animate-fadeIn">
      {/* Speech bubble tooltip */}
      {showTooltip && (
        <div className="relative max-w-[240px] p-3 rounded-2xl bg-white border border-[#EAE5DD] text-left shadow-xl animate-bounce">
          <button
            onClick={() => setShowTooltip(false)}
            className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-gray-100 text-gray-400 hover:text-black flex items-center justify-center text-[10px]"
            aria-label="Fechar mensagem"
          >
            <X className="w-3 h-3" />
          </button>
          
          <div className="flex items-center gap-1.5 mb-1">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="text-[11px] font-bold text-[#1A1A1A]">
              Quezia Machado
            </span>
          </div>
          <p className="text-[11px] text-[#555555] leading-tight">
            Olá! Quer tirar dúvidas sobre seu caso antes de agendar? Fale comigo! ✨
          </p>
        </div>
      )}

      {/* Main Floating Button */}
      <a
        href={DEFAULT_WHATSAPP_LINK}
        target="_blank"
        rel="noopener noreferrer"
        className="group relative flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#1A1A1A] hover:bg-[#C5A059] text-white font-bold text-xs sm:text-sm shadow-2xl hover:scale-105 active:scale-95 transition-all cursor-pointer uppercase tracking-wider"
        aria-label="Conversar no WhatsApp com Quezia Machado"
      >
        <div className="relative">
          <MessageCircle className="w-5 h-5 fill-white text-[#C5A059]" />
          <span className="absolute -top-1 -right-1 w-2 h-2 bg-emerald-500 border border-white rounded-full"></span>
        </div>
        <span>
          WhatsApp
        </span>
      </a>
    </div>
  );
};
