import { useNavigate } from "react-router-dom";
import NavbarLogo from "../components/navbarlogo";
import pfp from "../assets/pfp.png";

export default function ProfilePage() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    navigate("/login");
  };

  return (
    <>
      <div className="relative min-h-screen w-full bg-grid-pattern-red flex flex-col pb-12">
        <NavbarLogo />

        <div className="grid grid-cols-12 gap-6 px-6 md:px-[96px]  flex-1">
          <div className="col-span-2 md:col-span-2 flex flex-col justify-between py-4">
            <div className="flex flex-col gap-3 items-start">
              <button
                type="button"
                className="w-full bg-fyiYellow text-fyiRed font-space font-bold text-lg md:text-[16px] px-3 py-2.5 flex items-center gap-2 border-2 border-fyiBlack shadow-[3px_3px_0px_#000000]"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                </svg>
                <span>Profile</span>
              </button>

              <button
                type="button"
                className="w-full text-fyiYellow hover:text-white font-space font-bold text-lg md:text-lg px-4 py-2 flex items-center gap-3 transition-colors cursor-pointer"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z" />
                </svg>
                <span>Edit Profile</span>
              </button>

              <button
                type="button"
                className="w-full text-fyiYellow hover:text-white font-space font-bold text-lg md:text-[16px] px-4 py-2 flex items-center gap-3 transition-colors cursor-pointer"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 14H4V8h16v10z" />
                </svg>
                <span>Bites Posted</span>
              </button>

              <button
                type="button"
                className="w-full text-fyiYellow hover:text-white font-space font-bold text-lg md:text-lg px-4 py-2 flex items-center gap-3 transition-colors cursor-pointer"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                </svg>
                <span>Liked</span>
              </button>

              <button
                type="button"
                className="w-full text-fyiYellow hover:text-white font-space font-bold text-lg md:text-lg px-4 py-2 flex items-center gap-3 transition-colors cursor-pointer"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M17 3H7c-1.1 0-1.99.9-1.99 2L5 21l7-3 7 3V5c0-1.1-.9-2-2-2z" />
                </svg>
                <span>Saved</span>
              </button>
            </div>

            <button
              type="button"
              onClick={handleLogout}
              className="w-full text-fyiYellow hover:text-white font-space font-bold text-lg md:text-lg px-4 py-2 flex items-center gap-3 transition-colors cursor-pointer mt-8"
            >
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M10.09 15.59L11.5 17l5-5-5-5-1.41 1.41L12.67 11H3v2h9.67l-2.58 2.59zM19 3H5c-1.11 0-2 .9-2 2v4h2V5h14v14H5v-4H3v4c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2z" />
              </svg>
              <span>Log Out</span>
            </button>
          </div>

          <div className="col-span-9 md:col-span-10 bg-fyiWhite border-2 border-fyiBlack shadow-[4px_4px_0px_#000000] flex flex-col justify-between overflow-hidden">
            <div className="bg-fyiYellow px-6 py-4 font-space font-extrabold text-fyiRed text-3xl md:text-4xl border-b-2 border-fyiBlack">
              FunFolks Profile
            </div>

            <div className="p-6 md:p-8 grid grid-cols-12 gap-6 items-start">
              <div className="col-span-4 bg-fyiRed border-2 border-fyiBlack aspect-square overflow-hidden shadow-[3px_3px_0px_#000000]">
                <img
                  src={pfp}
                  alt="Profile"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="col-span-5 text-fyiRed flex flex-col justify-between h-full">
                <div>
                  <h1 className="text-3xl md:text-4xl font-space font-extrabold leading-tight">
                    Cinema The Think
                  </h1>
                  <p className="text-lg md:text-lg font-sans text-fyiRed/80 mb-6">
                    @cinemathethink
                  </p>
                  <p className="text-base md:text-lg font-sans leading-relaxed">
                    "Sci-fi geek & history buff. Always digging for strange
                    cosmic facts and quirky world history. Let’s talk trivia!"
                  </p>
                </div>
              </div>

              <div className="col-span-3 flex flex-col gap-3">
                <div className="bg-fyiRed p-3 border-2 border-fyiBlack shadow-[2px_2px_0px_#000000] flex items-center justify-center text-fyiYellow font-space gap-2">
                  <span className="text-3xl font-extrabold text-fyiYellow">
                    42
                  </span>
                  <span className="text-xl font-bold">Bites</span>
                </div>
                <div className="bg-fyiRed p-3 border-2 border-fyiBlack shadow-[2px_2px_0px_#000000] flex items-center justify-center text-fyiYellow font-space gap-2">
                  <span className="text-3xl font-extrabold text-fyiYellow">
                    12k
                  </span>
                  <span className="text-xl font-bold">Likes</span>
                </div>
                <div className="bg-fyiRed p-3 border-2 border-fyiBlack shadow-[2px_2px_0px_#000000] flex items-center justify-center text-fyiYellow font-space gap-2">
                  <span className="text-3xl font-extrabold text-fyiYellow">
                    15
                  </span>
                  <span className="text-xl font-bold">Forums</span>
                </div>
              </div>
            </div>

            <div className="bg-fyiYellow p-6 border-t-2 border-fyiBlack flex-1 min-h-[140px]">
              <div className="flex justify-between items-center mb-3">
                <h3 className="font-space font-extrabold text-xl text-fyiRed">
                  Recent Activity
                </h3>
                <a
                  href="/discover"
                  className="font-space font-bold text-sm text-fyiRed hover:underline"
                >
                  show more &gt;
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
