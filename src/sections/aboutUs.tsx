import danis2 from "../assets/danis2.png";
import cinem2 from "../assets/cinema2.png";
import opal2 from "../assets/opal2.png";
// Sesuaikan path foto mentor di bawah ini jika nama filenya berbeda di folder assets
import mentor1 from "../assets/paagus.png";
import mentor2 from "../assets/irfan.png";

const PixelCornersTop = () => (
  <div className="relative z-10 flex justify-between w-full p-0 pointer-events-none">
    <div className="grid grid-cols-2 w-[56px] h-[56px] sm:w-[76px] sm:h-[76px] lg:w-[90px] lg:h-[90px]">
      <div className="bg-fyiBlue" />
      <div className="bg-fyiYellow" />
      <div className="bg-fyiYellow" />
      <div />
    </div>

    <div className="grid grid-cols-2 w-[56px] h-[56px] sm:w-[76px] sm:h-[76px] lg:w-[90px] lg:h-[90px]">
      <div className="bg-fyiYellow" />
      <div className="bg-fyiBlue" />
      <div />
      <div className="bg-fyiYellow" />
    </div>
  </div>
);

const PixelCornersBottom = () => (
  <div className="relative z-10 flex justify-between w-full p-0 pointer-events-none">
    <div className="grid grid-cols-2 w-[56px] h-[56px] sm:w-[76px] sm:h-[76px] lg:w-[90px] lg:h-[90px]">
      <div className="bg-fyiYellow" />
      <div />
      <div className="bg-fyiBlue" />
      <div className="bg-fyiYellow" />
    </div>

    <div className="grid grid-cols-2 w-[56px] h-[56px] sm:w-[76px] sm:h-[76px] lg:w-[90px] lg:h-[90px]">
      <div />
      <div className="bg-fyiYellow" />
      <div className="bg-fyiYellow" />
      <div className="bg-fyiBlue" />
    </div>
  </div>
);

