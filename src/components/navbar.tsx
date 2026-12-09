import React, { useState, useEffect, useRef } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import pfp from "../assets/pfp.png";

export default function NavbarComp() {
  const location = useLocation();
  const navigate = useNavigate();

  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(() => {
    return localStorage.getItem("isLoggedIn") === "true";
  });

  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const rightRef = useRef<HTMLDivElement>(null);

  // sync login status + tutup semua menu saat pindah halaman
  useEffect(() => {
    setIsLoggedIn(localStorage.getItem("isLoggedIn") === "true");
    setIsDropdownOpen(false);
    setIsMenuOpen(false);
  }, [location]);

  // klik di luar -> tutup dropdown & burger
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (rightRef.current && !rightRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
        setIsMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Discover", path: "/discover" },
    { name: "Segmented", path: "/segmented" },
    { name: "Forum", path: "/forum" },
    { name: "About", path: "/about" },
  ];

  const handleNavClick = (e: React.MouseEvent, path: string) => {
    if (!isLoggedIn && path !== "/") {
      e.preventDefault();
      navigate("/login");
    }
    setIsMenuOpen(false);
  };

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    setIsLoggedIn(false);
    setIsDropdownOpen(false);
    navigate("/");
  };

  const boxBtn =
    "bg-fyiYellow border-2 border-fyiBlack shadow-[2px_2px_0px_#000000] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all cursor-pointer";

  return (
    <header className="fixed top-0 left-0 w-full z-50 px-4 sm:px-6 md:px-[96px] py-4 md:py-5 flex items-center justify-between pointer-events-none">
      {/* KIRI: logo (mobile) / logo + nav links (desktop) */}
      <nav className="pointer-events-auto flex items-center gap-6 bg-[#FFC567] px-4 md:px-6 py-2">
        <Link
          to="/"
          className="font-space font-black text-fyiRed text-3xl md:text-4xl tracking-tight hover:opacity-90 transition-opacity"
        >
          .fyi
        </Link>

        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={link.name}
                to={link.path}
                onClick={(e) => handleNavClick(e, link.path)}
                className={`font-space font-bold text-sm md:text-base transition-colors ${
                  isActive
                    ? "text-fyiBlack underline decoration-2 underline-offset-4"
                    : "text-fyiRed hover:text-fyiBlack hover:underline"
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </div>
      </nav>

      {/* KANAN */}
      <div className="pointer-events-auto flex items-center gap-2 sm:gap-3 md:gap-4">
        {isLoggedIn && (
          <Link
            to="/write"
            aria-label="Write Funfact"
            className={`flex items-center gap-2 ${boxBtn} px-3 sm:px-4 md:px-5 py-2 h-11 font-space font-bold text-fyiRed text-sm md:text-base`}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="w-4 h-4 text-fyiRed"
            >
              <path d="M21.731 2.269a2.625 2.625 0 0 0-3.712 0l-1.157 1.157 3.712 3.712 1.157-1.157a2.625 2.625 0 0 0 0-3.712ZM19.513 8.199l-3.712-3.712-12.15 12.15a5.25 5.25 0 0 0-1.32 2.214l-.8 2.685a.75.75 0 0 0 .933.933l2.685-.8a5.25 5.25 0 0 0 2.214-1.32L19.513 8.2Z" />
            </svg>
            {/* teks disembunyikan di layar kecil */}
            <span className="hidden sm:inline">Write Funfact</span>
          </Link>
        )}

        {/* wrapper profile + burger (dipakai untuk deteksi klik di luar) */}
        <div className="relative flex items-center gap-2 sm:gap-3" ref={rightRef}>
          {isLoggedIn ? (
            <button
              type="button"
              aria-label="Profile menu"
              onClick={() => {
                setIsDropdownOpen(!isDropdownOpen);
                setIsMenuOpen(false);
              }}
              className={`w-11 h-11 ${boxBtn} overflow-hidden flex items-center justify-center`}
            >
              <img src={pfp} alt="User Profile" className="w-full h-full object-cover" />
            </button>
          ) : (
            <Link
              to="/login"
              className="h-11 flex items-center px-4 md:px-6 bg-fyiRed border-2 border-fyiBlack text-fyiWhite font-space font-bold text-sm md:text-base shadow-[2px_2px_0px_#000000] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all cursor-pointer"
            >
              Login
            </Link>
          )}

          {/* BURGER (hanya mobile) */}
          <button
            type="button"
            aria-label="Toggle navigation"
            aria-expanded={isMenuOpen}
            onClick={() => {
              setIsMenuOpen(!isMenuOpen);
              setIsDropdownOpen(false);
            }}
            className={`md:hidden w-11 h-11 ${boxBtn} flex items-center justify-center text-fyiRed`}
          >
            {isMenuOpen ? (
              <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="square">
                <path d="M5 5l14 14M19 5L5 19" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="square">
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            )}
          </button>

          {/* PANEL NAV LINKS (mobile) */}
          {isMenuOpen && (
            <div className="md:hidden absolute right-0 top-full mt-2 w-48 bg-fyiYellow border-2 border-fyiBlack shadow-[4px_4px_0px_#000000] flex flex-col z-50">
              {navLinks.map((link, i) => {
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.name}
                    to={link.path}
                    onClick={(e) => handleNavClick(e, link.path)}
                    className={`px-4 py-3 font-space font-bold text-base transition-colors hover:bg-fyiRed hover:text-white ${
                      i !== navLinks.length - 1 ? "border-b-2 border-fyiBlack" : ""
                    } ${isActive ? "text-fyiBlack underline decoration-2 underline-offset-4" : "text-fyiRed"}`}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </div>
          )}

          {/* DROPDOWN PROFILE */}
          {isLoggedIn && isDropdownOpen && (
            <div className="absolute right-0 top-full mt-2 w-44 bg-fyiYellow border-2 border-fyiBlack shadow-[4px_4px_0px_#000000] flex flex-col z-50">
              <Link
                to="/profile"
                onClick={() => setIsDropdownOpen(false)}
                className="px-4 py-3 font-space font-bold text-base text-fyiRed border-b-2 border-fyiBlack hover:bg-fyiRed hover:text-white transition-colors"
              >
                Profile
              </Link>

              <button
                type="button"
                onClick={handleLogout}
                className="text-left px-4 py-3 font-space font-bold text-base text-fyiRed hover:bg-fyiRed hover:text-white transition-colors cursor-pointer"
              >
                Log Out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}