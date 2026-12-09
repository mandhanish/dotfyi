import React, { useRef } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useScroll,
  type Variants,
} from "framer-motion";
import FloatingBlocks from "../components/floatingblock";
import mokiWebm from "../assets/FYI_4.webm";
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
      {/* FloatingBlocks di layer atas background, tidak memblokir klik */}
      <div className="pointer-events-none absolute inset-0 z-[1] overflow-hidden">
        <FloatingBlocks
          springX={springX}
          springY={springY}
          scrollYProgress={scrollYProgress}
        />
      </div>

      <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 sm:px-6 md:px-12 pt-22 lg:pt-32 pb-16">
        <div className="w-full max-w-6xl flex flex-col items-center select-none">
          {/* .Let's */}
          <motion.div
            custom={0.1}
            initial="hidden"
            animate="visible"
            variants={fadeUpVariants}
            className="w-full flex justify-center md:justify-start md:pl-12 lg:pl-20"
          >
            <h1 className="font-space font-extrabold text-fyiBlack text-5xl sm:text-6xl md:text-7xl lg:text-[84px] leading-none tracking-tight">
              .Let’s
            </h1>
          </motion.div>

          {/* Discover */}
          <motion.div
            custom={0.25}
            initial="hidden"
            animate="visible"
            variants={fadeUpVariants}
            className="relative my-3 sm:my-4 md:my-5 group"
          >
            <div className="bg-[#FFC567] px-6 sm:px-10 md:px-14 py-2.5 md:py-4 transition-transform duration-200 group-hover:scale-[1.02]">
              <span className="relative font-space font-extrabold text-6xl sm:text-8xl md:text-9xl lg:text-[156px] leading-none tracking-tight pb-1 inline-block">
                <ScrambleText
                  text="Discover"
                  scrambleColorClass="text-[#FF5A47]"
                  delay={250}
                  charSpeed={40}
                />

                <span className="absolute bottom-0 left-0 w-full h-1.5 sm:h-2.5 bg-fyiBlack origin-left transform scale-x-0 transition-transform duration-300 ease-out group-hover:scale-x-100" />
              </span>
            </div>
          </motion.div>

          {/* New Funfact + Moki WebM */}
          <div className="relative w-full flex flex-col md:flex-row items-center md:items-baseline justify-center md:justify-start md:pl-16 lg:pl-28">
            <div className="flex flex-wrap items-baseline justify-center md:justify-start">
              <motion.span
                custom={0.4}
                initial="hidden"
                animate="visible"
                variants={fadeUpVariants}
                className="font-space font-extrabold text-fyiBlack text-3xl sm:text-5xl md:text-6xl lg:text-[74px] leading-none tracking-tight mr-2.5 sm:mr-4"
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
                <span className="font-space font-extrabold text-fyiBlack text-5xl sm:text-7xl md:text-8xl lg:text-[134px] leading-none pb-2 inline-block">
                  Funfact
                  <span className="absolute bottom-1 left-0 w-full h-2.5 sm:h-3.5 bg-fyiGreen origin-right transform scale-x-0 transition-transform duration-300 ease-out group-hover:scale-x-100" />
                </span>
              </motion.div>
            </div>

            {/* Moki WebM + Pijakan Biru */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                opacity: { duration: 0.5, delay: 0.6 },
                scale: { duration: 0.5, delay: 0.6 },
              }}
              className="relative mt-5 md:mt-0 md:absolute md:right-4 lg:right-8 md:-bottom-16 w-52 sm:w-60 md:w-56 lg:w-72 pointer-events-none flex justify-center"
            >
              <div className="absolute bottom-1 sm:bottom-2 left-1/2 -translate-x-1/2 md:left-0 md:translate-x-0 w-40 sm:w-48 md:w-48 h-6 sm:h-7 md:h-8 bg-fyiBlue -z-10" />
              <video
                src={mokiWebm}
                poster={mokiImg}
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-auto object-contain drop-shadow-md -scale-x-100"
              />
            </motion.div>
          </div>

          {/* Tombol Explore Now! */}
          <motion.div
            custom={0.65}
            initial="hidden"
            animate="visible"
            variants={fadeUpVariants}
            className="mt-7 sm:mt-11 md:mt-16"
          >
            <a href="/discover">
              <button
                type="button"
                className="relative mt-6 lg:-mt-2 px-7 sm:px-9 py-3 sm:py-3.5 bg-fyiRed text-white font-space font-bold text-lg sm:text-xl md:text-2xl border-2 border-fyiBlack shadow-[4px_4px_0px_0px_color-mix(in_srgb,var(--black)_80%,transparent)] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all cursor-pointer"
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
