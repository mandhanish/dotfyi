import React from 'react';
import { Link } from 'react-router-dom';

export const NavbarLogo: React.FC = () => {
  return (
    <header className=" top-0 left-0 w-full z-50 px-[96px] py-5 flex items-center justify-between">
      <Link 
        to="/" 
        className="group flex items-center gap-1 "
      >
        <span className="font-space font-extrabold text-3xl sm:text-4xl pointer-events-auto flex items-center gap-6 bg-fyiYellow  px-6 py-2 text-fyiRed tracking-tight border-2 border-fyiBlack">
          .fyi
        </span>
      </Link>
    </header>
  );
};

export default NavbarLogo;