import React, { useRef, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import ScrambleText from '../components/scrambletext';

import MokiImg from '../assets/moki2.png';
import MokiWrite from '../assets/mokiWrite.png';
import MokiDebate from '../assets/mokiDebate.png';

interface CardItem {
  id: number;
  title: string;
  img: string;
  desc: string;
  btnText: string;
  borderColor: string;
  bgColor: string;
  textColor: string;
  path: string; 
  imgClass?: string;
}

const CARDS_DATA: CardItem[] = [
  {
    id: 0,
    title: 'Explore Bite',
    img: MokiImg,
    desc: 'Handpicked facts across 5 core genres: Pop Culture, Science & Tech, History, Lifestyle, and Earth & Ecology.',
    btnText: 'Explore',
    borderColor: 'border-[#FFC567]',
    bgColor: 'bg-[#FFC567]',
    textColor: 'text-fyiBlack',
    path: '/discover',
    imgClass: 'scale-x-[-1] mt-[-8px]',
  },
  {
    id: 1,
    title: 'Write Bite',
    img: MokiWrite,
    desc: 'Have a mind-blowing fact? Craft your post, hit publish, and contribute your piece to the collective intellect.',
    btnText: 'Write',
    borderColor: 'border-[#FF5A47]',
    bgColor: 'bg-[#FF5A47]',
    textColor: 'text-white',
    path: '/write',
    imgClass: 'mt-[-4px]',
  },
  {
    id: 2,
    title: 'Join the Debate',
    img: MokiDebate,
    desc: "Don't just read. Jump into thread discussions, share thoughts, and trade insights with other FunFolks.",
    btnText: 'Join Forum',
    borderColor: 'border-[#83E9F4]',
    bgColor: 'bg-[#83E9F4]',
    textColor: 'text-fyiBlack',
    path: '/forum',
    imgClass: 'mt-[-4px]',
  },
];

export const Feature: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const [isSpread, setIsSpread] = useState(false);
  const [activeCard, setActiveCard] = useState(1);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      if (rect.top <= 40 && !isSpread) {
        setIsSpread(true);
      } else if (rect.top > 80 && isSpread) {
        setIsSpread(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isSpread]);

  const handlePrev = () => {
    setActiveCard((prev) => (prev === 0 ? CARDS_DATA.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveCard((prev) => (prev === CARDS_DATA.length - 1 ? 0 : prev + 1));
  };

  const handleNavigate = (path: string, e: React.MouseEvent) => {
    e.stopPropagation(); 
    navigate(path);
  };

  return (
    <div ref={containerRef} className="relative w-full h-[125vh] bg-grid-pattern">
      <div className="sticky top-0 h-screen w-full flex flex-col justify-between items-center pt-8 pb-4 px-4 overflow-hidden select-none">
        
        <div className="flex flex-col items-center text-center z-30">
          <h2 className="font-space font-extrabold text-fyiBlack text-4xl sm:text-5xl lg:text-[68px] leading-tight tracking-tight">
            .<ScrambleText text="Things You Can Do" scrambleColorClass="text-[#306082]" delay={200} charSpeed={40} />
          </h2>
          <p className="max-w-[580px] text-xs sm:text-sm md:text-base text-fyiBlack/80 font-sans font-medium mt-1 px-4">
            Everything you need to discover, contribute, and discuss the world’s most fascinating facts in one place.
          </p>
        </div>

        <div className="relative flex-1 w-full flex items-center justify-center [perspective:1400px]">
          <div className="relative flex items-center justify-center w-full h-[410px] mt-8">
            {CARDS_DATA.map((card, idx) => {
              const offset = (idx - activeCard + CARDS_DATA.length) % CARDS_DATA.length;

              let targetX = 0;
              let targetY = 0;
              let targetRotate = 0;
              let zIndex = 10;
              let scale = 1;

              if (!isSpread) {
                targetX = (idx - 1) * 295;
                targetY = 20;
                targetRotate = 0;
                scale = 1;
                zIndex = 10;
              } else {
                if (offset === 0) {
                  targetX = 0;
                  targetY = -12;
                  targetRotate = 0;
                  scale = 1.04;
                  zIndex = 30;
                } else if (offset === 1 || offset === -2) {
                  targetX = 420;
                  targetY = 25;
                  targetRotate = 14;
                  scale = 0.94;
                  zIndex = 20;
                } else {
                  targetX = -420;
                  targetY = 25;
                  targetRotate = -14;
                  scale = 0.94;
                  zIndex = 20;
                }
              }

              return (
                <motion.div
                  key={card.id}
                  animate={{
                    x: targetX,
                    y: targetY,
                    rotateZ: targetRotate,
                    scale: scale,
                    rotateX: !isSpread ? 16 : 0,
                  }}
                  transition={{
                    type: 'spring',
                    stiffness: 85,
                    damping: 18,
                  }}
                  style={{
                    zIndex,
                    transformOrigin: 'top center',
                    transformStyle: 'preserve-3d',
                  }}
                  className={`absolute flex flex-col justify-between w-[255px] md:w-[275px] min-h-[390px] bg-white border-[12px] ${card.borderColor} p-3.5 shadow-[0_8px_20px_rgba(0,0,0,0.1)] cursor-pointer`}
                  onClick={() => {
                    if (isSpread) setActiveCard(idx);
                  }}
                >
                  <h3 className="font-space font-extrabold text-xl text-fyiBlack leading-none mb-1">
                    {card.title}
                  </h3>

                  <div className={`${card.bgColor} h-[115px] overflow-hidden my-1 flex items-center justify-center shrink-0`}>
                    <img
                      src={card.img}
                      alt={card.title}
                      className={`object-contain h-full ${card.imgClass || ''} pointer-events-none select-none`}
                    />
                  </div>

                  <p className="font-sans text-[11px] font-semibold text-fyiBlack leading-snug my-1 flex-1">
                    {card.desc}
                  </p>

                  <button
                    type="button"
                    onClick={(e) => handleNavigate(card.path, e)}
                    className={`font-space font-bold text-xs ${card.bgColor} ${card.textColor} py-2 w-full shrink-0 cursor-pointer border-2 border-fyiBlack shadow-[2px_2px_0px_#000000] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all`}
                  >
                    {card.btnText}
                  </button>
                </motion.div>
              );
            })}
          </div>
        </div>

        <div className="h-12 flex items-center justify-center z-30 my-4">
          <AnimatePresence>
            {isSpread && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 6 }}
                transition={{ duration: 0.2 }}
                className="flex items-center gap-6"
              >
                <button
                  type="button"
                  onClick={handlePrev}
                  className="font-space font-black text-2xl text-fyiBlack hover:scale-125 transition-transform p-1 cursor-pointer focus:outline-none"
                  aria-label="Previous Card"
                >
                  &lt;
                </button>

                <button
                  type="button"
                  // onClick={(e) => handleNavigate(CARDS_DATA[activeCard].path, e)}
                  // className="font-space font-extrabold text-xl text-fyiBlack min-w-[140px] text-center tracking-wide underline decoration-fyiRed hover:opacity-80 transition-opacity cursor-pointer"
                  className="font-space font-extrabold text-xl text-fyiBlack min-w-[140px] text-center tracking-wide"
                >
                  {CARDS_DATA[activeCard].btnText}
                </button>

                <button
                  type="button"
                  onClick={handleNext}
                  className="font-space font-black text-2xl text-fyiBlack hover:scale-125 transition-transform p-1 cursor-pointer focus:outline-none"
                  aria-label="Next Card"
                >
                  &gt;
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </div>
  );
};

export default Feature;