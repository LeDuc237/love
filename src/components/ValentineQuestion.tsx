import { useState, useRef, useEffect } from 'react';
import { Heart, Sparkles, MessageCircle } from 'lucide-react';

interface ValentineQuestionProps {
  onAnswer: (answer: 'yes' | 'no') => void;
}

const messages = [
  "Pourquoi non? 🥺",
  "Tu es sûre que tu veux pas? 💔",
  "Allez s'il te plaît! 🙏",
  "Juste un petit oui? ❤️",
  "Je serai triste... 😢",
  "Réfléchis encore! 💭",
  "Le oui est tellement plus beau! ✨",
  "Dernier chance! 💝",
  "Dis oui, je t'en supplie! 😭",
  "C'est une question facile! 😄",
  "Ton cœur le dit, alors dis oui! 💗",
  "Le non ne te va pas! 😉",
  "Regarde ce beau bouton OUI! 🌟",
  "C'est écrit dans les étoiles! ⭐",
  "Le destin veut que tu dises oui! ✨"
];

const ValentineQuestion = ({ onAnswer }: ValentineQuestionProps) => {
  const [noAttempts, setNoAttempts] = useState(0);
  const [noPosition, setNoPosition] = useState({ x: 0, y: 0 });
  const [yesSize, setYesSize] = useState(1);
  const noButtonRef = useRef<HTMLButtonElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const getRandomScreenPosition = () => {
    if (!containerRef.current || !noButtonRef.current) return { x: 0, y: 0 };
    
    const container = containerRef.current;
    const button = noButtonRef.current;
    const containerRect = container.getBoundingClientRect();
    const buttonRect = button.getBoundingClientRect();
    
    const maxX = containerRect.width - buttonRect.width;
    const maxY = containerRect.height - buttonRect.height;
    
    // Ensure button stays within visible area with some padding
    const minX = 20;
    const minY = 20;
    
    const x = Math.random() * (maxX - minX * 2) + minX;
    const y = Math.random() * (maxY - minY * 2) + minY;
    
    return { x, y };
  };

  const handleNoHover = () => {
    const newAttempts = noAttempts + 1;
    setNoAttempts(newAttempts);
    
    // Get new random position within screen bounds
    const { x, y } = getRandomScreenPosition();
    
    setNoPosition({ x, y });
    setYesSize(prev => Math.min(prev + 0.2, 4));
    
    // Add extra animation for fun
    if (newAttempts > 5) {
      document.body.style.animation = 'shake 0.5s';
      setTimeout(() => {
        document.body.style.animation = '';
      }, 500);
    }
  };

  const handleYesClick = () => {
    onAnswer('yes');
  };

  const currentMessage = messages[Math.min(noAttempts, messages.length - 1)];

  return (
    <div className="text-center max-w-5xl mx-auto">
      <div className="animate-bounce-slow mb-8">
        <Heart className="w-28 h-28 mx-auto text-rose-500 fill-rose-500 animate-pulse" />
      </div>

      <h1 className="text-6xl md:text-8xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-rose-600 via-pink-600 to-rose-600 mb-8 animate-fade-in font-serif drop-shadow-2xl">
        Veux-tu être ma Valentine? 💕
      </h1>

      <div className="mb-10 flex items-center justify-center gap-3">
        <Sparkles className="w-8 h-8 text-rose-400 animate-spin-slow" />
        <p className="text-2xl md:text-3xl text-rose-500 animate-fade-in-delay font-semibold">
          {noAttempts === 0
            ? "Fais le bon choix... ❤️"
            : currentMessage}
        </p>
        <Sparkles className="w-8 h-8 text-rose-400 animate-spin-slow" />
      </div>

      <div 
        ref={containerRef}
        className="relative min-h-[300px] flex items-center justify-center bg-gradient-to-b from-rose-50/30 to-pink-50/30 rounded-3xl p-8 border-2 border-rose-200/50 shadow-xl backdrop-blur-sm"
      >
        {/* Floating decorative elements */}
        <div className="absolute top-4 left-4 animate-float">
          <Heart className="w-10 h-10 text-rose-300/60 fill-rose-300/60" />
        </div>
        <div className="absolute bottom-4 right-4 animate-float" style={{ animationDelay: '1s' }}>
          <Heart className="w-12 h-12 text-pink-300/60 fill-pink-300/60" />
        </div>

        <div className="flex flex-col md:flex-row gap-16 items-center justify-center relative z-10">
          {/* Yes Button with growing effect */}
          <div className="relative group">
            <div className="absolute -inset-4 bg-gradient-to-r from-rose-500 to-pink-500 rounded-full blur-2xl opacity-70 group-hover:opacity-100 transition-all duration-500 animate-pulse-soft" style={{ transform: `scale(${yesSize * 1.2})` }} />
            <div className="absolute inset-0 bg-gradient-to-r from-rose-400 to-pink-400 rounded-full blur-xl opacity-50 animate-glow" style={{ transform: `scale(${yesSize * 1.1})` }} />
            <button
              onClick={handleYesClick}
              className="relative bg-gradient-to-r from-rose-500 to-pink-500 text-white px-16 py-8 rounded-full font-bold text-3xl transition-all duration-300 hover:scale-105 shadow-2xl animate-glow-pulse whitespace-nowrap border-4 border-rose-300 hover:border-rose-200 group-hover:shadow-3xl"
              style={{
                transform: `scale(${yesSize})`,
                transition: 'transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1), all 0.3s ease'
              }}
            >
              <div className="flex items-center gap-3">
                <Heart className="w-8 h-8 fill-white" />
                OUI! 💖
                <Heart className="w-8 h-8 fill-white" />
              </div>
            </button>
            <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 text-rose-400 text-lg font-semibold whitespace-nowrap animate-pulse">
              Clique ici! ✨
            </div>
          </div>

          {/* No Button that moves around */}
          <div className="relative">
            <button
              ref={noButtonRef}
              onMouseEnter={handleNoHover}
              onClick={handleNoHover}
              onTouchStart={handleNoHover}
              className="bg-gradient-to-r from-gray-400/90 to-gray-500/90 text-white px-12 py-6 rounded-full font-bold text-xl shadow-2xl whitespace-nowrap transition-all duration-500 border-4 border-gray-300/80 hover:border-gray-200 hover:shadow-3xl relative group"
              style={{
                transform: `translate(${noPosition.x}px, ${noPosition.y}px)`,
                transition: 'transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1), all 0.3s ease',
                pointerEvents: 'auto'
              }}
            >
              <div className="flex items-center gap-2">
                <MessageCircle className="w-6 h-6" />
                Non... 😔
              </div>
              {/* Tooltip */}
              <div className="absolute -top-12 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white px-3 py-2 rounded-lg text-sm font-normal opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
                Je bouge, mais je reste! 😉
              </div>
            </button>
          </div>
        </div>
      </div>

      {noAttempts > 0 && (
        <div className="mt-12 animate-bounce">
          <div className="bg-gradient-to-r from-rose-100 to-pink-100 p-6 rounded-2xl border-2 border-rose-200 shadow-lg">
            <p className="text-rose-500 text-xl font-bold">
              Tentatives d'éviter le bonheur: <span className="text-3xl text-rose-600">{noAttempts}</span> 😄
            </p>
            <p className="text-gray-600 mt-2">
              Plus tu essaies de fuir, plus le "OUI" devient beau! 🌟
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default ValentineQuestion;