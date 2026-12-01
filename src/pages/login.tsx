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
      <div className="grid grid-cols-12 gap-4 px-[96px] my-8 justify-center">
        <form
          onSubmit={handleLogin}
          className="bg-fyiGreen border-2 border-fyiBlack shadow-[3px_3px_0px_#000000] col-span-8 px-6 py-10 flex flex-col gap-3 justify-center"
        >
          <input
            type="email"
            required
            placeholder="Email..."
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full bg-white text-fyiBlack font-sans font-medium px-4 py-3 placeholder-fyiBlack/40"
          />
          <input
            type="password"
            required
            placeholder="Password..."
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full bg-white text-fyiBlack font-sans font-medium px-4 py-3 placeholder-fyiBlack/40"
          />
          <div className="mt-2">
            <button
              type="submit"
              disabled={loading}
              className="bg-fyiYellow border-2 border-fyiBlack px-6 py-3 font-space font-extrabold text-lg text-fyiRed shadow-[3px_3px_0px_#000000] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all cursor-pointer"
            >
              {loading ? "Loading..." : "Login"}
            </button>
          </div>
          <div className="flex gap-1">
            <p className="font-sans text-fyiWhite">Doesn't have any account?</p>
            <a
              href="/signup"
              className="text-fyiYellow font-sans font-semibold underline hover:text-fyiBlack transition-all cursor-pointer"
            >
              Sign up here!
            </a>
          </div>
        </form>

        <div className="relative bg-fyiYellow col-span-4 h-[302px] border-2 border-fyiBlack shadow-[3px_3px_0px_#000000]">
          <div className="relative z-20 px-3 py-6 font-extrabold text-5xl font-space text-center text-fyiRed">
            <h1>Welcome back</h1>
          </div>
          <div className="absolute -bottom-6 -right-4 z-10 pointer-events-none select-none">
            <img
              src={MokiSleep}
              alt="Moki Sleeping"
              className="w-[22rem] h-auto object-contain drop-shadow-md"
            />
          </div>
        </div>
      </div>
    </div>
  );
}