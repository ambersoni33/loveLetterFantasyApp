import { Heart } from 'lucide-react';

interface FloatingHeartProps {
  left: number;
  delay: number;
  size: number;
  duration: number;
}

const FloatingHeart = ({ left, delay, size, duration }: FloatingHeartProps) => {
  return (
    <div
      className="fixed bottom-0 pointer-events-none floating-heart"
      style={{
        left: `${left}%`,
        animationDelay: `${delay}s`,
        animationDuration: `${duration}s`,
      }}
    >
      <Heart
        className="text-love-pink fill-love-pink-light opacity-60"
        size={size}
      />
    </div>
  );
};

export default FloatingHeart;
