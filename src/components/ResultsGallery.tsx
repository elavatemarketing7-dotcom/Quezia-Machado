import React, { useState, useRef, useEffect, useCallback } from 'react';
import { ZoomIn, Eye, MessageCircle, AlertCircle, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { PROVAS_SOCIAIS_GALLERY, DEFAULT_WHATSAPP_LINK } from '../data/expertData';
import { GalleryItem } from '../types';
import { LightboxModal } from './LightboxModal';

export const ResultsGallery: React.FC = () => {
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const isUserInteractingRef = useRef<boolean>(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const totalItems = PROVAS_SOCIAIS_GALLERY.length;

  const scrollToCard = useCallback((index: number) => {
    if (!scrollContainerRef.current) return;
    const container = scrollContainerRef.current;
    const cards = container.children;
    if (cards[index]) {
      const targetCard = cards[index] as HTMLElement;
      container.scrollTo({
        left: targetCard.offsetLeft - container.offsetLeft,
        behavior: 'smooth',
      });
      setCurrentIndex(index);
    }
  }, []);

  const handleNext = useCallback(() => {
    const nextIdx = (currentIndex + 1) % totalItems;
    scrollToCard(nextIdx);
  }, [currentIndex, totalItems, scrollToCard]);

  const handlePrev = useCallback(() => {
    const prevIdx = (currentIndex - 1 + totalItems) % totalItems;
    scrollToCard(prevIdx);
  }, [currentIndex, totalItems, scrollToCard]);

  // Automatic sliding effect every 3.5 seconds
  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      if (!isUserInteractingRef.current) {
        handleNext();
      }
    }, 3500);

    return () => clearInterval(interval);
  }, [isPaused, handleNext]);

  // Track active slide on scroll
  const handleScroll = () => {
    if (!scrollContainerRef.current) return;
    const container = scrollContainerRef.current;
    const scrollPos = container.scrollLeft;
    const cardWidth = container.clientWidth * 0.8;
    const newIdx = Math.round(scrollPos / (cardWidth || 1));
    if (newIdx >= 0 && newIdx < totalItems && newIdx !== currentIndex) {
      setCurrentIndex(newIdx);
    }
  };

  const handleUserInteractionStart = () => {
    isUserInteractingRef.current = true;
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
  };

  const handleUserInteractionEnd = () => {
    timeoutRef.current = setTimeout(() => {
      isUserInteractingRef.current = false;
    }, 4000);
  };

  return (
    <section id="provas-visuais" className="py-14 sm:py-20 px-4 bg-white border-t border-[#EAE5DD] relative overflow-hidden">
      <div className="max-w-6xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center mb-8 sm:mb-10">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#F4F1ED] border border-[#C5A059]/30 text-[11px] text-[#8E6D29] font-semibold tracking-wider uppercase mb-3">
            <Eye className="w-3.5 h-3.5 text-[#C5A059]" />
            <span>Resultados Reais & Casos de Sucesso</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif text-[#1A1A1A]">
            Resultados que Falam por Si
          </h2>
          <p className="text-xs sm:text-sm text-[#666666] mt-2 max-w-xl mx-auto">
            Transformações sutis, elegantes e refinadas que deslizam automaticamente. Toque em qualquer foto para ampliar.
          </p>
        </div>

        {/* Carousel Controls Bar */}
        <div className="flex items-center justify-between max-w-5xl mx-auto mb-4 px-2">
          {/* Pause / Play Indicator */}
          <button
            onClick={() => setIsPaused(!isPaused)}
            className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FDFBF7] border border-[#EAE5DD] text-[11px] text-[#555555] hover:text-[#1A1A1A] hover:border-[#C5A059] transition cursor-pointer"
          >
            {isPaused ? (
              <>
                <Play className="w-3 h-3 text-[#C5A059] fill-[#C5A059]" />
                <span>Deslize pausado</span>
              </>
            ) : (
              <>
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                <span>Deslizando automático</span>
              </>
            )}
          </button>

          {/* Navigation Arrows */}
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrev}
              className="w-8 h-8 rounded-full bg-[#FDFBF7] border border-[#EAE5DD] text-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-white hover:border-[#1A1A1A] flex items-center justify-center transition shadow-xs cursor-pointer active:scale-95"
              aria-label="Foto anterior"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="text-xs text-[#777777] font-semibold">
              {currentIndex + 1} / {totalItems}
            </span>
            <button
              onClick={handleNext}
              className="w-8 h-8 rounded-full bg-[#FDFBF7] border border-[#EAE5DD] text-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-white hover:border-[#1A1A1A] flex items-center justify-center transition shadow-xs cursor-pointer active:scale-95"
              aria-label="Próxima foto"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Automatic Horizontal Carousel Track */}
        <div 
          ref={scrollContainerRef}
          onScroll={handleScroll}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={handleUserInteractionStart}
          onTouchEnd={handleUserInteractionEnd}
          onMouseDown={handleUserInteractionStart}
          onMouseUp={handleUserInteractionEnd}
          className="flex gap-4 sm:gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-4 pt-1 px-2 no-scrollbar"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {PROVAS_SOCIAIS_GALLERY.map((item, idx) => {
            const isActive = idx === currentIndex;
            return (
              <div
                key={item.id}
                onClick={() => setSelectedItem(item)}
                className={`snap-center shrink-0 w-[85%] sm:w-[55%] lg:w-[46%] group relative rounded-2xl overflow-hidden bg-[#FDFBF7] border transition-all duration-500 cursor-pointer shadow-sm hover:shadow-md ${
                  isActive ? 'border-[#C5A059] scale-[1.01]' : 'border-[#EAE5DD] opacity-90 hover:opacity-100'
                }`}
              >
                {/* Image Container */}
                <div className="relative aspect-[4/3] sm:aspect-[16/11] overflow-hidden bg-stone-100">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                  />
                  
                  {/* Floating Category Badge */}
                  <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-white/95 backdrop-blur-md border border-[#EAE5DD] text-[10px] uppercase tracking-wider text-[#1A1A1A] font-bold shadow-sm">
                    {item.category || 'Antes e Depois'}
                  </div>

                  {/* Zoom Icon Hint */}
                  <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center text-[#1A1A1A] group-hover:bg-[#C5A059] group-hover:text-white transition shadow-sm">
                    <ZoomIn className="w-4 h-4" />
                  </div>

                  {/* Bottom Overlay Info */}
                  <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/85 via-black/40 to-transparent text-left">
                    <h3 className="text-sm font-serif font-bold text-white leading-tight">
                      {item.title}
                    </h3>
                    {item.description && (
                      <p className="text-[11px] text-[#EAE5DD] line-clamp-1 mt-0.5">
                        {item.description}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Carousel Pagination Dots */}
        <div className="flex items-center justify-center gap-1.5 mt-4">
          {PROVAS_SOCIAIS_GALLERY.map((_, idx) => (
            <button
              key={idx}
              onClick={() => scrollToCard(idx)}
              className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                idx === currentIndex ? 'w-6 bg-[#C5A059]' : 'w-2 bg-gray-200 hover:bg-gray-400'
              }`}
              aria-label={`Ir para slide ${idx + 1}`}
            />
          ))}
        </div>

        {/* Disclaimer Note */}
        <div className="mt-8 flex items-center justify-center gap-2 text-center text-xs text-[#777777]">
          <AlertCircle className="w-3.5 h-3.5 text-[#C5A059] shrink-0" />
          <p className="italic">
            * Resultados podem variar de pessoa para pessoa. Cada anatomia é única e avaliada individualmente.
          </p>
        </div>

        {/* Gallery Action CTA */}
        <div className="mt-8 text-center">
          <a
            href={DEFAULT_WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-[#1A1A1A] hover:bg-[#C5A059] text-white font-bold text-xs sm:text-sm shadow-lg transition-all active:scale-95 cursor-pointer uppercase tracking-wider"
          >
            <MessageCircle className="w-4 h-4 fill-white" />
            <span>Quero um resultado natural assim</span>
          </a>
        </div>

      </div>

      {/* Lightbox Modal */}
      <LightboxModal
        item={selectedItem}
        onClose={() => setSelectedItem(null)}
      />
    </section>
  );
};
