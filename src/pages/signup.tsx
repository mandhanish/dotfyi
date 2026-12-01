import NavbarLogo from "../components/navbarlogo";
import { useNavigate } from "react-router-dom";
import MokiSleep from "../assets/mokiSleep.svg";

export default function SignUp() {
   const navigate = useNavigate();
  
    const handleLogin = (e: React.MouseEvent) => {
      e.preventDefault();
      localStorage.setItem("isLoggedIn", "true");
      navigate("/");
    };
  return (
    <>
      <div className="relative min-h-screen w-full bg-grid-pattern flex flex-col overflow-x-hidden">
        <NavbarLogo />
        <div className="grid grid-cols-12 gap-4 px-[96px] my-8 justify-center">
          <div className="bg-fyiGreen border-2 border-fyiBlack shadow-[3px_3px_0px_#000000] col-span-8 px-6 py-10 flex flex-col gap-3 justify-center">
            <div>
              <input
                type="email"
                placeholder="Email..."
                className="w-full bg-white text-fyiBlack font-sans font-medium px-4 py-3 placeholder-fyiBlack/40 "
              />
            </div>
            <div className="">
              <input
                type="text"
                placeholder="Username"
                className="w-full bg-white text-fyiBlack font-sans font-medium px-4 py-3 placeholder-fyiBlack/40"
              />
            </div>
            <div className="">
              <input
                type="password"
                placeholder="Password..."
                className="w-full bg-white text-fyiBlack font-sans font-medium px-4 py-3 placeholder-fyiBlack/40"
              />
            </div>
            <div className="">
              <input
                type="password"
                placeholder="Confirm Password..."
                className="w-full bg-white text-fyiBlack font-sans font-medium px-4 py-3 placeholder-fyiBlack/40"
              />
            </div>

            <div className="mt-6">
              <button
                onClick={handleLogin}
                className="bg-fyiYellow border-2 border-fyiBlack px-6 py-3 font-space font-extrabold text-lg text-fyiRed shadow-[3px_3px_0px_#000000] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all cursor-pointer"
              >
                Sign Up
              </button>
            </div>
            <div className="flex gap-1">
              <p className="font-sans text-fyiWhite">
                Already have an account?
              </p>
              <a
                href="/login"
                className="text-fyiYellow font-sans font-semibold underline hover:text-fyiBlack hover:shadow-none transition-all cursor-pointer"
              >
                Login here!
              </a>
            </div>
          </div>
          <div className="bg-fyiYellow col-span-4 h-[302px] border-2 border-fyiBlack  shadow-[3px_3px_0px_#000000]">
            <div className="px-3 py-8 font-extrabold text-5xl font-space text-center text-fyiRed ">
              <h1>Join Bites</h1>
            </div>
            <div className="absolute bottom-4 right-4 z-10 pointer-events-none select-none">
              <img
                src={MokiSleep}
                alt="Moki Sleeping"
                className="w-[34rem] h-auto object-contain drop-shadow-md"
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
