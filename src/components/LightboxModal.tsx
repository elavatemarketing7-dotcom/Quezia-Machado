import React from 'react';
import { X } from 'lucide-react';
import { GalleryItem } from '../types';

interface LightboxModalProps {
  item: GalleryItem | null;
  onClose: () => void;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({ item, onClose }) => {
  if (!item) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-fadeIn"
      onClick={onClose}
    >
      <div 
        className="relative max-w-2xl w-full bg-white border border-[#EAE5DD] rounded-3xl p-5 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-black/60 hover:bg-black text-white flex items-center justify-center transition shadow-md cursor-pointer"
          aria-label="Fechar"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Image Container */}
        <div className="relative rounded-2xl overflow-hidden bg-stone-50 aspect-auto max-h-[70vh] flex items-center justify-center">
          <img
            src={item.imageUrl}
            alt={item.title}
            className="w-full h-auto max-h-[70vh] object-contain rounded-2xl"
            referrerPolicy="no-referrer"
          />
        </div>

        {/* Caption */}
        <div className="mt-4 text-center">
          {item.category && (
            <span className="inline-block text-[11px] uppercase tracking-wider px-3 py-0.5 rounded-full bg-[#F4F1ED] text-[#8E6D29] border border-[#C5A059]/30 font-bold mb-1.5">
              {item.category}
            </span>
          )}
          <h4 className="text-lg font-serif text-[#1A1A1A] font-bold">{item.title}</h4>
          {item.description && (
            <p className="text-xs sm:text-sm text-[#666666] mt-1">{item.description}</p>
          )}
          <p className="text-[11px] text-gray-400 mt-2 italic">
            * Resultados individualizados. Fotos ilustrativas e autorizadas de procedimentos realizados.
          </p>
        </div>
      </div>
    </div>
  );
};
