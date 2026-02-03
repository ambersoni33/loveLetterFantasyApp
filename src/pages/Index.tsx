import { useState, useEffect } from 'react';
import FloatingHeart from '@/components/FloatingHeart';
import LoveMessage from '@/components/LoveMessage';
import LoveQuestion from '@/components/LoveQuestion';
import AcceptedMessage from '@/components/AcceptedMessage';

interface Heart {
  id: number;
  left: number;
  delay: number;
  size: number;
  duration: number;
}

const Index = () => {
  const [hearts, setHearts] = useState<Heart[]>([]);
  const [hasAccepted, setHasAccepted] = useState(false);

  useEffect(() => {
    // Generate initial hearts
    const initialHearts: Heart[] = Array.from({ length: 8 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 5,
      size: 15 + Math.random() * 30,
      duration: 8 + Math.random() * 4,
    }));
    setHearts(initialHearts);

    // Add new hearts periodically
    const heartInterval = setInterval(() => {
      setHearts((prev) => {
        const newHeart: Heart = {
          id: Date.now(),
          left: Math.random() * 100,
          delay: 0,
          size: 15 + Math.random() * 30,
          duration: 8 + Math.random() * 4,
        };
        return [...prev.slice(-15), newHeart];
      });
    }, 1500);

    return () => clearInterval(heartInterval);
  }, []);

  if (hasAccepted) {
    return <AcceptedMessage />;
  }

  return (
    <div className="min-h-screen love-gradient-bg relative overflow-hidden">
      {/* Mesh gradient background blobs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-love-pink-light rounded-full blur-[150px] opacity-60" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-love-lavender rounded-full blur-[150px] opacity-50" />
        <div className="absolute top-[40%] right-[20%] w-[30%] h-[30%] bg-love-peach rounded-full blur-[100px] opacity-40" />
      </div>

      {/* Floating hearts */}
      {hearts.map((heart) => (
        <FloatingHeart
          key={heart.id}
          left={heart.left}
          delay={heart.delay}
          size={heart.size}
          duration={heart.duration}
        />
      ))}

      {/* Main content */}
      <div className="relative z-10 min-h-screen flex items-center justify-center p-6">
        <div className="max-w-3xl w-full">
          <LoveMessage />
          <LoveQuestion onAccept={() => setHasAccepted(true)} />
        </div>
      </div>
    </div>
  );
};

export default Index;
