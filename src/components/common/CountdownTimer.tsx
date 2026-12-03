import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

interface CountdownTimerProps {
  targetIsoIST: string;
  celebrationMessage: string;
  variant?: 'maroon' | 'ivory';
  label?: string;
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isReached: boolean;
}

function calculateTimeLeft(targetIso: string): TimeLeft {
  const targetMs = new Date(targetIso).getTime();
  // Always compute difference against exact UTC instant corresponding to Asia/Kolkata (+05:30)
  const diff = targetMs - Date.now();
  if (diff <= 0 || Number.isNaN(diff)) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isReached: true };
  }
  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return { days, hours, minutes, seconds, isReached: false };
}

export const CountdownTimer: React.FC<CountdownTimerProps> = ({
  targetIsoIST,
  celebrationMessage,
  variant = 'maroon',
  label,
}) => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() => calculateTimeLeft(targetIsoIST));
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    setTimeLeft(calculateTimeLeft(targetIsoIST));
    const id = window.setInterval(() => {
      setTimeLeft(calculateTimeLeft(targetIsoIST));
    }, 1000);
    return () => window.clearInterval(id);
  }, [targetIsoIST]);

  if (timeLeft.isReached) {
    return (
      <div
        className={`mx-auto max-w-xl rounded-2xl border px-5 py-4 text-center ${
          variant === 'maroon'
            ? 'border-gold/50 bg-maroon-deep/75 text-gold-pale'
            : 'border-maroon/30 bg-ivory-cream text-maroon'
        }`}
      >
        <p className="font-display text-base font-semibold tracking-wider sm:text-lg">
          {celebrationMessage}
        </p>
      </div>
    );
  }

  const units = [
    { label: 'Days', value: timeLeft.days },
    { label: 'Hours', value: timeLeft.hours },
    { label: 'Minutes', value: timeLeft.minutes },
    { label: 'Seconds', value: timeLeft.seconds },
  ];

  const boxClass =
    variant === 'maroon'
      ? 'border-gold/45 bg-maroon-deep/75 text-ivory shadow-[0_8px_24px_rgba(20,2,6,0.45)]'
      : 'border-gold/60 bg-maroon/95 text-ivory shadow-md';

  const labelClass = variant === 'maroon' ? 'text-gold-pale/85' : 'text-gold-pale/90';

  return (
    <div className="w-full">
      {label && (
        <p
          className={`mb-3 text-center text-xs font-medium uppercase tracking-[0.22em] ${
            variant === 'maroon' ? 'text-gold-bright' : 'text-maroon'
          }`}
        >
          {label}
        </p>
      )}
      <div
        className="mx-auto grid max-w-md grid-cols-4 gap-2 sm:max-w-lg sm:gap-3.5"
        aria-live="off"
        role="timer"
      >
        {units.map((unit) => {
          const formatted = String(unit.value).padStart(2, '0');
          return (
            <div
              key={unit.label}
              className={`relative flex flex-col items-center justify-center rounded-xl border px-1.5 py-3 backdrop-blur-sm sm:rounded-2xl sm:px-3 sm:py-4 ${boxClass}`}
            >
              <div className="relative h-8 overflow-hidden sm:h-10">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span
                    key={formatted}
                    initial={shouldReduceMotion ? false : { y: -12, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={shouldReduceMotion ? undefined : { y: 12, opacity: 0 }}
                    transition={{ duration: 0.28, ease: 'easeOut' }}
                    className="font-display block text-xl font-bold leading-8 text-gold-bright sm:text-3xl sm:leading-10"
                  >
                    {formatted}
                  </motion.span>
                </AnimatePresence>
              </div>
              <span
                className={`mt-1 text-[10px] font-medium uppercase tracking-[0.15em] sm:text-xs ${labelClass}`}
              >
                {unit.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
