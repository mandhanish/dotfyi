import NavbarComp from "../components/navbar";
import HeroImg from "../assets/homeabout4.png";
import Danis from "../assets/danis3.png";
import Opal from "../assets/opal3.png";
import Cinem from "../assets/cinema3.png";
import AboutUsSection from "../sections/aboutUs";
import Footer from "../sections/footer";

export default function AboutPage() {
  return (
    <>
      <NavbarComp />
      <main className="w-full bg-fyiBlack overflow-x-hidden">
        {/* Hero Section: Kompak di Mobile agar foto tidak terpotong, full di Desktop */}
        <section className="relative min-h-[350px] sm:min-h-[440px] md:min-h-[85vh] lg:min-h-screen w-full flex flex-col justify-between bg-fyiBlack pt-[76px] sm:pt-[92px] lg:pt-[102px] overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img
              src={HeroImg}
              alt="About Hero"
              className="w-full h-full object-cover object-[22%_center] sm:object-left md:object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/15 via-black/30 to-black/60 md:to-black/40" />
          </div>

          <div className="relative z-10 flex-1 flex items-center justify-end px-4 sm:px-10 lg:px-[96px] py-8 sm:py-12">
            <div className="flex flex-col items-end text-right max-w-[60%] sm:max-w-xl lg:max-w-2xl">
              <div className="bg-fyiGreen px-2.5 sm:px-4 py-0.5 sm:py-1 mb-1.5 sm:mb-3 border border-fyiBlack/30">
                <h3 className="font-space font-bold text-lg sm:text-3xl lg:text-5xl text-fyiWhite">
                  .Chef
                </h3>
              </div>
              <h4 className="font-space font-light text-white text-xl sm:text-4xl lg:text-[76px] leading-tight tracking-tight drop-shadow">
                Who Make
              </h4>
              <h1 className="font-space font-light text-white text-2xl sm:text-5xl lg:text-[112px] leading-tight tracking-tight drop-shadow">
                The{" "}
                <span className="text-white font-extrabold underline decoration-fyiYellow decoration-2 sm:decoration-4">
                  BITES
                </span>
              </h1>
            </div>
          </div>

          {/* Pixel Corner Bottom */}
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
        </section>

{/* Section .About Us */}
        <section className="bg-grid-pattern-green relative min-h-[45vh] lg:min-h-[60vh] w-full flex flex-col justify-between">
          {/* Pixel Corner Top: cukup 1 baris biar nyambung pas dengan pixel corner Hero */}
          <div className="relative z-10 flex justify-between w-full p-0 pointer-events-none">
            <div className="grid grid-cols-2 w-[56px] h-[28px] sm:w-[76px] sm:h-[38px] lg:w-[90px] lg:h-[45px]">
              <div className="bg-fyiYellow" />
              <div />
            </div>
            <div className="grid grid-cols-2 w-[56px] h-[28px] sm:w-[76px] sm:h-[38px] lg:w-[90px] lg:h-[45px]">
              <div />
              <div className="bg-fyiYellow" />
            </div>
          </div>

          <div className="w-full px-6 sm:px-12 lg:px-[100px] my-auto py-8 sm:py-12">
            <h1 className="font-space text-3xl sm:text-5xl lg:text-6xl text-fyiWhite font-extrabold mb-4">
              .About Us
            </h1>
            <p className="text-fyiWhite font-sans text-sm sm:text-base lg:text-lg max-w-6xl leading-relaxed text-justify sm:text-left">
              Welcome to our corner of the internet where curiosity meets
              entertainment. We are dedicated to uncovering the weirdest, most
              fascinating, and mind-blowing facts from science, history, nature,
              and everyday life. Our mission is to make learning addictive,
              effortless, and fun for everyone who loves discovering something
              new every single day.
            </p>
          </div>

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
        </section>

        {/* 3 Foto Anggota dengan Label Nama */}
        <section className="grid grid-cols-1 sm:grid-cols-3 w-full border-y-2 border-fyiBlack">
          <div className="relative aspect-[4/3] sm:aspect-auto sm:h-[320px] lg:h-[420px] border-b-2 sm:border-b-0 sm:border-r-2 border-fyiBlack overflow-hidden">
            <img
              src={Danis}
              alt="Danis"
              className="w-full h-full object-cover object-top"
            />
            <span className="absolute bottom-3 left-3 sm:bottom-5 sm:left-5 bg-fyiYellow border-2 border-fyiBlack px-4 sm:px-6 py-1 font-space font-extrabold text-xs sm:text-sm text-fyiRed shadow-[2px_2px_0px_#000000]">
              Danis
            </span>
          </div>

          <div className="relative aspect-[4/3] sm:aspect-auto sm:h-[320px] lg:h-[420px] border-b-2 sm:border-b-0 sm:border-r-2 border-fyiBlack overflow-hidden">
            <img
              src={Opal}
              alt="Naufal"
              className="w-full h-full object-cover object-top"
            />
            <span className="absolute bottom-3 left-3 sm:bottom-5 sm:left-5 bg-fyiYellow border-2 border-fyiBlack px-4 sm:px-6 py-1 font-space font-extrabold text-xs sm:text-sm text-fyiRed shadow-[2px_2px_0px_#000000]">
              Naufal
            </span>
          </div>

          <div className="relative aspect-[4/3] sm:aspect-auto sm:h-[320px] lg:h-[420px] overflow-hidden">
            <img
              src={Cinem}
              alt="Cinema"
              className="w-full h-full object-cover object-top"
            />
            <span className="absolute bottom-3 left-3 sm:bottom-5 sm:left-5 bg-fyiYellow border-2 border-fyiBlack px-4 sm:px-6 py-1 font-space font-extrabold text-xs sm:text-sm text-fyiRed shadow-[2px_2px_0px_#000000]">
              Cinema
            </span>
          </div>
        </section>

        <AboutUsSection />
        <Footer variant="about" />
      </main>
    </>
  );
}