import { useState } from 'react';
import { Heart, Stars } from 'lucide-react';

interface LoveQuestionProps {
  onAccept: () => void;
}

const escapePoints = [
  { top: '10%', left: '10%' },
  { top: '80%', left: '20%' },
  { top: '20%', left: '70%' },
  { top: '70%', left: '80%' },
  { top: '40%', left: '10%' },
  { top: '10%', left: '80%' },
  { top: '85%', left: '50%' },
  { top: '15%', left: '40%' },
  { top: '50%', left: '85%' },
  { top: '30%', left: '30%' },
];

const LoveQuestion = ({ onAccept }: LoveQuestionProps) => {
  const [noButtonPos, setNoButtonPos] = useState<{
    type: 'static' | 'absolute';
    top?: string;
    left?: string;
  }>({ type: 'static' });

  const handleNoInteraction = () => {
    const nextIndex = Math.floor(Math.random() * escapePoints.length);
    setNoButtonPos({
      type: 'absolute',
      ...escapePoints[nextIndex],
    });
  };

  return (
    <div className="love-card text-center animate-fade-in-up animation-delay-400 relative">
      {/* Decorative corner hearts */}
      <Heart className="absolute top-4 left-4 text-love-pink-light fill-love-pink-light opacity-50" size={20} />
      <Heart className="absolute top-4 right-4 text-love-pink-light fill-love-pink-light opacity-50" size={20} />
      <Heart className="absolute bottom-4 left-4 text-love-pink-light fill-love-pink-light opacity-50" size={20} />
      <Heart className="absolute bottom-4 right-4 text-love-pink-light fill-love-pink-light opacity-50" size={20} />

      {/* Question */}
      <div className="mb-8">
        <Stars className="text-love-gold mx-auto mb-4 animate-sparkle" size={32} />
        <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-3">
          Will you spend your birthday with me?
        </h2>
        <p className="text-muted-foreground text-lg">
          I promise to make every moment magical ✨
        </p>
      </div>

      {/* Buttons */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 min-h-[80px]">
        <button onClick={onAccept} className="love-button-yes group">
          <span className="relative z-10 flex items-center gap-2">
            Yes, I'd love to!
            <Heart className="fill-current group-hover:animate-heartbeat" size={20} />
          </span>
        </button>

        <button
          onMouseEnter={handleNoInteraction}
          onClick={handleNoInteraction}
          style={
            noButtonPos.type === 'absolute'
              ? {
                  position: 'fixed',
                  top: noButtonPos.top,
                  left: noButtonPos.left,
                  zIndex: 999,
                }
              : {}
          }
          className="love-button-no"
        >
          No thanks
        </button>
      </div>
    </div>
  );
};

export default LoveQuestion;
