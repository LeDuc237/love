import { Heart } from 'lucide-react';

const FloatingHearts = () => {
  const hearts = Array.from({ length: 45 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    delay: `${Math.random() * 8}s`,
    duration: `${8 + Math.random() * 12}s`,
    size: `${15 + Math.random() * 40}px`,
    opacity: 0.15 + Math.random() * 0.4,
  }));

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {hearts.map((heart) => (
        <div
          key={heart.id}
          className="absolute animate-float-up"
          style={{
            left: heart.left,
            animationDelay: heart.delay,
            animationDuration: heart.duration,
            bottom: '-50px',
            opacity: heart.opacity,
          }}
        >
          <Heart
            fill="rgb(244, 63, 94)"
            color="rgb(244, 63, 94)"
            style={{ width: heart.size, height: heart.size }}
          />
        </div>
      ))}
    </div>
  );
};

export default FloatingHearts;