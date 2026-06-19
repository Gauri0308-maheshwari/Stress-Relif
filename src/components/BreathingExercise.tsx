'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function BreathingExercise() {
  const [isActive, setIsActive] = useState(false);
  const [phase, setPhase] = useState<'Idle' | 'Inhale' | 'Hold' | 'Exhale'>('Idle');
  const [timeLeft, setTimeLeft] = useState(0);

  useEffect(() => {
    let timer: NodeJS.Timeout;

    if (isActive) {
      if (phase === 'Idle' || phase === 'Exhale') {
        setPhase('Inhale');
        setTimeLeft(4);
      } else if (phase === 'Inhale' && timeLeft === 0) {
        setPhase('Hold');
        setTimeLeft(7);
      } else if (phase === 'Hold' && timeLeft === 0) {
        setPhase('Exhale');
        setTimeLeft(8);
      }

      if (timeLeft > 0) {
        timer = setTimeout(() => setTimeLeft((t) => t - 1), 1000);
      }
    } else {
      setPhase('Idle');
      setTimeLeft(0);
    }

    return () => clearTimeout(timer);
  }, [isActive, phase, timeLeft]);

  const toggleExercise = () => {
    setIsActive(!isActive);
  };

  const circleVariants = {
    Idle: { scale: 1, backgroundColor: '#d1fae5' }, // emerald-100
    Inhale: { scale: 1.5, backgroundColor: '#6ee7b7', transition: { duration: 4, ease: 'easeInOut' } }, // emerald-300
    Hold: { scale: 1.5, backgroundColor: '#34d399', transition: { duration: 0.1 } }, // emerald-400
    Exhale: { scale: 1, backgroundColor: '#d1fae5', transition: { duration: 8, ease: 'easeInOut' } },
  };

  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-sm border border-transparent dark:border-slate-800 p-8 flex flex-col items-center justify-center min-h-[400px]">
      <h2 className="text-xl font-medium text-slate-700 dark:text-slate-200 mb-2">4-7-8 Breathing</h2>
      <p className="text-slate-500 dark:text-slate-400 text-sm mb-12 text-center max-w-sm">
        A simple technique to reduce anxiety and promote better sleep.
      </p>

      <div className="relative flex items-center justify-center w-64 h-64 mb-8">
        <motion.div
          variants={circleVariants}
          initial="Idle"
          animate={phase}
          className="w-32 h-32 rounded-full absolute mix-blend-multiply dark:mix-blend-screen"
        />
        <div className="z-10 flex flex-col items-center justify-center text-slate-700 dark:text-slate-200 font-medium">
          {isActive ? (
            <>
              <span className="text-2xl uppercase tracking-widest">{phase}</span>
              <AnimatePresence mode="popLayout">
                <motion.span
                  key={timeLeft}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="text-4xl mt-2 block h-10"
                >
                  {timeLeft > 0 ? timeLeft : ''}
                </motion.span>
              </AnimatePresence>
            </>
          ) : (
            <span className="text-lg">Ready?</span>
          )}
        </div>
      </div>

      <button
        onClick={toggleExercise}
        className={`px-8 py-3 rounded-full font-medium transition-all duration-300 ${
          isActive
            ? 'bg-red-50 dark:bg-red-900/30 text-red-500 hover:bg-red-100 dark:hover:bg-red-900/50'
            : 'bg-emerald-500 text-white hover:bg-emerald-600 shadow-md hover:shadow-lg'
        }`}
      >
        {isActive ? 'Stop Exercise' : 'Start Exercise'}
      </button>
    </div>
  );
}
