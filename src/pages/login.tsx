import { useState } from "react";
import NavbarLogo from "../components/navbarlogo";
import { useNavigate } from "react-router-dom";
import MokiSleep from "../assets/mokiSleep.svg";
import { supabase } from "../lib/supabase";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      alert("Email dan password wajib diisi!");
      return;
    }

    setLoading(true);
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    setLoading(false);

    if (error || !data.user) {
      alert("Login gagal: Akun tidak ditemukan atau password salah.");
      return;
    }

    const { data: profile } = await supabase
      .from("profiles")
      .select("username")
      .eq("id", data.user.id)
      .single();

    localStorage.setItem("isLoggedIn", "true");
    localStorage.setItem("userId", data.user.id);
    localStorage.setItem("username", profile?.username || "@user");
    navigate("/discover");
  };

  return (
    <div className="relative min-h-screen w-full bg-grid-pattern flex flex-col overflow-x-hidden">
      <NavbarLogo />

      <div className="flex-1 flex items-start lg:items-center justify-center px-5 sm:px-10 lg:px-[96px] pt-12 sm:pt-14 lg:pt-20 pb-12">
        <div className="w-full max-w-6xl flex flex-col lg:grid lg:grid-cols-12 gap-5 items-stretch">
          {/* Form Login: Bawah di Mobile, Kiri di Desktop */}
          <form
            onSubmit={handleLogin}
            className="order-2 lg:order-1 bg-fyiGreen border-2 border-fyiBlack shadow-[3px_3px_0px_#000000] lg:col-span-8 px-5 sm:px-8 py-8 sm:py-10 flex flex-col gap-3.5 justify-center"
          >
            <input
              type="email"
              required
              placeholder="Email..."
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-white text-fyiBlack font-sans font-medium px-4 py-3 border-2 border-fyiBlack placeholder-fyiBlack/40 outline-none"
            />
            <input
              type="password"
              required
              placeholder="Password..."
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-white text-fyiBlack font-sans font-medium px-4 py-3 border-2 border-fyiBlack placeholder-fyiBlack/40 outline-none"
            />
            <div className="mt-2">
              <button
                type="submit"
                disabled={loading}
                className="bg-fyiYellow border-2 border-fyiBlack px-6 py-2.5 sm:py-3 font-space font-extrabold text-base sm:text-lg text-fyiRed shadow-[3px_3px_0px_#000000] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all cursor-pointer"
              >
                {loading ? "Loading..." : "Login"}
              </button>
            </div>
            <div className="flex flex-wrap gap-1 text-sm sm:text-base mt-1">
              <p className="font-sans text-fyiWhite">
                Doesn't have any account?
              </p>
              <a
                href="/signup"
                className="text-fyiYellow font-sans font-semibold underline hover:text-fyiBlack transition-all cursor-pointer"
              >
                Sign up here!
              </a>
            </div>
          </form>

          {/* Kartu Welcome: Atas di Mobile, Kanan di Desktop */}
          <div className="order-1 lg:order-2 relative bg-fyiYellow lg:col-span-4 min-h-[76px] sm:min-h-[92px] lg:min-h-[340px] border-2 border-fyiBlack shadow-[3px_3px_0px_#000000] flex items-center lg:items-center justify-start lg:justify-center px-4 sm:px-6 lg:px-5 py-4 lg:pt-24 lg:pb-8">
            <h1 className="relative z-20 font-extrabold text-2xl sm:text-4xl lg:text-6xl font-space text-left lg:text-center lg:bottom-8 text-fyiRed leading-tight pr-24 sm:pr-32 lg:pr-0">
              Welcome Again!
            </h1>

            {/* Moki nangkring pas di border atas kotak kuning (mobile & desktop) */}
            <div className="absolute -top-16 sm:-top-14 lg:-top-44 right-2 sm:right-4 lg:right-3 z-10 pointer-events-none select-none">
              <img
                src={MokiSleep}
                alt="Moki Sleeping"
                className="w-32 sm:w-40 lg:w-[28rem] h-auto object-contain drop-shadow-md transition-all duration-200"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}