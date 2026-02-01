import { useState } from 'react';
import ValentineQuestion from './components/ValentineQuestion';
import YesResponse from './components/YesResponse';
import FloatingHearts from './components/FloatingHearts';

function App() {
  const [answer, setAnswer] = useState<'yes' | 'no' | null>(null);

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-rose-50 to-red-50 overflow-hidden relative">
      {/* Background layers */}
      <div className="absolute inset-0 bg-gradient-to-tr from-pink-200/40 via-transparent to-rose-200/40" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/20 to-white/40" />
      
      {/* Animated grid pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(to right, #f472b6 1px, transparent 1px),
                           linear-gradient(to bottom, #f472b6 1px, transparent 1px)`,
          backgroundSize: '50px 50px',
        }} />
      </div>

      <FloatingHearts />

      <div className="min-h-screen flex items-center justify-center p-4 md:p-8 relative z-10">
        <div className="w-full max-w-7xl">
          {!answer ? (
            <ValentineQuestion onAnswer={setAnswer} />
          ) : answer === 'yes' ? (
            <YesResponse />
          ) : null}
        </div>
      </div>

      {/* Decorative corner elements */}
      <div className="fixed top-0 left-0 w-64 h-64 bg-gradient-to-br from-rose-400/10 to-pink-400/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="fixed bottom-0 right-0 w-96 h-96 bg-gradient-to-tr from-rose-400/10 to-pink-400/10 rounded-full blur-3xl translate-x-1/3 translate-y-1/3" />
    </div>
  );
}

export default App;