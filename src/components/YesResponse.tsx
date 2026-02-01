import { useEffect, useState } from 'react';
import { Heart, Sparkles, Star, MessageCircle, Send, Quote } from 'lucide-react';

const poems = [
  "Ton sourire est mon soleil,\nTon regard, mon univers,\nTon oui, mon plus bel appel,\nPour un amour toujours ouvert.",
  "Dans tes yeux, je vois l'éternité,\nDans ton cœur, mon destin s'écrit,\nTon 'oui' est une clarté,\nQui pour toujours me ravit.",
  "Comme une rose au matin,\nTon amour vient m'illuminer,\nCe simple mot, si pur et fin,\nFait mon âme vibrer.",
  "Sous la lune, près des étoiles,\nMon cœur pour toi bat si fort,\nTes sourires, tes victoires,\nSont mon plus beau trésor.",
  "L'amour est un poème,\nQue la vie nous récite,\nEt ton 'oui' est lui-même,\nLa plus belle musique.",
];

const YesResponse = () => {
  const [showConfetti, setShowConfetti] = useState(true);
  const [currentPoem, setCurrentPoem] = useState(0);
  const [showSendMessage, setShowSendMessage] = useState(true);
  const [isSending, setIsSending] = useState(false);
  const [messageSent, setMessageSent] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowConfetti(false), 8000);
    
    // Cycle through poems
    const poemInterval = setInterval(() => {
      setCurrentPoem((prev) => (prev + 1) % poems.length);
    }, 5000);
    
    return () => {
      clearTimeout(timer);
      clearInterval(poemInterval);
    };
  }, []);

  const handleSendMessage = () => {
    setIsSending(true);
    
    // Simulate sending process
    setTimeout(() => {
      const message = "💖 Oui! Je suis tellement heureux(se) d'être ta Valentine! 💖\n\nJe te promets de rendre chaque moment spécial et rempli d'amour. \nC'est le début de quelque chose de merveilleux!";
      const phoneNumber = "696400169";
      const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
      
      window.open(whatsappUrl, '_blank');
      
      setIsSending(false);
      setMessageSent(true);
      
      // Reset message sent status after 5 seconds
      setTimeout(() => setMessageSent(true), 5000);
    }, 1500);
  };

  return (
    <div className="text-center max-w-6xl mx-auto relative">
      {/* Confetti Animation */}
      {showConfetti && (
        <div className="fixed inset-0 pointer-events-none z-20">
          {Array.from({ length: 80 }).map((_, i) => (
            <div
              key={i}
              className="absolute animate-confetti"
              style={{
                left: `${Math.random() * 100}%`,
                top: '-30px',
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${3 + Math.random() * 3}s`,
                transform: `rotate(${Math.random() * 360}deg)`,
              }}
            >
              {i % 4 === 0 ? (
                <Heart className="w-10 h-10 text-rose-500 fill-rose-500" />
              ) : i % 4 === 1 ? (
                <Sparkles className="w-8 h-8 text-pink-400 fill-pink-400" />
              ) : i % 4 === 2 ? (
                <Star className="w-8 h-8 text-red-400 fill-red-400" />
              ) : (
                <Quote className="w-6 h-6 text-rose-300 fill-rose-300" />
              )}
            </div>
          ))}
        </div>
      )}

      {/* Animated Background Hearts */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={i}
            className="absolute animate-float-slow opacity-10"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${15 + Math.random() * 20}s`,
            }}
          >
            <Heart className="w-32 h-32 text-rose-300 fill-rose-300" />
          </div>
        ))}
      </div>

      <div className="animate-scale-in relative z-10">
        {/* Main Celebration */}
        <div className="flex justify-center gap-6 mb-12 relative">
          <div className="absolute inset-0 bg-gradient-to-r from-rose-300/30 to-pink-300/30 rounded-full blur-3xl" />
          <Heart className="w-24 h-24 text-rose-500 fill-rose-500 animate-heartbeat relative drop-shadow-2xl" />
          <Heart className="w-40 h-40 text-pink-500 fill-pink-500 animate-heartbeat relative drop-shadow-2xl" style={{ animationDelay: '0.1s' }} />
          <Heart className="w-24 h-24 text-rose-500 fill-rose-500 animate-heartbeat relative drop-shadow-2xl" style={{ animationDelay: '0.2s' }} />
        </div>

        <h1 className="text-7xl md:text-9xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-rose-600 via-pink-600 to-rose-600 mb-10 animate-bounce-slow font-serif drop-shadow-2xl">
          Yaaay! 🎉💖
        </h1>

        {/* Main Content Container */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {/* Left Column - Celebration Message */}
          <div className="lg:col-span-2 bg-gradient-to-br from-white/95 to-pink-50/95 backdrop-blur-xl rounded-3xl p-10 shadow-3xl animate-fade-in-up border-2 border-rose-200/60">
            <div className="flex justify-center mb-6">
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-r from-rose-500 to-pink-500 rounded-full blur-2xl opacity-30 animate-pulse" />
                <Sparkles className="w-16 h-16 text-rose-500 fill-rose-500 animate-spin-slow relative" />
              </div>
            </div>
            
            <p className="text-4xl md:text-5xl text-transparent bg-clip-text bg-gradient-to-r from-rose-600 to-pink-600 font-bold mb-8">
              Tu as fait le bon choix! 💕
            </p>
            
            <div className="space-y-6">
              <p className="text-2xl text-rose-500 font-semibold animate-fade-in-delay">
                Je savais que tu dirais oui! ✨
              </p>
              
              <div className="bg-gradient-to-r from-rose-50 to-pink-50 p-6 rounded-2xl border-2 border-rose-200 animate-fade-in-delay-2">
                <p className="text-xl text-gray-700 mb-3">
                  Tu viens de rendre quelqu'un très heureux! 😊
                </p>
                <p className="text-lg text-gray-600">
                  Ce moment restera gravé dans nos mémoires pour toujours! 🌟
                </p>
              </div>

              {/* WhatsApp Message Section */}
              {showSendMessage && (
                <div className={`mt-8 p-8 rounded-2xl transition-all duration-500 ${
                  messageSent 
                    ? 'bg-gradient-to-r from-emerald-50 to-green-50 border-2 border-emerald-300' 
                    : 'bg-gradient-to-r from-rose-50 to-pink-50 border-2 border-rose-300'
                }`}>
                  <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                    <div className="text-left">
                      <div className="flex items-center gap-3 mb-3">
                        <MessageCircle className="w-8 h-8 text-green-500" />
                        <h3 className="text-2xl font-bold text-gray-800">
                          {messageSent ? 'Message Envoyé! 📱' : 'Partage la joie! 💌'}
                        </h3>
                      </div>
                      <p className="text-gray-600">
                        {messageSent 
                          ? 'Le message a été envoyé avec succès! 💚'
                          : 'Envoie un message mignon sur WhatsApp pour célébrer!'
                        }
                      </p>
                    </div>
                    
                    <button
                      onClick={handleSendMessage}
                      disabled={isSending || messageSent}
                      className={`relative px-8 py-4 rounded-full font-bold text-xl transition-all duration-300 ${
                        messageSent
                          ? 'bg-gradient-to-r from-emerald-500 to-green-500 text-white cursor-default'
                          : isSending
                          ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white'
                          : 'bg-gradient-to-r from-green-500 to-emerald-500 text-white hover:scale-105 hover:shadow-2xl'
                      } shadow-lg border-2 ${messageSent ? 'border-emerald-400' : 'border-green-400'}`}
                    >
                      <div className="flex items-center gap-3">
                        {isSending ? (
                          <>
                            <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin" />
                            Envoi...
                          </>
                        ) : messageSent ? (
                          <>
                            <Send className="w-6 h-6" />
                            Envoyé! ✓
                          </>
                        ) : (
                          <>
                            <Send className="w-6 h-6" />
                            Envoyer sur WhatsApp
                          </>
                        )}
                      </div>
                    </button>
                  </div>
                  
                  {!messageSent && (
                    <div className="mt-6 p-4 bg-white/50 rounded-xl border border-rose-200">
                      <p className="text-sm text-gray-600 mb-2">Message pré-rempli:</p>
                      <p className="text-gray-700 italic">
                        "💖 Oui! Je suis tellement heureux(se) d'être ta Valentine! 💖"
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Right Column - Animated Poems */}
          <div className="bg-gradient-to-br from-white/95 to-rose-50/95 backdrop-blur-xl rounded-3xl p-8 shadow-3xl border-2 border-rose-200/60 overflow-hidden">
            <div className="flex items-center gap-3 mb-8 justify-center">
              <Quote className="w-8 h-8 text-rose-500 fill-rose-500" />
              <h2 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-rose-600 to-pink-600">
                Poèmes d'Amour
              </h2>
              <Quote className="w-8 h-8 text-rose-500 fill-rose-500" />
            </div>
            
            <div className="relative h-64 overflow-hidden">
              {poems.map((poem, index) => (
                <div
                  key={index}
                  className={`absolute inset-0 p-4 transition-all duration-1000 ease-in-out transform ${
                    index === currentPoem
                      ? 'opacity-100 translate-x-0'
                      : 'opacity-0 translate-x-full'
                  }`}
                >
                  <div className="bg-gradient-to-br from-rose-100/80 to-pink-100/80 p-6 rounded-2xl border-2 border-rose-200 h-full flex flex-col justify-center">
                    <p className="text-lg text-rose-700 whitespace-pre-line leading-relaxed font-serif italic">
                      {poem}
                    </p>
                    <div className="mt-6 flex justify-center">
                      <Heart className="w-6 h-6 text-rose-400 fill-rose-400" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="flex justify-center gap-2 mt-6">
              {poems.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentPoem(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentPoem
                      ? 'bg-rose-500 scale-125'
                      : 'bg-rose-300 hover:bg-rose-400'
                  }`}
                  aria-label={`Voir le poème ${index + 1}`}
                />
              ))}
            </div>
            
            <p className="mt-6 text-sm text-rose-400 italic">
              Les poèmes changent automatiquement...
            </p>
          </div>
        </div>

        {/* Bottom Celebration */}
        <div className="flex flex-col items-center gap-8">
          <div className="flex justify-center gap-8 animate-pulse-soft drop-shadow-2xl">
            <Sparkles className="w-16 h-16 text-pink-400 fill-pink-400 animate-spin-slow" />
            <Heart className="w-20 h-20 text-rose-500 fill-rose-500 animate-heartbeat" />
            <Star className="w-16 h-16 text-pink-400 fill-pink-400 animate-spin-slow" style={{ animationDelay: '0.5s' }} />
            <Heart className="w-20 h-20 text-rose-500 fill-rose-500 animate-heartbeat" style={{ animationDelay: '0.3s' }} />
            <Sparkles className="w-16 h-16 text-pink-400 fill-pink-400 animate-spin-slow" style={{ animationDelay: '1s' }} />
          </div>

          <div className="space-y-6">
            <p className="text-2xl text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-pink-600 font-semibold italic animate-fade-in-delay-2">
              "L'amour est la poésie des sens." - Balzac 💝
            </p>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Merci d'avoir accepté! Tu me rends vraiment heureux! 💖 
              Chaque moment avec toi est un cadeau précieux que je chérirai toujours.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default YesResponse;