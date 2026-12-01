import React from 'react';
import { motion, useTransform, type MotionValue } from 'framer-motion';

interface BlockConfig {
  id: number;
  color: string;
  size: string;
  startX: number;
  startY: number;
  endX: number;
  endY: number;
  floatDelay: number;
  floatDuration: number;
}

const biteBlocks: BlockConfig[] = [
  { id: 1, color: '#83E9F4', size: 'w-8 h-8 md:w-11 md:h-11', startX: -20, startY: -170, endX: -60, endY: -420, floatDelay: 0, floatDuration: 3.2 },
  { id: 2, color: '#62B96F', size: 'w-7 h-7 md:w-9 md:h-9', startX: 190, startY: -150, endX: 380, endY: -360, floatDelay: 0.4, floatDuration: 2.8 },
  { id: 3, color: '#83E9F4', size: 'w-6 h-6 md:w-8 md:h-8', startX: -220, startY: -155, endX: -420, endY: -350, floatDelay: 0.8, floatDuration: 3.4 },

  { id: 4, color: '#62B96F', size: 'w-7 h-7 md:w-9 md:h-9', startX: -420, startY: -110, endX: -650, endY: -220, floatDelay: 0.2, floatDuration: 3.0 },
  { id: 5, color: '#FFC567', size: 'w-10 h-10 md:w-13 md:h-13', startX: -430, startY: 10, endX: -680, endY: 30, floatDelay: 0.6, floatDuration: 3.6 },
  { id: 6, color: '#83E9F4', size: 'w-6 h-6 md:w-7 md:h-7', startX: -360, startY: 120, endX: -540, endY: 220, floatDelay: 1.0, floatDuration: 2.7 },

  { id: 7, color: '#FFC567', size: 'w-9 h-9 md:w-12 md:h-12', startX: 410, startY: 80, endX: 650, endY: 160, floatDelay: 0.3, floatDuration: 3.1 },

  { id: 8, color: '#83E9F4', size: 'w-9 h-9 md:w-12 md:h-12', startX: 60, startY: 175, endX: 150, endY: 420, floatDelay: 0.5, floatDuration: 3.5 },
  { id: 9, color: '#62B96F', size: 'w-7 h-7 md:w-9 md:h-9', startX: 200, startY: 210, endX: 380, endY: 460, floatDelay: 0.9, floatDuration: 2.9 },
  { id: 10, color: '#62B96F', size: 'w-8 h-8 md:w-10 md:h-10', startX: -260, startY: 165, endX: -450, endY: 380, floatDelay: 0.7, floatDuration: 3.3 },
  { id: 11, color: '#FFC567', size: 'w-8 h-8 md:w-10 md:h-10', startX: 320, startY: -100, endX: 520, endY: -260, floatDelay: 1.1, floatDuration: 3.0 },
];

const SingleBlock: React.FC<{ block: BlockConfig; scrollYProgress: MotionValue<number> }> = ({
  block,
  scrollYProgress,
}) => {
  const x = useTransform(scrollYProgress, [0.15, 0.9], [block.startX, block.endX]);
  const y = useTransform(scrollYProgress, [0.15, 0.9], [block.startY, block.endY]);
  
  const scale = useTransform(scrollYProgress, [0, 0.2, 0.9], [0.3, 1, 1.25]);
  const opacity = useTransform(scrollYProgress, [0, 0.15, 0.85, 1], [0, 1, 1, 0]);

  return (
    <motion.div
      style={{
        x,
        y,
        scale,
        opacity,
      }}
      className="absolute"
    >
      <motion.div
        animate={{ y: [-4, 4, -4], rotate: [-2, 2, -2] }}
        transition={{
          duration: block.floatDuration,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: block.floatDelay,
        }}
        style={{ backgroundColor: block.color }}
        className={`${block.size} shadow-[2px_2px_0px_0px_rgba(0,0,0,0.15)]`}
      />
    </motion.div>
  );
};

export const BitesBlocks: React.FC<{ scrollYProgress: MotionValue<number> }> = ({ scrollYProgress }) => {
  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
      {biteBlocks.map((block) => (
        <SingleBlock key={block.id} block={block} scrollYProgress={scrollYProgress} />
      ))}
    </div>
  );
};

export default BitesBlocks;