'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const MOODS = [
  { emoji: '😠', label: 'Stressed' },
  { emoji: '☁️', label: 'Cloudy' },
  { emoji: '😐', label: 'Okay' },
  { emoji: '🙂', label: 'Good' },
  { emoji: '🌟', label: 'Great' },
];

export default function MoodTracker() {
  const [selectedMood, setSelectedMood] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [todaysMood, setTodaysMood] = useState<string | null>(null);

  useEffect(() => {
    // Fetch today's mood
    const fetchMood = async () => {
      try {
        const res = await fetch('/api/mood');
        const data = await res.json();
        if (data.data?.length > 0) {
          // Simplistic check for demo purposes
          const latestMood = data.data[0];
          const today = new Date().toDateString();
          const moodDate = new Date(latestMood.createdAt).toDateString();
          if (today === moodDate) {
            setTodaysMood(latestMood.mood);
          }
        }
      } catch (err) {
        console.error('Failed to fetch mood', err);
      }
    };
    fetchMood();
  }, []);

  const handleMoodSelect = async (mood: string) => {
    setSelectedMood(mood);
    setIsSubmitting(true);
    
    try {
      const res = await fetch('/api/mood', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mood }),
      });

      if (res.ok) {
        setTodaysMood(mood);
      }
    } catch (err) {
      console.error('Failed to save mood', err);
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setSelectedMood(null), 2000);
    }
  };

  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-sm border border-transparent dark:border-slate-800 p-8 h-full flex flex-col">
      <h2 className="text-xl font-medium text-slate-700 dark:text-slate-200 mb-2">How are you feeling?</h2>
      <p className="text-slate-500 dark:text-slate-400 text-sm mb-6">
        Take a moment to check in with yourself today.
      </p>

      {todaysMood && !selectedMood && (
        <div className="bg-emerald-50 dark:bg-emerald-900/30 text-emerald-800 dark:text-emerald-300 px-4 py-3 rounded-xl text-sm mb-6 flex items-center justify-between">
          <span>You logged {todaysMood} today.</span>
          <span className="text-emerald-600 cursor-pointer hover:underline" onClick={() => setTodaysMood(null)}>Log again</span>
        </div>
      )}

      <div className="flex justify-between items-center mt-auto pb-4">
        {MOODS.map(({ emoji, label }) => (
          <button
            key={emoji}
            onClick={() => handleMoodSelect(emoji)}
            disabled={isSubmitting || !!todaysMood}
            className={`flex flex-col items-center gap-2 group ${todaysMood ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            <motion.div
              whileHover={!todaysMood ? { scale: 1.2 } : {}}
              whileTap={!todaysMood ? { scale: 0.9 } : {}}
              className={`text-4xl w-14 h-14 flex items-center justify-center rounded-2xl transition-colors ${
                selectedMood === emoji ? 'bg-emerald-100 dark:bg-emerald-900/40 ring-2 ring-emerald-400 dark:ring-emerald-500' : 'bg-slate-50 dark:bg-slate-800 group-hover:bg-slate-100 dark:group-hover:bg-slate-700'
              }`}
            >
              {emoji}
            </motion.div>
            <span className="text-xs text-slate-400 dark:text-slate-500 font-medium">{label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
