import { Heart, Sparkles } from 'lucide-react';

const LoveMessage = () => {
  return (
    <div className="text-center mb-8 animate-fade-in-up">
      {/* Decorative header */}
      <div className="flex items-center justify-center gap-3 mb-6">
        <Sparkles className="text-love-gold animate-sparkle" size={24} />
        <span className="text-love-pink font-medium tracking-[0.3em] uppercase text-sm">
          A Message From My Heart
        </span>
        <Sparkles className="text-love-gold animate-sparkle animation-delay-200" size={24} />
      </div>

      {/* Main title */}
      <h1 className="font-serif text-5xl md:text-7xl font-bold mb-6 leading-tight">
        <span className="text-foreground">My Dearest</span>
        <br />
        <span className="love-text-gradient">Vakeel</span>
        <Heart className="inline-block ml-3 text-love-pink fill-love-pink animate-heartbeat" size={40} />
      </h1>

      {/* Love letter message */}
      <div className="max-w-2xl mx-auto space-y-4 text-lg md:text-xl text-muted-foreground leading-relaxed font-light">
        <p className="animate-fade-in-up animation-delay-200">
          Every moment with you feels like a beautiful dream I never want to wake up from.
        </p>
        <p className="animate-fade-in-up animation-delay-400">
          Your smile lights up my entire world, and your laughter is the sweetest melody my heart has ever known.
        </p>
        <p className="animate-fade-in-up animation-delay-600 text-love-pink font-medium italic font-serif text-2xl">
          "You are the answer to every prayer my heart has ever whispered."
        </p>
      </div>
    </div>
  );
};

export default LoveMessage;
