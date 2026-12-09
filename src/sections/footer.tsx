import { Link } from "react-router-dom";
import MokiSleep from "../assets/mokiSleep.svg";

interface FooterProps {
  variant?: "home" | "about" | "green";
  className?: string;
}

export default function Footer({
  variant = "home",
  className = "",
}: FooterProps) {
  const bgPatternClass =
    variant === "about" || variant === "green"
      ? "bg-grid-pattern-green"
      : "bg-grid-pattern";

  return (
    <footer
      className={`relative w-full ${bgPatternClass} pt-24 sm:pt-28 md:pt-36 overflow-visible ${className}`}
    >
      <div className="relative w-full border-y-2 border-fyiBlack bg-fyiRed min-h-[480px] flex flex-col justify-between items-center py-16 px-6">
        {/* Moki nangkring pas di border atas footer merah */}
        <div className="absolute -top-20 sm:-top-28 md:-top-36 lg:-top-44 right-3 sm:right-6 md:right-[4%] z-10 pointer-events-none select-none">
          <img
            src={MokiSleep}
            alt="Moki Sleeping"
            className="w-40 sm:w-52 md:w-72 lg:w-96 h-auto object-contain drop-shadow-md transition-all duration-200"
          />
        </div>

        <div className="bg-fyiYellow px-6 py-2 flex items-center justify-center border-2 border-fyiBlack shadow-[2px_2px_0px_#000000]">
          <Link
            to="/"
            className="font-space font-black text-fyiRed text-3xl md:text-4xl tracking-tight hover:opacity-90 transition-opacity"
          >
            .fyi
          </Link>
        </div>

        <h2 className="font-space font-extrabold text-3xl md:text-5xl text-fyiYellow tracking-tight text-center my-4">
          FEED YOUR INTELLECT
        </h2>

        <div className="font-space font-bold flex flex-wrap justify-center gap-6 sm:gap-8 md:gap-12 text-fyiYellow text-base md:text-lg">
          <Link to="/home" className="hover:opacity-80 transition-opacity">
            Home
          </Link>
          <Link to="/discover" className="hover:opacity-80 transition-opacity">
            Discover
          </Link>
          <Link to="/segmented" className="hover:opacity-80 transition-opacity">
            Segmented
          </Link>
          <Link to="/forum" className="hover:opacity-80 transition-opacity">
            Forum
          </Link>
          <Link to="/about" className="hover:opacity-80 transition-opacity">
            About
          </Link>
        </div>

        <div className="font-space font-medium text-fyiYellow text-sm opacity-90 mt-8">
          <h4>Copyright @dotfyi 2026</h4>
        </div>
      </div>
    </footer>
  );
}