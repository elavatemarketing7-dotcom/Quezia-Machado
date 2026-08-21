import React, { useState } from 'react';
import { Sparkles, MessageCircle, ArrowLeft, Check, X } from 'lucide-react';
import { EXPERT_INFO, QUIZ_QUESTIONS, getWhatsAppUrlWithMessage, DEFAULT_WHATSAPP_LINK } from '../data/expertData';
import { QuizAnswer } from '../types';

interface InteractiveQuizProps {
  onCloseToSite: () => void;
}

export const InteractiveQuiz: React.FC<InteractiveQuizProps> = ({ onCloseToSite }) => {
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [answers, setAnswers] = useState<QuizAnswer[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [analyzingProgress, setAnalyzingProgress] = useState<number>(0);
  const [analyzingText, setAnalyzingText] = useState<string>("Analisando...");
  const [isCompleted, setIsCompleted] = useState<boolean>(false);

  const totalQuestions = QUIZ_QUESTIONS.length;
  const currentQuestion = QUIZ_QUESTIONS[currentStep];

  // Handle selecting an answer
  const handleSelectOption = (optionLabel: string) => {
    const newAnswer: QuizAnswer = {
      questionId: currentQuestion.id,
      question: currentQuestion.question,
      selectedOption: optionLabel,
    };

    const updatedAnswers = [...answers.filter(a => a.questionId !== currentQuestion.id), newAnswer];
    setAnswers(updatedAnswers);

    // If there are more questions, go to next
    if (currentStep < totalQuestions - 1) {
      setTimeout(() => {
        setCurrentStep(prev => prev + 1);
      }, 200);
    } else {
      // Completed all questions -> Trigger "Analisando..." loading bar
      triggerAnalyzingFlow(updatedAnswers);
    }
  };

  // Analyzing animation step
  const triggerAnalyzingFlow = (_finalAnswers: QuizAnswer[]) => {
    setIsAnalyzing(true);
    setAnalyzingProgress(15);
    setAnalyzingText("Analisando perfil anatômico...");

    const timer1 = setTimeout(() => {
      setAnalyzingProgress(50);
      setAnalyzingText("Verificando compatibilidade com o Método...");
    }, 700);

    const timer2 = setTimeout(() => {
      setAnalyzingProgress(85);
      setAnalyzingText("Finalizando parâmetros de segurança...");
    }, 1400);

    const timer3 = setTimeout(() => {
      setAnalyzingProgress(100);
      setAnalyzingText("Análise concluída com sucesso!");
    }, 2000);

    const timerFinal = setTimeout(() => {
      setIsAnalyzing(false);
      setIsCompleted(true);
    }, 2400);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      clearTimeout(timerFinal);
    };
  };

  // Build WhatsApp message with quiz answers
  const generateQuizWhatsAppMessage = (): string => {
    const q1 = answers.find(a => a.questionId === 1)?.selectedOption || "Rejuvenescimento & Firmeza";
    const q2 = answers.find(a => a.questionId === 2)?.selectedOption || "Total naturalidade";
    const q3 = answers.find(a => a.questionId === 3)?.selectedOption || "Primeira vez";
    const q4 = answers.find(a => a.questionId === 4)?.selectedOption || "Rotina Ativa";
    const q5 = answers.find(a => a.questionId === 5)?.selectedOption || "Autoestima e Rosto descansado";

    const text = `Olá, Quezia! 👋 Fiz a Avaliação Personalizada no seu site e meu perfil deu 100% COMPATÍVEL com o seu método!\n\n📋 *Minhas Respostas:*\n• *Prioridade Facial:* ${q1}\n• *O que mais valorizo:* ${q2}\n• *Experiência Prévia:* ${q3}\n• *Minha Rotina:* ${q4}\n• *Minha Expectativa:* ${q5}\n\nGostaria de enviar minha avaliação e agendar um horário com você! ✨`;
    return getWhatsAppUrlWithMessage(text);
  };

  const currentSelectedValue = answers.find(a => a.questionId === currentQuestion?.id)?.selectedOption;
  const progressPercent = Math.round(((currentStep + 1) / totalQuestions) * 100);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/65 backdrop-blur-md overflow-y-auto animate-fadeIn">
      {/* Compact container on mobile */}
      <div className="relative w-full max-w-[420px] max-h-[94vh] flex flex-col bg-white/98 backdrop-blur-xl border border-white/90 rounded-[28px] sm:rounded-[36px] p-4 sm:p-6 shadow-2xl overflow-y-auto my-auto text-center">
        
        {/* Top Header with Quezia's Framed Photo & Name */}
        <div className="flex items-center justify-between pb-2.5 sm:pb-3 border-b border-gray-100 mb-2.5 sm:mb-3.5 text-left shrink-0">
          <div className="flex items-center gap-2">
            <div className="relative">
              <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full p-0.5 border-2 border-[#C5A059]">
                <img
                  src={EXPERT_INFO.photos.hero}
                  alt={EXPERT_INFO.name}
                  className="w-full h-full rounded-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <span className="absolute bottom-0 right-0 w-2 h-2 bg-emerald-500 border border-white rounded-full animate-pulse"></span>
            </div>
            <div>
              <span className="font-serif text-xs sm:text-sm font-bold text-[#1A1A1A] leading-tight block">
                {EXPERT_INFO.name}
              </span>
              <span className="text-[9px] sm:text-[10px] text-[#C5A059] tracking-wider uppercase font-semibold block">
                {EXPERT_INFO.title}
              </span>
            </div>
          </div>

          {/* Close / Skip button */}
          <button
            onClick={onCloseToSite}
            className="w-7 h-7 rounded-full bg-gray-100 text-gray-500 hover:text-[#1A1A1A] hover:bg-gray-200 transition flex items-center justify-center cursor-pointer"
            aria-label="Fechar"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* ----------------- STATE 1: ANALYZING LOADING BAR ----------------- */}
        {isAnalyzing && (
          <div className="py-6 sm:py-8 text-center flex flex-col items-center justify-center space-y-4 animate-fadeIn my-auto">
            <div className="relative">
              <div className="w-14 h-14 sm:w-18 sm:h-18 rounded-full p-1 bg-gradient-to-tr from-[#C5A059] via-[#E2C08D] to-[#C5A059] animate-spin">
                <div className="w-full h-full rounded-full bg-white flex items-center justify-center">
                  <Sparkles className="w-6 h-6 sm:w-7 sm:h-7 text-[#C5A059] animate-pulse" />
                </div>
              </div>
            </div>

            <div className="space-y-1 w-full max-w-xs">
              <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-[#C5A059] font-bold">
                Analisando
              </span>
              <h3 className="text-sm sm:text-base font-serif font-bold text-[#1A1A1A]">
                {analyzingText}
              </h3>
            </div>

            {/* Loading Bar */}
            <div className="w-full bg-gray-100 rounded-full h-1.5 overflow-hidden shadow-inner">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#C5A059] via-[#E2C08D] to-[#C5A059] transition-all duration-500 ease-out"
                style={{ width: `${analyzingProgress}%` }}
              ></div>
            </div>

            <p className="text-[11px] text-[#777777] italic">
              Cruzando respostas com o protocolo exclusivo da Quezia Machado...
            </p>
          </div>
        )}

        {/* ----------------- STATE 2: HIGH CONVERSION RESULT SCREEN (Compact Mobile) ----------------- */}
        {!isAnalyzing && isCompleted && (
          <div className="space-y-3 sm:space-y-4 animate-fadeIn flex flex-col items-center text-center my-auto">
            
            {/* Top Framed Avatar */}
            <div className="relative my-0.5">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full border-2 border-[#C5A059] p-0.5 shadow-sm">
                <img
                  src={EXPERT_INFO.photos.hero}
                  alt={EXPERT_INFO.name}
                  className="w-full h-full object-cover rounded-full"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 bg-[#C5A059] text-white text-[8px] sm:text-[9px] px-2 py-0.2 rounded-full font-bold uppercase tracking-wider shadow-sm whitespace-nowrap">
                100% Online
              </div>
            </div>

            {/* Result Tag & Heading */}
            <div className="pt-1">
              <span className="text-[#C5A059] text-[10px] font-bold tracking-[0.18em] uppercase block mb-1">
                Perfil Compatível
              </span>
              <h2 className="text-lg sm:text-2xl font-serif text-[#1A1A1A] leading-tight font-bold">
                Você é a Paciente Ideal.
              </h2>
              <p className="text-[#666666] text-xs sm:text-[13px] mt-1 leading-relaxed px-1">
                Com base nas suas respostas, o Método da <strong className="text-[#1A1A1A]">Quezia Machado</strong> entrega exatamente a naturalidade e segurança que você procura.
              </p>
            </div>

            {/* 3 Prominent Action Buttons (Compact on Mobile) */}
            <div className="flex flex-col gap-2 w-full pt-1">
              
              {/* Button 1: Enviar minha avaliação à Dra. */}
              <a
                href={generateQuizWhatsAppMessage()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 sm:py-3.5 rounded-xl sm:rounded-2xl btn-shimmer text-white font-bold text-[11px] sm:text-xs uppercase tracking-wider shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-95"
              >
                <MessageCircle className="w-3.5 h-3.5 fill-white shrink-0" />
                <span>1. Enviar minha avaliação à Dra.</span>
              </a>

              {/* Button 2: Chamar no WhatsApp sem compromisso */}
              <a
                href={DEFAULT_WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 sm:py-3 rounded-xl sm:rounded-2xl bg-[#25D366] hover:bg-[#20ba59] text-white font-bold text-[11px] sm:text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-xs cursor-pointer active:scale-95"
              >
                <MessageCircle className="w-3.5 h-3.5 fill-white shrink-0" />
                <span>2. Chamar no WhatsApp</span>
              </a>

              {/* Button 3: Não enviar e continuar no site */}
              <button
                onClick={onCloseToSite}
                className="w-full py-1.5 text-gray-500 hover:text-[#1A1A1A] font-medium text-[10px] sm:text-[11px] uppercase tracking-wider transition cursor-pointer"
              >
                3. Não enviar e continuar no site
              </button>

            </div>

          </div>
        )}

        {/* ----------------- STATE 3: INTERACTIVE QUIZ QUESTIONS (Ultra Compact) ----------------- */}
        {!isAnalyzing && !isCompleted && (
          <div className="space-y-2.5 sm:space-y-3.5 text-left my-auto">
            
            {/* Progress Header */}
            <div className="space-y-1">
              <div className="flex items-center justify-between text-[10px] sm:text-[11px] text-[#C5A059] font-bold uppercase tracking-wider">
                <span className="flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-[#C5A059]" />
                  Pergunta {currentStep + 1} de {totalQuestions}
                </span>
                <span>{progressPercent}%</span>
              </div>

              {/* Progress Bar */}
              <div className="w-full bg-gray-100 rounded-full h-1 overflow-hidden">
                <div
                  className="h-full rounded-full bg-[#C5A059] transition-all duration-300 ease-out"
                  style={{ width: `${progressPercent}%` }}
                ></div>
              </div>
            </div>

            {/* Question Title */}
            <div>
              <h3 className="text-sm sm:text-base md:text-lg font-serif text-[#1A1A1A] font-bold leading-snug">
                {currentQuestion.question}
              </h3>
              {currentQuestion.subtitle && (
                <p className="text-[10px] sm:text-[11px] text-[#666666] mt-0.5 leading-tight">
                  {currentQuestion.subtitle}
                </p>
              )}
            </div>

            {/* Options (Compact Touch-Friendly Buttons) */}
            <div className="space-y-1.5 sm:space-y-2 pt-0.5">
              {currentQuestion.options.map((option, idx) => {
                const isSelected = currentSelectedValue === option.label;
                return (
                  <button
                    key={idx}
                    onClick={() => handleSelectOption(option.label)}
                    className={`w-full text-left p-2.5 sm:p-3 rounded-xl sm:rounded-2xl border transition-all flex items-center gap-2.5 cursor-pointer group active:scale-[0.98] ${
                      isSelected
                        ? 'bg-[#F9F7F2] border-[#C5A059] text-[#1A1A1A] shadow-xs'
                        : 'bg-white border-[#EAE5DD] text-[#333333] hover:border-[#C5A059]/60 hover:bg-[#FDFBF7]'
                    }`}
                  >
                    {option.icon && (
                      <span className="text-base sm:text-lg shrink-0">
                        {option.icon}
                      </span>
                    )}
                    <div className="flex-1 pr-1">
                      <span className={`block text-xs sm:text-[13px] font-semibold leading-tight ${isSelected ? 'text-[#1A1A1A]' : 'text-[#222222]'}`}>
                        {option.label}
                      </span>
                      {option.description && (
                        <span className="block text-[10px] text-[#777777] leading-tight mt-0.5">
                          {option.description}
                        </span>
                      )}
                    </div>
                    <div className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 transition ${
                      isSelected ? 'border-[#C5A059] bg-[#C5A059] text-white' : 'border-gray-300 bg-gray-50'
                    }`}>
                      {isSelected && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Bottom Actions Navigation */}
            <div className="pt-2 flex items-center justify-between border-t border-gray-100">
              {currentStep > 0 ? (
                <button
                  onClick={() => setCurrentStep(prev => prev - 1)}
                  className="flex items-center gap-1 text-[11px] text-[#666666] hover:text-[#1A1A1A] transition py-1 cursor-pointer font-medium"
                >
                  <ArrowLeft className="w-3 h-3" />
                  <span>Voltar</span>
                </button>
              ) : (
                <div />
              )}

              <button
                onClick={onCloseToSite}
                className="text-[10px] text-[#888888] hover:text-[#1A1A1A] transition underline decoration-gray-300 underline-offset-2 cursor-pointer"
              >
                Pular avaliação
              </button>
            </div>

          </div>
        )}

      </div>
    </div>
  );
};
