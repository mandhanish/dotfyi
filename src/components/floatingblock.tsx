import React from "react";
import { motion, MotionValue, useTransform } from "framer-motion";

interface FloatingBlocksProps {
  springX: MotionValue<number>;
  springY: MotionValue<number>;
  scrollYProgress: MotionValue<number>;
}

export const FloatingBlocks: React.FC<FloatingBlocksProps> = ({
  springX,
  springY,
  scrollYProgress,
}) => {
  const mouseXFar = useTransform(springX, [-0.5, 0.5], [-25, 25]);
  const mouseYFar = useTransform(springY, [-0.5, 0.5], [-20, 20]);

  const mouseXNear = useTransform(springX, [-0.5, 0.5], [35, -35]);
  const mouseYNear = useTransform(springY, [-0.5, 0.5], [30, -30]);

  const scrollYFar = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const scrollYNear = useTransform(scrollYProgress, [0, 1], [0, -240]);

  const combinedYFar = useTransform(
    [mouseYFar, scrollYFar],
    ([my, sy]) => (my as number) + (sy as number)
  );
  const combinedYNear = useTransform(
    [mouseYNear, scrollYNear],
    ([my, sy]) => (my as number) + (sy as number)
  );

  return (
    <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Layer Jauh */}
      <motion.div
        style={{ x: mouseXFar, y: combinedYFar }}
        className="absolute inset-0"
      >
        {/* Merah Kiri Atas */}
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute left-[4%] md:left-[5%] top-[19%] md:top-[28%] w-9 h-6 md:w-14 md:h-9 bg-fyiRed"
        />

        {/* Merah & Hijau Kanan Atas */}
        <motion.div
          animate={{ y: [0, -12, 0] }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.3,
          }}
          className="absolute right-[10%] md:right-[32%] top-[15%] md:top-[7%] w-4 h-6 md:w-6 md:h-8 bg-fyiRed"
        />
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{
            duration: 3.2,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.7,
          }}
          className="absolute right-[17%] md:right-[36%] top-[17%] md:top-[9%] w-4 h-6 md:w-6 md:h-8 bg-fyiGreen"
        />

        {/* Hijau Kanan Bawah */}
        <motion.div
          animate={{ y: [0, -14, 0] }}
          transition={{
            duration: 4.5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.5,
          }}
          className="absolute right-[4%] md:right-[7%] bottom-[28%] md:bottom-[22%] w-7 h-10 md:w-10 md:h-14 bg-fyiGreen"
        />
      </motion.div>

      {/* Layer Dekat */}
      <motion.div
        style={{ x: mouseXNear, y: combinedYNear }}
        className="absolute inset-0"
      >
        {/* Biru Kiri */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{
            duration: 3.8,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.2,
          }}
          className="absolute left-[2%] md:left-[4%] top-[46%] md:top-[38%] w-3.5 h-7 md:w-5 md:h-10 bg-fyiBlue"
        />

        {/* Biru Kanan */}
        <motion.div
          animate={{ y: [0, -15, 0] }}
          transition={{
            duration: 4.2,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.6,
          }}
          className="absolute right-[2%] md:right-[5%] top-[44%] md:top-[30%] w-4 h-11 md:w-6 md:h-16 bg-fyiBlue"
        />

        {/* Kuning Kanan Tengah (Desktop) */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{
            duration: 3.6,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.4,
          }}
          className="hidden md:block absolute right-[14%] top-[37%] w-18 h-12 bg-fyiYellow"
        />

        {/* Hijau & Kuning Kiri Bawah */}
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{
            duration: 3.4,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.1,
          }}
          className="absolute left-[7%] md:left-[4%] bottom-[22%] md:bottom-[24%] w-7 h-10 md:w-10 md:h-14 bg-fyiGreen"
        />
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{
            duration: 4.8,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.8,
          }}
          className="absolute left-[0%] bottom-[14%] md:bottom-[16%] w-12 h-12 md:w-20 md:h-20 bg-fyiYellow"
        />

        {/* Kuning Kanan Bawah */}
        <motion.div
          animate={{ y: [0, 12, 0] }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.3,
          }}
          className="absolute right-[0%] bottom-[12%] md:bottom-[13%] w-10 h-14 md:w-16 md:h-20 bg-fyiYellow"
        />
      </motion.div>
    </div>
  );
};

export default FloatingBlocks;