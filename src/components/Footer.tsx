import React from 'react';
import { Instagram, MessageCircle, MapPin } from 'lucide-react';
import { EXPERT_INFO, DEFAULT_WHATSAPP_LINK } from '../data/expertData';

export const Footer: React.FC = () => {
  return (
    <footer className="py-12 px-4 bg-white border-t border-[#EAE5DD] text-center relative">
      <div className="max-w-4xl mx-auto space-y-6">
        
        {/* Name in Hand-written cursive signature font */}
        <div>
          <span className="font-signature text-4xl sm:text-5xl md:text-6xl text-[#C5A059] block select-none">
            {EXPERT_INFO.name}
          </span>
          <span className="text-[11px] uppercase tracking-[0.25em] text-[#1A1A1A] font-semibold block mt-1">
            {EXPERT_INFO.title}
          </span>
          <span className="text-xs text-[#777777] block mt-0.5">
            {EXPERT_INFO.location}
          </span>
        </div>

        {/* Social Links */}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <a
            href={EXPERT_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#FDFBF7] border border-[#EAE5DD] text-xs text-[#1A1A1A] hover:border-[#C5A059] hover:bg-white transition active:scale-95 shadow-xs"
          >
            <Instagram className="w-4 h-4 text-[#C5A059]" />
            <span>@queziamachadoestetica</span>
          </a>

          <a
            href={DEFAULT_WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 hover:bg-emerald-100 transition active:scale-95 shadow-xs"
          >
            <MessageCircle className="w-4 h-4 text-emerald-600" />
            <span>WhatsApp Direto</span>
          </a>
        </div>

        {/* Legal and Disclaimer */}
        <div className="pt-6 border-t border-gray-100 text-[11px] text-[#888888] space-y-1 max-w-xl mx-auto">
          <p>
            © {new Date().getFullYear()} {EXPERT_INFO.name} — Estética & Cosmetologia. Todos os direitos reservados.
          </p>
          <p className="text-[10px] text-[#999999]">
            Campo Grande – Rio de Janeiro / RJ • Atendimento exclusivo com hora marcada.
          </p>
        </div>

      </div>
    </footer>
  );
};
