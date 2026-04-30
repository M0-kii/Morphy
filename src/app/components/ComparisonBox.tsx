'use client';

import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

interface Props {
  original: string;
  transformed: string;
}

export default function ComparisonBox({ original, transformed }: Props) {
  const [isOriginal, setIsOriginal] = useState(true);
  const [displayedText, setDisplayedText] = useState('');

  // Typewriter effect
  useEffect(() => {
    const text = isOriginal ? original : transformed;
    setDisplayedText(''); // reset

    let index = 0;
    const interval = setInterval(() => {
      setDisplayedText((prev) => prev + text[index]);
      index++;
      if (index >= text.length) clearInterval(interval);
    }, 25); // 25ms per character

    return () => clearInterval(interval);
  }, [isOriginal, original, transformed]);

  const toggleView = () => setIsOriginal(!isOriginal);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="relative w-full max-w-3xl mx-auto rounded-2xl overflow-hidden bg-white/5 backdrop-blur-md border border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.2)]"
    >
      <div className="h-80 flex items-center justify-center p-6">
        <div className="w-full text-center font-mono">
          <h3 className="text-xl font-semibold text-[#F5F5F5] mb-3 drop-shadow-[0_0_5px_rgba(0,0,0,0.3)]">
            {isOriginal ? 'Original' : 'Encoded'}
          </h3>
          <p className="text-[#F5F5F5]/70 break-words leading-relaxed select-text">
            {displayedText}
            <span className="inline-block animate-blink">|</span>
          </p>
        </div>
      </div>

      <motion.button
        onClick={toggleView}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="absolute bottom-4 left-1/2 -translate-x-1/2 px-6 py-3 rounded-xl font-medium text-white
                   bg-gradient-to-r from-gray-600/60 via-gray-400/40 to-white/30
                   backdrop-blur-md border border-white/20 shadow-[0_0_15px_rgba(255,255,255,0.1)]
                   hover:shadow-[0_0_25px_rgba(255,255,255,0.3)]
                   transition-all duration-300"
      >
        {isOriginal ? 'Show Encoded' : 'Show Original'}
      </motion.button>

      <style jsx>{`
        @keyframes blink {
          0%, 50%, 100% { opacity: 1; }
          25%, 75% { opacity: 0; }
        }
        .animate-blink {
          animation: blink 1s infinite;
        }
      `}</style>
    </motion.div>
  );
}
