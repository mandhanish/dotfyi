import { Link } from "react-router-dom";

export default function NavbarLogo() {
  return (
    <header className="w-full px-5 sm:px-10 lg:px-[96px] pt-6 sm:pt-8 flex items-center justify-start">
      <Link
        to="/"
        className="bg-fyiYellow px-5 py-2 border-2 border-fyiBlack shadow-[2px_2px_0px_#000000] font-space font-black text-fyiRed text-2xl sm:text-3xl tracking-tight hover:opacity-90 transition-opacity"
      >
        .fyi
      </Link>
    </header>
  );
}