import React, { useMemo } from 'react';

interface FloatingPetalsProps {
  density?: 'light' | 'medium';
}

export const FloatingPetals: React.FC<FloatingPetalsProps> = ({ density = 'light' }) => {
  const count = density === 'medium' ? 14 : 9;

  const petals = useMemo(
    () =>
      Array.from({ length: count }).map((_, i) => ({
        id: i,
        left: `${(i * 100) / count + ((i % 3) * 2.5)}%`,
        delay: `${(i * 1.3) % 9}s`,
        duration: `${10 + (i % 5) * 2.2}s`,
        size: 10 + (i % 4) * 3,
        isRose: i % 3 !== 2,
      })),
    [count]
  );

  const sparkles = useMemo(
    () =>
      Array.from({ length: 10 }).map((_, i) => ({
        id: i,
        left: `${8 + i * 9}%`,
        top: `${14 + ((i * 19) % 72)}%`,
        delay: `${(i * 0.7) % 4}s`,
        duration: `${3.5 + (i % 3)}s`,
      })),
    []
  );

  return (
    <div className="pointer-events-none fixed inset-0 z-10 overflow-hidden" aria-hidden="true">
      {petals.map((p) => (
        <div
          key={p.id}
          className="petal-anim absolute -top-8"
          style={{
            left: p.left,
            animationDelay: p.delay,
            animationDuration: p.duration,
          }}
        >
          {p.isRose ? (
            <svg width={p.size} height={p.size} viewBox="0 0 24 24" fill="none">
              <path
                d="M12 2C16 6 20 11 18 17C16 21 10 22 7 18C4 14 6 7 12 2Z"
                fill={p.id % 2 === 0 ? '#D84E68' : '#F298A9'}
                fillOpacity="0.65"
              />
            </svg>
          ) : (
            <svg width={p.size - 2} height={p.size - 2} viewBox="0 0 20 20" fill="none">
              <circle cx="10" cy="10" r="4.5" fill="#FFF9EF" fillOpacity="0.6" />
              <circle cx="10" cy="10" r="1.8" fill="#C6A15B" fillOpacity="0.85" />
            </svg>
          )}
        </div>
      ))}

      {sparkles.map((s) => (
        <div
          key={`sp-${s.id}`}
          className="sparkle-anim absolute h-1.5 w-1.5 rounded-full bg-gold-bright shadow-[0_0_8px_#E5C67E]"
          style={{
            left: s.left,
            top: s.top,
            animationDelay: s.delay,
            animationDuration: s.duration,
          }}
        />
      ))}
    </div>
  );
};
