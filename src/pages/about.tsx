import NavbarComp from "../components/navbar";
import HeroImg from "../assets/hero.png";
import Danis from "../assets/danisss.png";
import Opal from "../assets/opal.png";
import Cinem from "../assets/cinema.png";
import AboutUsSection from "../sections/aboutUs";
import Footer from "../sections/footer";

export default function AboutPage() {
  return (
    <>
      <NavbarComp />
      <main className="w-full bg-fyiBlack overflow-x-hidden">
        
        <section className="relative min-h-screen w-full flex flex-col justify-between bg-fyiBlack pt-[102px]">
          <div className="absolute inset-0 z-0">
            <img
              src={HeroImg}
              alt="About Hero"
              className="w-full h-full object-cover"
            />
           </div>

          <div className="relative z-10 flex-1 flex items-center justify-end px-6 sm:px-[96px] py-12">
            <div className="flex flex-col items-end text-right max-w-2xl">
              <div className="bg-fyiGreen px-4 py-1 mb-3">
                <h3 className="font-space font-bold text-3xl lg:text-5xl text-fyiWhite">
                  .Chef
                </h3>
              </div>
              <h4 className="font-space font-light text-white text-3xl sm:text-5xl lg:text-[80px] leading-tight tracking-tight">
                Who Make
              </h4>
              <h1 className="font-space font-light text-white text-4xl sm:text-6xl lg:text-[120px] leading-tight tracking-tight">
                The{" "}
                <span className="text-white font-extrabold underline decoration-fyiYellow">
                  BITES
                </span>
              </h1>
            </div>
          </div>

          <div className="relative z-10 flex justify-between w-full p-0">
            <div className="grid grid-cols-2 w-[90px] h-[90px]">
              <div className="w-[45px] h-[45px] bg-fyiYellow" />
              <div className="w-[45px] h-[45px]" />
              <div className="w-[45px] h-[45px] bg-fyiBlue" />
              <div className="w-[45px] h-[45px] bg-fyiYellow" />
            </div>

            <div className="grid grid-cols-2 w-[90px] h-[90px]">
              <div className="w-[45px] h-[45px]" />
              <div className="w-[45px] h-[45px] bg-fyiYellow" />
              <div className="w-[45px] h-[45px] bg-fyiYellow" />
              <div className="w-[45px] h-[45px] bg-fyiBlue" />
            </div>
          </div>
        </section>

        <section className="bg-grid-pattern-green relative min-h-[60vh] w-full flex flex-col justify-between bg-fyiBlack">
          <div className="relative z-10 flex justify-between w-full p-0">
            <div className="grid grid-cols-2 w-[90px] h-[90px]">
              <div className="w-[45px] h-[45px] bg-fyiYellow" />
            </div>
            <div className="grid grid-cols-2 w-[90px] h-[90px]">
              <div className="w-[45px] h-[45px]" />
              <div className="w-[45px] h-[45px] bg-fyiYellow" />
            </div>
          </div>

          <div className="w-full px-6 sm:px-[100px] my-auto py-8">
            <h1 className="font-space text-4xl sm:text-6xl text-fyiWhite font-extrabold mb-4">
              .About Us
            </h1>
            <p className="text-fyiWhite text-base sm:text-lg max-w-6xl leading-relaxed">
              Welcome to our corner of the internet where curiosity meets
              entertainment. We are dedicated to uncovering the weirdest, most
              fascinating, and mind-blowing facts from science, history, nature,
              and everyday life. Our mission is to make learning addictive,
              effortless, and fun for everyone who loves discovering something
              new every single day.
            </p>
          </div>

          <div className="relative z-10 flex justify-between w-full p-0">
            <div className="grid grid-cols-2 w-[90px] h-[90px]">
              <div className="w-[45px] h-[45px] bg-fyiYellow" />
              <div className="w-[45px] h-[45px]" />
              <div className="w-[45px] h-[45px] bg-fyiBlue" />
              <div className="w-[45px] h-[45px] bg-fyiYellow" />
            </div>

            <div className="grid grid-cols-2 w-[90px] h-[90px]">
              <div className="w-[45px] h-[45px]" />
              <div className="w-[45px] h-[45px] bg-fyiYellow" />
              <div className="w-[45px] h-[45px] bg-fyiYellow" />
              <div className="w-[45px] h-[45px] bg-fyiBlue" />
            </div>
          </div>
        </section>

        <section className="grid grid-cols-1 sm:grid-cols-3 w-full min-h-[40vh] border-y-2 border-fyiBlack">
          <div className="col-span-1 border-r-2 border-fyiBlack">
            <img
              src={Danis}
              alt="Danis"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="col-span-1 border-r-2 border-fyiBlack">
            <img
              src={Opal}
              alt="Opal"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="col-span-1">
            <img
              src={Cinem}
              alt="Cinema"
              className="w-full h-full object-cover"
            />
          </div>
        </section>

        <AboutUsSection />
        <Footer variant="about" />

      </main>
    </>
  );
}