import { useMemo } from 'react';

interface Particle {
  id: number;
  size: number;
  x: number;
  y: number;
  duration: number;
  delay: number;
}

export function ParticleBackground() {
  const particles = useMemo(() => {
    const items: Particle[] = [];
    for (let i = 0; i < 60; i++) {
      items.push({
        id: i,
        size: Math.random() * 6 + 2, // 2-8px
        x: Math.random() * 100,
        y: Math.random() * 100,
        duration: Math.random() * 15 + 10, // 10-25s
        delay: Math.random() * -20, // Start at different points
      });
    }
    return items;
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="absolute rounded-full bg-white"
          style={{
            width: particle.size,
            height: particle.size,
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            opacity: 0.15 + Math.random() * 0.2,
            boxShadow: `0 0 ${particle.size * 3}px rgba(168, 85, 247, 0.6), 0 0 ${particle.size * 6}px rgba(236, 72, 153, 0.4)`,
            animation: `particle-float ${particle.duration}s ease-in-out ${particle.delay}s infinite`,
          }}
        />
      ))}

      <style>{`
        @keyframes particle-float {
          0%, 100% {
            transform: translateY(0) translateX(0) scale(1);
            opacity: 0.2;
          }
          25% {
            transform: translateY(-30px) translateX(15px) scale(1.1);
            opacity: 0.35;
          }
          50% {
            transform: translateY(-15px) translateX(-20px) scale(0.9);
            opacity: 0.25;
          }
          75% {
            transform: translateY(-45px) translateX(10px) scale(1.05);
            opacity: 0.3;
          }
        }
      `}</style>
    </div>
  );
}
