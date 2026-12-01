import React, { useRef } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useScroll,
  type Variants,
} from "framer-motion";
import FloatingBlocks from "../components/floatingblock";
import mokiImg from "../assets/moki.png";
import ScrambleText from "../components/scrambletext";

const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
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

export const HeroSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const mouseX = useMotionValue<number>(0);
  const mouseY = useMotionValue<number>(0);

  const springConfig = { stiffness: 45, damping: 22 };
  const springX = useSpring(mouseX, springConfig);
  const springY = useSpring(mouseY, springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>): void => {
    const { clientWidth, clientHeight } = document.documentElement;
    const x = e.clientX / clientWidth - 0.5;
    const y = e.clientY / clientHeight - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-screen w-full bg-grid-pattern flex flex-col justify-between overflow-x-hidden"
    >

      <FloatingBlocks
        springX={springX}
        springY={springY}
        scrollYProgress={scrollYProgress}
      />

      

      <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 sm:px-6 md:px-12 pt-28 pb-16">
        <div className="w-full max-w-5xl flex flex-col items-center select-none">
          <motion.div
            custom={0.1}
            initial="hidden"
            animate="visible"
            variants={fadeUpVariants}
            className="w-full flex justify-start pl-2 sm:pl-6 md:pl-16 lg:pl-24"
          >
            <h1 className="font-space font-extrabold text-fyiBlack text-4xl sm:text-6xl md:text-7xl lg:text-[76px] leading-none tracking-tight">
              .Let’s
            </h1>
          </motion.div>

          <motion.div
            custom={0.25}
            initial="hidden"
            animate="visible"
            variants={fadeUpVariants}
            className="relative my-2 sm:my-3 md:my-4 group"
          >
            <div className="bg-[#FFC567] px-4 sm:px-8 md:px-12 py-2 md:py-3 transition-transform duration-200 group-hover:scale-[1.02]">
              <span className="relative font-space font-extrabold text-5xl sm:text-7xl md:text-8xl lg:text-[140px] leading-none tracking-tight pb-1 inline-block">
                <ScrambleText
                  text="Discover"
                  scrambleColorClass="text-[#FF5A47]"
                  delay={250}
                  charSpeed={40}
                />

                <span className="absolute bottom-0 left-0 w-full h-1 sm:h-2 bg-fyiBlack origin-left transform scale-x-0 transition-transform duration-300 ease-out group-hover:scale-x-100" />
              </span>
            </div>
          </motion.div>

          <div className="relative w-full flex flex-wrap items-baseline justify-start pl-4 sm:pl-10 md:pl-20 lg:pl-32">
            <motion.span
              custom={0.4}
              initial="hidden"
              animate="visible"
              variants={fadeUpVariants}
              className="font-space font-extrabold text-fyiBlack text-3xl sm:text-5xl md:text-6xl lg:text-[65px] leading-none tracking-tight mr-2 sm:mr-4"
            >
              New
            </motion.span>

            <motion.div
              custom={0.5}
              initial="hidden"
              animate="visible"
              variants={fadeUpVariants}
              className="relative inline-block group"
            >
              <span className="font-space font-extrabold text-fyiBlack text-4xl sm:text-6xl md:text-7xl lg:text-[120px] leading-none pb-2 inline-block">
                Funfact
                <span className="absolute bottom-1 left-0 w-full h-2 sm:h-3 bg-fyiGreen origin-right transform scale-x-0 transition-transform duration-300 ease-out group-hover:scale-x-100" />
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1, y: [0, -6, 0] }}
              transition={{
                opacity: { duration: 0.5, delay: 0.6 },
                scale: { duration: 0.5, delay: 0.6 },
                y: { duration: 2.8, repeat: Infinity, ease: "easeInOut" },
              }}
              className="absolute right-0 sm:right-4 md:right-8 lg:right-12 -bottom-8 sm:-bottom-12 md:-bottom-16 w-24 sm:w-36 md:w-52 lg:w-64 pointer-events-none"
            >
              <div className="absolute bottom-1 sm:bottom-2 left-0 w-20 sm:w-32 md:w-44 h-4 sm:h-6 md:h-7 bg-fyiBlue -z-10" />
              <img
                src={mokiImg}
                alt="FYI Mascot"
                className="w-full h-auto object-contain drop-shadow-md"
              />
            </motion.div>
          </div>

          <motion.div
            custom={0.65}
            initial="hidden"
            animate="visible"
            variants={fadeUpVariants}
            className="mt-10 sm:mt-14 md:mt-16"
          >
            <a href="/discover">
            <button
              type="button"
              
              className="relative px-6 sm:px-8 py-2.5 sm:py-3 bg-fyiRed text-white font-space font-bold text-base sm:text-lg md:text-xl border-2 border-fyiBlack shadow-[4px_4px_0px_0px_color-mix(in_srgb,var(--black)_80%,transparent)]  hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all cursor-pointer"
              >
              Explore Now!
            </button>
              </a>
          </motion.div>
        </div>
      </div>

    </section>
  );
};

export default HeroSection;
