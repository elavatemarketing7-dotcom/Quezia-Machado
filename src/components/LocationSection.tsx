import React from 'react';
import { MapPin, Navigation, Clock, ExternalLink, MessageCircle } from 'lucide-react';
import { DEFAULT_WHATSAPP_LINK } from '../data/expertData';

export const LocationSection: React.FC = () => {
  // Google Maps Search Query for Campo Grande - RJ
  const googleMapsUrl = "https://www.google.com/maps/search/?api=1&query=Campo+Grande+Rio+de+Janeiro+RJ";
  // Safe embed URL for Campo Grande RJ
  const mapEmbedUrl = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d58850.5528347895!2d-37.61869842187501!3d-22.9038234!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9be1a5f6e6244f%3A0x7d025b90fca7a77e!2sCampo%20Grande%2C%20Rio%20de%20Janeiro%20-%20RJ!5e0!3m2!1spt-BR!2sbr!4v1700000000000!5m2!1spt-BR!2sbr";

  return (
    <section id="onde-encontrar" className="py-14 sm:py-20 px-4 bg-white border-t border-[#EAE5DD] relative">
      <div className="max-w-5xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#F4F1ED] border border-[#C5A059]/30 text-[11px] text-[#8E6D29] font-semibold tracking-wider uppercase mb-3">
            <MapPin className="w-3.5 h-3.5 text-[#C5A059]" />
            <span>Localização & Fácil Acesso</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif text-[#1A1A1A]">
            Onde Nos Encontrar
          </h2>
          <p className="text-xs sm:text-sm text-[#666666] mt-2 max-w-lg mx-auto">
            Atendimento com hora marcada em um espaço reservado e acolhedor em Campo Grande – RJ.
          </p>
        </div>

        {/* 2-Column Responsive Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          
          {/* Info Card */}
          <div className="lg:col-span-5 space-y-4 text-left">
            <div className="p-6 rounded-2xl bg-[#FDFBF7] border border-[#EAE5DD] shadow-sm space-y-4">
              
              <div className="flex items-start gap-3.5">
                <div className="w-11 h-11 rounded-2xl bg-white border border-[#EAE5DD] flex items-center justify-center shrink-0 shadow-xs">
                  <MapPin className="w-5 h-5 text-[#C5A059]" />
                </div>
                <div>
                  <h3 className="text-base font-serif font-bold text-[#1A1A1A]">
                    Endereço
                  </h3>
                  <p className="text-xs sm:text-sm text-[#1A1A1A] font-semibold mt-0.5">
                    📍 Campo Grande – Rio de Janeiro, RJ
                  </p>
                  <p className="text-[12px] text-[#666666] mt-1">
                    Região central de Campo Grande com estacionamento próximo e fácil acesso.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 pt-3 border-t border-[#EAE5DD]">
                <div className="w-11 h-11 rounded-2xl bg-white border border-[#EAE5DD] flex items-center justify-center shrink-0 shadow-xs">
                  <Clock className="w-5 h-5 text-[#C5A059]" />
                </div>
                <div>
                  <h3 className="text-base font-serif font-bold text-[#1A1A1A]">
                    Atendimento
                  </h3>
                  <p className="text-xs sm:text-sm text-[#555555] mt-0.5">
                    Segunda a Sábado — Exclusivamente com agendamento prévio
                  </p>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href={googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 px-4 rounded-xl bg-white border border-[#EAE5DD] hover:border-[#C5A059] text-[#1A1A1A] text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all shadow-sm cursor-pointer"
                >
                  <Navigation className="w-4 h-4 text-[#C5A059]" />
                  <span>Abrir Rota no Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5 text-gray-400" />
                </a>
              </div>

            </div>

            {/* Direct WhatsApp Appointment hint */}
            <a
              href={DEFAULT_WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="block p-4 rounded-2xl bg-emerald-50/90 border border-emerald-300 text-emerald-900 text-xs hover:bg-emerald-100 transition shadow-sm"
            >
              <div className="flex items-center gap-2 font-bold text-emerald-800 mb-1">
                <MessageCircle className="w-4 h-4 text-emerald-600" />
                <span>Deseja confirmar o endereço exato?</span>
              </div>
              <span className="text-emerald-700">Chame no WhatsApp para receber a localização detalhada e tirar suas dúvidas.</span>
            </a>
          </div>

          {/* Map Frame */}
          <div className="lg:col-span-7">
            <div className="relative rounded-3xl p-1 bg-gradient-to-tr from-[#C5A059]/40 via-[#E2C08D]/30 to-[#EAE5DD] shadow-md">
              <div className="relative rounded-[22px] overflow-hidden bg-stone-100 aspect-[16/10] min-h-[300px]">
                <iframe
                  title="Localização Campo Grande RJ"
                  src={mapEmbedUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full object-cover"
                ></iframe>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
