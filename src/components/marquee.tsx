import React from 'react';
import { motion } from 'framer-motion';

interface MarqueeProps {
  text?: string;
  speed?: number;
}

export const Marquee: React.FC<MarqueeProps> = ({ 
  text = '.FYI', 
  speed = 15 
}) => {
  const items = Array.from({ length: 16 });

  return (
    <div className="relative w-full bg-fyiGreen border-y-2 border-fyiBlack py-4 sm:py-5 overflow-hidden z-20 select-none flex">
      <motion.div
        className="flex shrink-0 items-center whitespace-nowrap"
        animate={{ x: '-50%' }}
        initial={{ x: '0%' }}
        transition={{
          ease: 'linear',
          duration: speed,
          repeat: Infinity,
          repeatType: 'loop',
        }}
      >
        <div className="flex shrink-0 items-center gap-8 sm:gap-14 pr-8 sm:pr-14">
          {items.map((_, index) => (
            <span
              key={`track1-${index}`}
              className="font-space font-black text-5xl sm:text-7xl md:text-8xl text-[#5FA96A] tracking-wider"
            >
              {text}
            </span>
          ))}
        </div>

        <div className="flex shrink-0 items-center gap-8 sm:gap-14 pr-8 sm:pr-14">
          {items.map((_, index) => (
            <span
              key={`track2-${index}`}
              className="font-space font-black text-5xl sm:text-7xl md:text-8xl text-[#5FA96A] tracking-wider"
            >
              {text}
            </span>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default Marquee;