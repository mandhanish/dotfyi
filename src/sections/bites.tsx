import React, { useRef, useState } from "react";
import { motion, useScroll } from "framer-motion";
import BitesBlocks from "../components/bitesblock";

import cookie1 from "../assets/cookie1.svg";
import cookie2 from "../assets/cookie2.svg";
import cookie3 from "../assets/cookie3.svg";
import cookie4 from "../assets/cookie4.svg";

const cookieStages = [cookie1, cookie2, cookie3, cookie4];

export const Bites: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [cookieIndex, setCookieIndex] = useState(0);
  const [isBiting, setIsBiting] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const handleCookieClick = () => {
    setIsBiting(true);
    setCookieIndex((prev) => (prev + 1) % cookieStages.length);
    setTimeout(() => setIsBiting(false), 220);
  };

  const headingClass =
    "font-space font-extrabold text-white text-[36px] min-[375px]:text-[40px] sm:text-5xl md:text-6xl lg:text-[72px] leading-tight tracking-tight";

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[100svh] md:min-h-[125vh] w-full bg-grid-pattern-red flex flex-col items-center justify-center overflow-hidden px-3 sm:px-6 py-20 md:py-32 select-none"
    >
      <BitesBlocks scrollYProgress={scrollYProgress} />

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: false, amount: 0.3 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 flex flex-col items-center text-center w-full max-w-4xl"
      >
        {/* BITES [cookie] FEED -> selalu satu baris */}
        <h2
          className={`${headingClass} flex items-center justify-center flex-nowrap whitespace-nowrap gap-2 sm:gap-4 md:gap-5`}
        >
          <span>BITES</span>

          <motion.button
            type="button"
            onClick={handleCookieClick}
            whileHover={{ scale: 1.12 }}
            animate={
              isBiting
                ? {
                    scale: [1, 0.78, 1.25, 0.95, 1],
                    rotate: [0, -14, 14, -6, 0],
                  }
                : { scale: 1, rotate: 0 }
            }
            transition={{ duration: 0.22, ease: "easeInOut" }}
            className="cursor-pointer relative inline-flex shrink-0 items-center justify-center p-0.5 sm:p-1 -my-6 sm:-my-8 md:-my-10 lg:-my-14 focus:outline-none"
            aria-label="Bite Cookie"
          >
            <img
              src={cookieStages[cookieIndex]}
              alt={`Cookie stage ${cookieIndex + 1}`}
              className="w-20 h-20 min-[375px]:w-24 min-[375px]:h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 lg:w-44 lg:h-44 object-contain drop-shadow-[0_4px_8px_rgba(0,0,0,0.25)] pointer-events-none"
            />
          </motion.button>

          <span>FEED</span>
        </h2>

        <h2 className={`${headingClass} mt-5 sm:mt-12 whitespace-nowrap`}>
          YOUR INTELLECT
        </h2>
      </motion.div>
    </section>
  );
};

export default Bites;