export default function AboutUsSection() {
  return (
    <div className="bg-grid-pattern-green w-full flex flex-col">
      {/* SECTION 1: .The Team */}
      <section className="w-full flex flex-col justify-between">
        <PixelCornersTop />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 px-6 sm:px-12 lg:px-[100px] py-8 lg:py-12 my-auto items-center">
          {/* Kolase Foto Team */}
          <div className="lg:col-span-7 grid grid-cols-12 gap-3 sm:gap-5">
            <div className="relative col-span-6 sm:col-span-7 bg-fyiRed border-2 border-fyiBlack shadow-[4px_4px_0px_#000000] overflow-hidden min-h-[260px] sm:min-h-[380px]">
              <img
                src={danis2}
                alt="Danis - The Front-End Dev"
                className="w-full h-full object-cover"
              />
              <span className="absolute bottom-2.5 left-2.5 sm:bottom-4 sm:left-4 bg-fyiYellow border-2 border-fyiBlack px-2.5 sm:px-4 py-1 font-space font-extrabold text-[10px] sm:text-xs text-fyiRed shadow-[2px_2px_0px_#000000]">
                The Front-End Dev
              </span>
            </div>

            <div className="col-span-6 sm:col-span-5 grid grid-rows-12 gap-3 sm:gap-5">
              <div className="relative row-span-5 bg-fyiBlue border-2 border-fyiBlack shadow-[3px_3px_0px_#000000] overflow-hidden min-h-[110px] sm:min-h-[150px]">
                <img
                  src={cinem2}
                  alt="Cinema - The Designer"
                  className="w-full h-full object-cover"
                />
                <span className="absolute bottom-2 left-2 sm:bottom-3 sm:left-3 bg-fyiYellow border-2 border-fyiBlack px-2.5 sm:px-3.5 py-0.5 sm:py-1 font-space font-extrabold text-[10px] sm:text-xs text-fyiRed shadow-[2px_2px_0px_#000000]">
                  The Designer
                </span>
              </div>

              <div className="relative row-span-7 bg-fyiBlue border-2 border-fyiBlack shadow-[3px_3px_0px_#000000] overflow-hidden min-h-[140px] sm:min-h-[210px]">
                <img
                  src={opal2}
                  alt="Naufal - The Back-End Dev"
                  className="w-full h-full object-cover"
                />
                <span className="absolute bottom-2 left-2 sm:bottom-3 sm:left-3 bg-fyiYellow border-2 border-fyiBlack px-2.5 sm:px-3.5 py-0.5 sm:py-1 font-space font-extrabold text-[10px] sm:text-xs text-fyiRed shadow-[2px_2px_0px_#000000]">
                  The Back-End Dev
                </span>
              </div>
            </div>
          </div>

          {/* Teks .The Team */}
          <div className="lg:col-span-5 text-fyiWhite flex flex-col justify-center gap-3 sm:gap-4">
            <h2 className="font-space text-4xl sm:text-6xl lg:text-7xl font-extrabold text-fyiWhite leading-none">
              .The Team
            </h2>
            <p className="font-sans text-sm sm:text-base lg:text-lg text-justify leading-relaxed">
              Behind every mind-boggling fact is a group of curious minds fueled
              by endless research and caffeine. We dig deep through mountains of
              trivia to bring you bite-sized, jaw-dropping stories that spark
              conversations and ignite imagination. Meet the passionate creators
              dedicated to making your daily scroll a whole lot more
              interesting.
            </p>
          </div>
        </div>

        <PixelCornersBottom />
      </section>

      {/* SECTION 2: .The Mentor */}
      <section className="w-full flex flex-col justify-between">
        <PixelCornersTop />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 px-6 sm:px-12 lg:px-[100px] py-8 lg:py-12 my-auto items-center">
          {/* 2 Foto Mentor */}
          <div className="lg:col-span-7 grid grid-cols-2 gap-3 sm:gap-5">
            <div className="relative bg-fyiRed border-2 border-fyiBlack shadow-[4px_4px_0px_#000000] aspect-[3/4] overflow-hidden">
              <img
                src={mentor1}
                alt="Agus Juhana, S.Pd., M.T"
                className="w-full h-full object-cover object-top"
              />
              <span className="absolute bottom-2.5 inset-x-2.5 sm:bottom-4 sm:inset-x-4 text-center bg-fyiYellow border-2 border-fyiBlack px-2 py-1 font-space font-extrabold text-[9px] sm:text-xs text-fyiRed shadow-[2px_2px_0px_#000000] truncate">
                Agus Juhana, S.Pd., M.T
              </span>
            </div>

            <div className="relative bg-fyiWhite border-2 border-fyiBlack shadow-[4px_4px_0px_#000000] aspect-[3/4] overflow-hidden">
              <img
                src={mentor2}
                alt="M. Irfan Hidayat, S.Pd."
                className="w-full h-full object-cover object-top"
              />
              <span className="absolute bottom-2.5 inset-x-2.5 sm:bottom-4 sm:inset-x-4 text-center bg-fyiYellow border-2 border-fyiBlack px-2 py-1 font-space font-extrabold text-[9px] sm:text-xs text-fyiRed shadow-[2px_2px_0px_#000000] truncate">
                M. Irfan Hidayat, S.Pd.
              </span>
            </div>
          </div>

          {/* Teks .The Mentor */}
          <div className="lg:col-span-5 text-fyiWhite flex flex-col justify-center gap-3 sm:gap-4">
            <h2 className="font-space text-4xl sm:text-6xl lg:text-7xl font-extrabold text-fyiWhite leading-none">
              .The Mentor
            </h2>
            <p className="font-sans text-sm sm:text-base lg:text-lg text-justify leading-relaxed">
              Every fresh perspective starts with experienced guidance and
              thoughtful inquiry. Our mentors dive deep into their craft to
              share practical, bite-sized wisdom that sparks conversation and
              empowers new ideas. Meet the dedicated mentors here to guide,
              challenge, and inspire your growth.
            </p>
          </div>
        </div>

        <PixelCornersBottom />
      </section>

      {/* SECTION 3: .Our Mission */}
      <section className="w-full flex flex-col justify-between">
        <PixelCornersTop />

        <div className="px-6 sm:px-12 lg:px-[100px] py-10 lg:py-16 my-auto flex flex-col items-center">
          <h2 className="font-space text-4xl sm:text-6xl lg:text-7xl font-extrabold text-fyiWhite text-center mb-8 sm:mb-12">
            .Our Mission
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-7 w-full max-w-6xl">
            {/* Card 1 */}
            <div className="bg-fyiBlue p-2.5 sm:p-3 border-2 border-fyiBlack shadow-[4px_4px_0px_#000000] flex flex-col">
              <div className="bg-fyiWhite border-2 border-fyiBlack p-5 sm:p-6 flex-1 flex flex-col justify-center">
                <h3 className="font-space font-extrabold text-lg sm:text-xl text-fyiBlack mb-2.5">
                  Edutainment
                </h3>
                <p className="font-sans text-xs sm:text-sm text-fyiBlack/90 leading-relaxed">
                  To make learning new things a fun, effortless, and daily habit
                  that is accessible to everyone without feeling boring.
                </p>
              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-fyiRed p-2.5 sm:p-3 border-2 border-fyiBlack shadow-[4px_4px_0px_#000000] flex flex-col">
              <div className="bg-fyiWhite border-2 border-fyiBlack p-5 sm:p-6 flex-1 flex flex-col justify-center">
                <h3 className="font-space font-extrabold text-lg sm:text-xl text-fyiBlack mb-2.5">
                  Curiosity Catalyst
                </h3>
                <p className="font-sans text-xs sm:text-sm text-fyiBlack/90 leading-relaxed">
                  To reignite a sense of wonder and curiosity about the world
                  around us through astonishing, lesser-known facts.
                </p>
              </div>
            </div>

            {/* Card 3 */}
            <div className="bg-fyiYellow p-2.5 sm:p-3 border-2 border-fyiBlack shadow-[4px_4px_0px_#000000] flex flex-col">
              <div className="bg-fyiWhite border-2 border-fyiBlack p-5 sm:p-6 flex-1 flex flex-col justify-center">
                <h3 className="font-space font-extrabold text-lg sm:text-xl text-fyiBlack mb-2.5">
                  Social Icebreaker
                </h3>
                <p className="font-sans text-xs sm:text-sm text-fyiBlack/90 leading-relaxed">
                  To be the ultimate source of daily conversation starters,
                  equipping readers with unique knowledge to break the ice and
                  spark engaging social interactions.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}