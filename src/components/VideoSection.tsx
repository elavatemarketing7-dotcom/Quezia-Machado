import React, { useState, useRef, useEffect } from 'react';
import { Sparkles, ExternalLink, ShieldCheck, Heart, Volume2, VolumeX, Play, Pause } from 'lucide-react';
import { EXPERT_INFO, DEFAULT_WHATSAPP_LINK } from '../data/expertData';

export const VideoSection: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isMuted, setIsMuted] = useState<boolean>(true);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);

  // imgur video direct mp4 or iframe url
  const imgurId = "QuTtC41";
  const directVideoSrc = `https://i.imgur.com/${imgurId}.mp4`;
  const directWebmSrc = `https://i.imgur.com/${imgurId}.webm`;

  useEffect(() => {
    // Autoplay video automatically without requiring any click
    if (videoRef.current) {
      videoRef.current.defaultMuted = true;
      videoRef.current.muted = true;
      const playPromise = videoRef.current.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            setIsPlaying(true);
          })
          .catch((err) => {
            console.log("Autoplay handled:", err);
          });
      }
    }
  }, []);

  const toggleAudio = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (videoRef.current) {
      const nextMuted = !isMuted;
      videoRef.current.muted = nextMuted;
      setIsMuted(nextMuted);
    }
  };

  const togglePlay = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
        setIsPlaying(false);
      } else {
        videoRef.current.play();
        setIsPlaying(true);
      }
    }
  };

  const imgurPageUrl = `https://imgur.com/${imgurId}`;

  return (
    <section id="video-apresentacao" className="py-14 sm:py-20 px-4 bg-white border-y border-[#EAE5DD] relative">
      <div className="max-w-5xl mx-auto">
        
        {/* Section Header Tag */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#F4F1ED] border border-[#C5A059]/30 text-[11px] text-[#8E6D29] font-semibold tracking-wider uppercase mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" />
            <span>Vídeo de Apresentação • Procedimento em Detalhes</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif text-[#1A1A1A]">
            Sinta a Experiência do Método <span className="text-[#C5A059] italic">Quezia Machado</span>
          </h2>
        </div>

        {/* 2-Column Responsive Layout (Mobile Stacked, Desktop Side-by-Side) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Column 1: Video Player Container */}
          <div className="lg:col-span-7">
            <div className="relative rounded-3xl p-1 bg-gradient-to-tr from-[#C5A059]/40 via-[#E2C08D]/30 to-[#EAE5DD] shadow-lg">
              <div 
                onClick={togglePlay}
                className="relative rounded-[22px] overflow-hidden bg-black aspect-[9/16] sm:aspect-[4/3] max-h-[480px] flex items-center justify-center cursor-pointer group"
              >
                
                {/* Embedded Video element playing automatically */}
                <video
                  ref={videoRef}
                  autoPlay
                  muted={isMuted}
                  loop
                  playsInline
                  poster={EXPERT_INFO.photos.about1}
                  className="w-full h-full object-cover"
                  onPlay={() => setIsPlaying(true)}
                  onPause={() => setIsPlaying(false)}
                >
                  <source src={directVideoSrc} type="video/mp4" />
                  <source src={directWebmSrc} type="video/webm" />
                  Seu navegador não suporta a reprodução direta deste vídeo.
                </video>

                {/* Subtle Overlay Controls at Bottom */}
                <div className="absolute inset-x-0 bottom-0 p-3.5 bg-gradient-to-t from-black/85 via-black/40 to-transparent flex items-center justify-between z-20">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={togglePlay}
                      className="w-9 h-9 rounded-full bg-white/95 hover:bg-white text-[#1A1A1A] flex items-center justify-center transition shadow-md cursor-pointer active:scale-95"
                      aria-label={isPlaying ? "Pausar vídeo" : "Reproduzir vídeo"}
                    >
                      {isPlaying ? (
                        <Pause className="w-4 h-4 text-[#1A1A1A]" />
                      ) : (
                        <Play className="w-4 h-4 text-[#1A1A1A] fill-[#1A1A1A] ml-0.5" />
                      )}
                    </button>

                    <button
                      onClick={toggleAudio}
                      className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/95 hover:bg-white text-[#1A1A1A] text-xs font-bold transition shadow-md cursor-pointer active:scale-95"
                      aria-label={isMuted ? "Ativar som" : "Mutar som"}
                    >
                      {isMuted ? (
                        <>
                          <VolumeX className="w-4 h-4 text-[#C5A059]" />
                          <span>Ativar Som</span>
                        </>
                      ) : (
                        <>
                          <Volume2 className="w-4 h-4 text-emerald-600" />
                          <span>Som Ativo</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-[10px] text-white font-medium">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                    <span>Ao Vivo / Contínuo</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Direct Link fallback */}
            <div className="mt-3 text-center">
              <a
                href={imgurPageUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs text-[#777777] hover:text-[#C5A059] transition underline"
              >
                <span>Assistir em tela cheia no Imgur</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>

          {/* Column 2: Exact Requested Copy Beside the Video */}
          <div className="lg:col-span-5 space-y-5 text-left">
            <div className="p-6 rounded-2xl bg-[#FDFBF7] border border-[#EAE5DD] shadow-sm relative">
              <div className="absolute -top-3 left-6 px-3 py-0.5 rounded-full bg-[#1A1A1A] text-[#FDFBF7] text-[10px] font-bold tracking-widest uppercase">
                Propósito & Cuidado
              </div>

              {/* Exact Text from Prompt */}
              <blockquote className="text-base sm:text-lg font-serif italic text-[#1A1A1A] leading-relaxed pt-2">
                "Descubra como a beleza pode ser realçada com técnica, sensibilidade e propósito. Resultados naturais e transformadores. Aperte o play e sinta a diferença de ser cuidada por quem entende que sua beleza é única, e merece atenção especial."
              </blockquote>

              <div className="mt-4 pt-4 border-t border-[#EAE5DD] flex items-center gap-3">
                <img
                  src={EXPERT_INFO.photos.hero}
                  alt={EXPERT_INFO.name}
                  className="w-10 h-10 rounded-full object-cover border-2 border-[#C5A059]"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="font-serif font-bold text-sm text-[#1A1A1A] leading-tight">
                    {EXPERT_INFO.name}
                  </h4>
                  <span className="text-[11px] text-[#C5A059] font-medium">
                    {EXPERT_INFO.title}
                  </span>
                </div>
              </div>
            </div>

            {/* Fast Bullet Pillars */}
            <div className="space-y-2.5">
              <div className="flex items-start gap-2.5 p-3 rounded-xl bg-[#F4F1ED] border border-[#EAE5DD]">
                <ShieldCheck className="w-4 h-4 text-[#C5A059] shrink-0 mt-0.5" />
                <p className="text-xs text-[#555555]">
                  <strong className="text-[#1A1A1A]">Técnica Apurada:</strong> Domínio anatômico para resultados discretos, seguros e sem exageros.
                </p>
              </div>

              <div className="flex items-start gap-2.5 p-3 rounded-xl bg-[#F4F1ED] border border-[#EAE5DD]">
                <Heart className="w-4 h-4 text-[#C5A059] shrink-0 mt-0.5" />
                <p className="text-xs text-[#555555]">
                  <strong className="text-[#1A1A1A]">Sensibilidade Feminina:</strong> Escuta atenta para entender o que realmente incomoda você.
                </p>
              </div>
            </div>

            {/* Direct CTA */}
            <a
              href={DEFAULT_WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3.5 px-4 rounded-xl bg-[#1A1A1A] hover:bg-[#C5A059] text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 active:scale-95 transition-all shadow-sm cursor-pointer uppercase tracking-wider"
            >
              <span>Quero agendar meu procedimento</span>
              <ExternalLink className="w-4 h-4" />
            </a>

          </div>

        </div>

      </div>
    </section>
  );
};
