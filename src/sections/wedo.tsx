import React, { useRef } from 'react';
import { motion, useScroll, useTransform, type Variants } from 'framer-motion';
import MokiImg from '../assets/moki2.png';

const textFadeUp: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: (customDelay: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.16, 1, 0.3, 1] as const,
      delay: customDelay,
    },
  }),
};

export const Wedo: React.FC = () => {
  const containerRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'center center'],
  });

  const rotateX = useTransform(scrollYProgress, [0, 1], [24, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.88, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [60, 0]);
  const shadowOpacity = useTransform(scrollYProgress, [0, 1], [0.35, 0.1]);

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen w-full bg-grid-pattern overflow-hidden flex flex-col justify-between select-none"
    >
      <div className="flex justify-between w-full z-10 pointer-events-none">
        <div className="grid grid-cols-2 w-[90px] h-[90px]">
          <div className="w-[45px] h-[45px] bg-fyiRed" />
          <div className="w-[45px] h-[45px] bg-fyiRed" />
          <div className="w-[45px] h-[45px] bg-fyiRed" />
          <div className="w-[45px] h-[45px]" />
        </div>
        <div className="grid grid-cols-2 w-[90px] h-[90px]">
          <div className="w-[45px] h-[45px] bg-fyiRed" />
          <div className="w-[45px] h-[45px] bg-fyiRed" />
          <div className="w-[45px] h-[45px]" />
          <div className="w-[45px] h-[45px] bg-fyiRed" />
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center px-[96px] my-8">
        <div className="flex flex-col lg:flex-row items-center justify-center gap-10 lg:gap-16 max-w-6xl w-full">
          
          <div className="relative flex-shrink-0 flex items-center justify-center [perspective:1200px]">
            <motion.div
              style={{
                rotateX,
                scale,
                y,
                transformOrigin: 'bottom center',
                transformStyle: 'preserve-3d',
              }}
              className="relative flex items-center justify-center"
            >
              <div className="w-[260px] h-[260px] sm:w-[320px] sm:h-[320px] md:w-[360px] md:h-[360px] bg-fyiYellow border-2 border-fyiBlack" />

              <motion.img
                src={MokiImg}
                alt="FYI Mascot"
                animate={{
                  scaleY: [1, 1.04, 1],
                  scaleX: [1, 0.98, 1],
                  y: [0, -12, 0],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute w-[340px] sm:w-[420px] md:w-[480px] max-w-none bottom-0 -right-6 md:-right-10 drop-shadow-md pointer-events-none origin-bottom"
              />

              <motion.div
                style={{ opacity: shadowOpacity }}
                className="absolute -bottom-8 inset-x-4 h-12 bg-fyiBlack/30 blur-xl rounded-full pointer-events-none -z-10"
              />
            </motion.div>
          </div>

          <div className="flex flex-col max-w-[650px] text-justify">
            <motion.h2
              custom={0.1}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.3 }}
              variants={textFadeUp}
              className="font-space font-extrabold text-fyiBlack text-4xl sm:text-6xl md:text-[68px] lg:text-[76px] leading-[1.05] tracking-tight mb-6"
            >
              .What’s Inside fyi
            </motion.h2>

            <div className="font-sans text-fyiBlack text-sm sm:text-base md:text-lg leading-relaxed space-y-4">
              <motion.p
                custom={0.25}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: false, amount: 0.3 }}
                variants={textFadeUp}
              >
                .FYI (Feed Your Intellect) is your daily destination for
                bite-sized knowledge, unexpected trivia, and curious perspectives.
                We believe learning should be fun, quick, and community-driven.
              </motion.p>
              <motion.p
                custom={0.4}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: false, amount: 0.3 }}
                variants={textFadeUp}
              >
                From deep dives into ancient history to breakthroughs in science
                and everyday pop culture, our platform lets you uncover fresh
                facts, share your own unique insights, and connect with fellow
                curious minds worldwide.
              </motion.p>
            </div>
          </div>

        </div>
      </div>

      <div className="w-full h-8" />
    </section>
  );
};

export default Wedo;