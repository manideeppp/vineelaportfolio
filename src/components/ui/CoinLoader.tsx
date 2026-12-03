import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export const CoinLoader: React.FC<{ onComplete?: () => void }> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setVisible(false);
            onComplete?.();
          }, 280);
          return 100;
        }
        return prev + Math.floor(Math.random() * 14) + 6;
      });
    }, 65);

    return () => clearInterval(interval);
  }, [onComplete]);

  const clamped = Math.min(100, progress);
  const coinCount = Math.ceil((clamped / 100) * 6);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[100] bg-[#FFF9F6] flex flex-col items-center justify-center select-none"
        >
          {/* Stacking Rose-Gold Coins */}
          <div className="relative h-24 w-20 flex flex-col-reverse items-center justify-start mb-6">
            {Array.from({ length: coinCount }).map((_, i) => (
              <motion.div
                key={i}
                initial={{ y: -30, opacity: 0, scale: 0.8 }}
                animate={{ y: 0, opacity: 1, scale: 1 }}
                transition={{ duration: 0.25, ease: 'easeOut' }}
                className="w-14 h-3.5 -mt-1.5 rounded-full bg-gradient-to-r from-[#DFB5BE] via-[#F8DDE5] to-[#C9919E] border border-[#A66E7C]/60 shadow-[0_3px_8px_rgba(121,85,99,0.2)] flex items-center justify-center"
              >
                <div className="w-10 h-[1px] bg-[#FFF9F6]/70 rounded-full" />
              </motion.div>
            ))}
          </div>

          <p className="font-serif text-3xl font-bold text-[#4E353F] tracking-tight">
            {clamped}%
          </p>
          <p className="text-[11px] uppercase tracking-[0.28em] text-[#C9919E] mt-1.5 font-semibold">
            Entering Financial Universe
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
