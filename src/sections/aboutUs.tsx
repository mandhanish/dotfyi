import danis2 from "../assets/danis2.png";
import cinem2 from "../assets/cinema2.png";
import opal2 from "../assets/opal2.png";

export default function AboutUsSection() {
  return (
    <div className="bg-grid-pattern-green w-full min-h-screen flex flex-col justify-between">
      <div className="relative z-10 flex justify-between w-full p-0">
        <div className="grid grid-cols-2 w-[90px] h-[90px]">
          <div className="w-[45px] h-[45px] bg-fyiBlue" />
          <div className="w-[45px] h-[45px] bg-fyiYellow" />
          <div className="w-[45px] h-[45px] bg-fyiYellow" />
          <div className="w-[45px] h-[45px]" />
        </div>

        <div className="grid grid-cols-2 w-[90px] h-[90px]">
          <div className="w-[45px] h-[45px] bg-fyiYellow" />
          <div className="w-[45px] h-[45px] bg-fyiBlue" />
          <div className="w-[45px] h-[45px]" />
          <div className="w-[45px] h-[45px] bg-fyiYellow" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 px-6 sm:px-[100px] py-12 my-auto">
        <div className="lg:col-span-7 grid grid-cols-7 gap-6">
          <div className="col-span-4 bg-fyiRed border-2 border-fyiBlack shadow-[4px_4px_0px_#000000]">
            <img
              src={danis2}
              alt="Danis Profile"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="col-span-3 grid grid-rows-6 gap-6">
            <div className="row-span-2 bg-fyiBlue border-2 border-fyiBlack shadow-[2px_2px_0px_#000000]">
              <img
                src={cinem2}
                alt="Cinema Profile"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="row-span-4 bg-fyiBlue border-2 border-fyiBlack shadow-[2px_2px_0px_#000000]">
              <img
                src={opal2}
                alt="Opal Profile"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 text-fyiWhite font-space flex flex-col justify-center gap-4">
          <h2 className="text-5xl sm:text-7xl font-extrabold text-fyiWhite mb-2">
            .The Team
          </h2>
          <p className="text-base sm:text-xl text-justify leading-relaxed">
            Behind every mind-boggling fact is a group of curious minds fueled
            by endless research and caffeine. We dig deep through mountains of
            trivia to bring you bite-sized, jaw-dropping stories that spark
            conversations and ignite imagination. Meet the passionate creators
            dedicated to making your daily scroll a whole lot more
            interesting.
          </p>
        </div>
      </div>

      <div className="h-4" />
    </div>
  );
}