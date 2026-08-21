import React, { useState } from 'react';
import { Camera } from 'lucide-react';
import { EXPERT_INFO } from '../data/expertData';
import { LightboxModal } from './LightboxModal';
import { GalleryItem } from '../types';

export const ExpertBackstageSection: React.FC = () => {
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryItem | null>(null);

  const backstagePhotos: GalleryItem[] = [
    {
      id: 101,
      title: "Atendimento Personalizado & Exclusivo",
      imageUrl: EXPERT_INFO.photos.about1,
      description: "Escuta atenta e planejamento milimétrico para cada paciente.",
      category: "Bastidores",
    },
    {
      id: 102,
      title: "Ambiente Acolhedor em Campo Grande - RJ",
      imageUrl: EXPERT_INFO.photos.about2,
      description: "Espaço reservado, elegante e desenhado para o seu conforto.",
      category: "Espaço VIP",
    },
    {
      id: 103,
      title: "Técnica, Precisão & Arte Cosmética",
      imageUrl: EXPERT_INFO.photos.hero,
      description: "Excelência em cosmetologia de alta performance com Quezia Machado.",
      category: "Especialista",
    },
  ];

  return (
    <section className="py-14 sm:py-20 px-4 bg-[#FDFBF7] border-t border-[#EAE5DD] relative">
      <div className="max-w-5xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#F4F1ED] border border-[#C5A059]/30 text-[11px] text-[#8E6D29] font-semibold tracking-wider uppercase mb-3">
            <Camera className="w-3.5 h-3.5 text-[#C5A059]" />
            <span>Bastidores & Atendimento</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif text-[#1A1A1A]">
            Por Trás de Cada Transformação
          </h2>
          <p className="text-xs sm:text-sm text-[#666666] mt-2 max-w-lg mx-auto">
            Conheça o cuidado artesanal e o carinho dedicado a você em cada visita.
          </p>
        </div>

        {/* 3 Photos Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 sm:gap-6">
          {backstagePhotos.map((photo) => (
            <div
              key={photo.id}
              onClick={() => setSelectedPhoto(photo)}
              className="group relative rounded-2xl overflow-hidden bg-white border border-[#EAE5DD] hover:border-[#C5A059] transition-all duration-300 hover:-translate-y-1 shadow-sm hover:shadow-md cursor-pointer"
            >
              <div className="relative aspect-[3/4] overflow-hidden bg-stone-100">
                <img
                  src={photo.imageUrl}
                  alt={photo.title}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />

                {/* Top Badge */}
                <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-white/95 backdrop-blur-md border border-[#EAE5DD] text-[10px] uppercase tracking-wider text-[#1A1A1A] font-bold shadow-sm">
                  {photo.category}
                </div>

                {/* Bottom Overlay */}
                <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/85 via-black/40 to-transparent text-left">
                  <h3 className="text-sm font-serif font-bold text-white leading-tight">
                    {photo.title}
                  </h3>
                  <p className="text-[11px] text-[#EAE5DD] mt-0.5 line-clamp-2">
                    {photo.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      <LightboxModal
        item={selectedPhoto}
        onClose={() => setSelectedPhoto(null)}
      />
    </section>
  );
};
