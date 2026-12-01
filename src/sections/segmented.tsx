import React, { useRef, useState } from 'react';
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from 'framer-motion';

import PopImg from '../assets/popculture.png';
import ScienceImg from '../assets/science.png';
import HistoryImg from '../assets/history.png';
import HealthImg from '../assets/health.png';
import EarthImg from '../assets/earth.png';

interface SegmentItem {
  id: number;
  title: string;
  bgColor: string;
  textColor?: string;
  description: string;
  img: string;
}

const segments: SegmentItem[] = [
  {
    id: 0,
    title: 'Pop Culture & Entertainment',
    bgColor: 'bg-fyiRed',
    textColor: 'text-white',
    description: 'Movies, music, iconic moments, and viral internet phenomena.',
    img: PopImg,
  },
  {
    id: 1,
    title: 'Science & Technology',
    bgColor: 'bg-[#83E9F4]',
    textColor: 'text-fyiBlack',
    description: 'Breakthrough inventions, artificial intelligence, and cosmos discoveries.',
    img: ScienceImg,
  },
  {
    id: 2,
    title: 'History & Culture',
    bgColor: 'bg-fyiYellow',
    textColor: 'text-fyiBlack',
    description: 'Forgotten civilizations, weird laws, and ancient marvels.',
    img: HistoryImg,
  },
  {
    id: 3,
    title: 'Lifestyle & Health',
    bgColor: 'bg-fyiRed',
    textColor: 'text-white',
    description: 'Human psychology, biohacking, nutrition, and daily wonders.',
    img: HealthImg,
  },
  {
    id: 4,
    title: 'Earth & Environment',
    bgColor: 'bg-fyiGreen',
    textColor: 'text-white',
    description: 'Bizarre ecosystems, extreme weather, and deep ocean mysteries.',
    img: EarthImg,
  },
];

export const SegmentedSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState<number>(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const totalSegments = segments.length;
    const computedIndex = Math.min(
      Math.floor(latest * totalSegments),
      totalSegments - 1
    );
    if (computedIndex !== activeIndex) {
      setActiveIndex(computedIndex);
    }
  });

  return (
    <section ref={containerRef} className="relative w-full h-[350vh] bg-grid-pattern">
      <div className="sticky top-0 h-screen w-full flex items-center justify-center px-6 select-none">
        
        <div className="absolute left-6 md:left-16 lg:left-24 top-28 z-20 pointer-events-none">
          <span className="font-space text-xs md:text-sm text-fyiBlack opacity-70 tracking-wider uppercase block">
            Categories
          </span>
          <h2 className="font-space font-extrabold text-2xl md:text-4xl text-fyiBlack leading-tight mt-1 max-w-[200px]">
            Pick Your Curiosity
          </h2>
        </div>

        <div className="w-full max-w-4xl flex flex-col items-center justify-center pt-14 z-10">
          {segments.map((item, idx) => {
            const isOpen = activeIndex === idx;

            return (
              <div 
                key={item.id} 
                className="w-full flex flex-col items-center"
              >
                <button
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`font-space font-extrabold text-2xl md:text-4xl lg:text-[40px] py-1.5 tracking-tight transition-colors duration-200 cursor-pointer ${
                    isOpen ? 'text-fyiBlack' : 'text-fyiBlack/25 hover:text-fyiBlack/50'
                  }`}
                >
                  {item.title}
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key={`card-wrap-${item.id}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ 
                        height: 270,
                        opacity: 1,
                        transition: {
                          height: { duration: 0.4, ease: [0.33, 1, 0.68, 1] },
                          opacity: { duration: 0.25, delay: 0.1 }
                        }
                      }}
                      exit={{ 
                        height: 0, 
                        opacity: 0,
                        transition: {
                          height: { duration: 0.3, ease: [0.33, 1, 0.68, 1] },
                          opacity: { duration: 0.15 }
                        }
                      }}
                      className="overflow-hidden w-full flex justify-center items-center"
                    >
                      <div
                        className={`w-[340px] md:w-[480px] lg:w-[540px] h-[230px] md:h-[250px] border-2 border-fyiBlack shadow-[4px_4px_0px_#000000] p-6 flex flex-col justify-between relative ${item.bgColor} ${item.textColor}`}
                      >
                        <div className="font-space font-black text-xl md:text-2xl leading-tight uppercase">
                          {item.title}
                        </div>

                        <p className="font-sans font-bold text-sm md:text-base max-w-[220px] md:max-w-[280px] leading-snug">
                          {item.description}
                        </p>

                        <div className="absolute right-4 bottom-4 w-28 md:w-32 h-28 md:h-32 bg-fyiWhite border-2 border-fyiBlack shadow-[2px_2px_0px_#000000] flex items-center justify-center overflow-hidden p-1">
                          <img
                            src={item.img}
                            alt={item.title}
                            className="w-full h-full object-cover pointer-events-none select-none"
                          />
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default SegmentedSection;