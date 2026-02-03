import { Heart, Stars, Sparkles } from 'lucide-react';

const AcceptedMessage = () => {
  return (
    <div className="min-h-screen love-gradient-bg flex items-center justify-center p-6 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <Heart
            key={i}
            className="absolute text-love-pink fill-love-pink-light opacity-20 floating-heart"
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${8 + Math.random() * 4}s`,
            }}
            size={15 + Math.random() * 25}
          />
        ))}
      </div>

      <div className="love-card max-w-2xl w-full text-center relative z-10 animate-fade-in-up">
        {/* Floating heart on top */}
        <div className="absolute -top-12 left-1/2 -translate-x-1/2">
          <div className="bg-card p-5 rounded-full shadow-lg border-2 border-love-pink-light">
            <Heart className="text-love-pink fill-love-pink pulse-glow" size={48} />
          </div>
        </div>

        <div className="pt-8">
          <Stars className="text-love-gold mx-auto mb-6 animate-sparkle" size={40} />
          
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-6">
            I Knew You'd Say Yes!
            <span className="inline-block ml-2 animate-heartbeat">💖</span>
          </h1>

          <p className="text-xl text-muted-foreground leading-relaxed mb-8">
            You just made my entire year. I can't wait to celebrate every second of your birthday with you.
            You're the most beautiful soul I've ever known, and I'm the luckiest person to have you.
          </p>

          {/* Decorative hearts row */}
          <div className="flex justify-center gap-3 mb-6">
            {[...Array(5)].map((_, i) => (
              <Heart
                key={i}
                className="text-love-pink fill-love-pink"
                size={24}
                style={{ animationDelay: `${i * 0.1}s` }}
              />
            ))}
          </div>

          {/* Sparkle decorations */}
          <div className="flex justify-center gap-4">
            <Sparkles className="text-love-gold animate-sparkle" size={20} />
            <span className="text-love-pink font-serif italic text-lg">Forever yours</span>
            <Sparkles className="text-love-gold animate-sparkle animation-delay-200" size={20} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AcceptedMessage;
