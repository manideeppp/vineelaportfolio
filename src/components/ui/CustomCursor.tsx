import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export const CustomCursor: React.FC = () => {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [isCoin, setIsCoin] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    if (isTouch) return;

    const onMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      setVisible(true);
      const target = e.target as HTMLElement | null;
      const interactive = target?.closest('[data-cursor="coin"], button, a');
      setIsCoin(Boolean(interactive));
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  if (!visible) return null;

  return (
    <motion.div
      aria-hidden="true"
      animate={{
        x: pos.x - (isCoin ? 16 : 10),
        y: pos.y - (isCoin ? 16 : 10),
        width: isCoin ? 32 : 20,
        height: isCoin ? 32 : 20,
      }}
      transition={{ type: 'spring', stiffness: 450, damping: 28, mass: 0.4 }}
      className={`fixed top-0 left-0 z-[90] pointer-events-none rounded-full flex items-center justify-center transition-colors duration-200 ${
        isCoin
          ? 'bg-gradient-to-br from-[#F8DDE5] to-[#C9919E] border border-[#FFF9F6] shadow-[0_4px_16px_rgba(201,145,158,0.5)] text-[#4E353F] text-xs font-bold'
          : 'bg-[#C9919E]/25 border border-[#C9919E]/60 backdrop-blur-[1px]'
      }`}
    >
      {isCoin ? '₹' : null}
    </motion.div>
  );
};
