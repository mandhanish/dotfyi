import React from 'react';
import { motion, MotionValue, useTransform } from 'framer-motion';

interface FloatingBlocksProps {
  springX: MotionValue<number>;
  springY: MotionValue<number>;
  scrollYProgress: MotionValue<number>;
}

export const FloatingBlocks: React.FC<FloatingBlocksProps> = ({ 
  springX, 
  springY, 
  scrollYProgress 
}) => {
  const mouseXFar = useTransform(springX, [-0.5, 0.5], [-25, 25]);
  const mouseYFar = useTransform(springY, [-0.5, 0.5], [-20, 20]);

  const mouseXNear = useTransform(springX, [-0.5, 0.5], [35, -35]);
  const mouseYNear = useTransform(springY, [-0.5, 0.5], [30, -30]);

  const scrollYFar = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const scrollYNear = useTransform(scrollYProgress, [0, 1], [0, -240]);

  const combinedYFar = useTransform([mouseYFar, scrollYFar], ([my, sy]) => (my as number) + (sy as number));
  const combinedYNear = useTransform([mouseYNear, scrollYNear], ([my, sy]) => (my as number) + (sy as number));

  return (
    <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
      <motion.div 
        style={{ x: mouseXFar, y: combinedYFar }} 
        className="absolute inset-0"
      >
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute left-[5%] top-[28%] w-14 h-9 bg-fyiRed  hidden md:block"
        />

        <motion.div
          animate={{ y: [0, -12, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
          className="absolute right-[32%] top-[7%] w-6 h-8 bg-fyiRed  hidden md:block"
        />
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut', delay: 0.7 }}
          className="absolute right-[36%] top-[9%] w-6 h-8 bg-fyiGreen  hidden md:block"
        />

        <motion.div
          animate={{ y: [0, -14, 0] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
          className="absolute right-[7%] bottom-[22%] w-10 h-14 bg-fyiGreen  hidden md:block"
        />
      </motion.div>

      <motion.div 
        style={{ x: mouseXNear, y: combinedYNear }} 
        className="absolute inset-0"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut', delay: 0.2 }}
          className="absolute left-[4%] top-[38%] w-5 h-10 bg-fyiBlue  hidden md:block"
        />

        <motion.div
          animate={{ y: [0, -15, 0] }}
          transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
          className="absolute right-[5%] top-[30%] w-6 h-16 bg-fyiBlue  hidden md:block"
        />
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
          className="absolute right-[14%] top-[37%] w-18 h-12 bg-fyiYellow  hidden md:block"
        />

        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut', delay: 0.1 }}
          className="absolute left-[4%] bottom-[24%] w-10 h-14 bg-fyiGreen  hidden md:block"
        />
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
          className="absolute left-[0%] bottom-[16%] w-20 h-20 bg-fyiYellow  hidden md:block"
        />

        <motion.div
          animate={{ y: [0, 12, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
          className="absolute right-[0%] bottom-[13%] w-16 h-20 bg-fyiYellow  hidden md:block"
        />
      </motion.div>
    </div>
  );
};

export default FloatingBlocks;