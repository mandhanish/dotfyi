import { useState } from "react";
import NavbarLogo from "../components/navbarlogo";
import { useNavigate } from "react-router-dom";
import MokiSleep from "../assets/mokiSleep.svg";
import { supabase } from "../lib/supabase";

export default function SignUp() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !username || !password) return alert("Semua kolom wajib diisi!");
    if (password !== confirmPassword) return alert("Password tidak cocok!");

    setLoading(true);
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { username: username.startsWith("@") ? username : `@${username}` },
      },
    });
    setLoading(false);

    if (error) {
      alert("Gagal daftar: " + error.message);
      return;
    }

    if (data.user) {
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("userId", data.user.id);
      localStorage.setItem("username", username.startsWith("@") ? username : `@${username}`);
      navigate("/discover");
    }
  };

  return (
    <div className="relative min-h-screen w-full bg-grid-pattern flex flex-col overflow-x-hidden">
      <NavbarLogo />
      <div className="grid grid-cols-12 gap-4 px-[96px] my-8 justify-center">
        <form onSubmit={handleSignUp} className="bg-fyiGreen border-2 border-fyiBlack shadow-[3px_3px_0px_#000000] col-span-8 px-6 py-10 flex flex-col gap-3 justify-center">
          <input
            type="email"
            placeholder="Email..."
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full bg-white text-fyiBlack font-sans font-medium px-4 py-3 placeholder-fyiBlack/40"
          />
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full bg-white text-fyiBlack font-sans font-medium px-4 py-3 placeholder-fyiBlack/40"
          />
          <input
            type="password"
            placeholder="Password... (min 6 karakter)"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full bg-white text-fyiBlack font-sans font-medium px-4 py-3 placeholder-fyiBlack/40"
          />
          <input
            type="password"
            placeholder="Confirm Password..."
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className="w-full bg-white text-fyiBlack font-sans font-medium px-4 py-3 placeholder-fyiBlack/40"
          />

          <div className="mt-6">
            <button
              type="submit"
              disabled={loading}
              className="bg-fyiYellow border-2 border-fyiBlack px-6 py-3 font-space font-extrabold text-lg text-fyiRed shadow-[3px_3px_0px_#000000] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all cursor-pointer"
            >
              {loading ? "Loading..." : "Sign Up"}
            </button>
          </div>
          <div className="flex gap-1">
            <p className="font-sans text-fyiWhite">Already have an account?</p>
            <a href="/login" className="text-fyiYellow font-sans font-semibold underline hover:text-fyiBlack transition-all cursor-pointer">
              Login here!
            </a>
          </div>
        </form>
        <div className="bg-fyiYellow col-span-4 h-[302px] border-2 border-fyiBlack shadow-[3px_3px_0px_#000000]">
          <div className="px-3 py-8 font-extrabold text-5xl font-space text-center text-fyiRed">
            <h1>Join Bites</h1>
          </div>
          <div className="absolute bottom-4 right-4 z-10 pointer-events-none select-none">
            <img src={MokiSleep} alt="Moki Sleeping" className="w-[34rem] h-auto object-contain drop-shadow-md" />
          </div>
        </div>
      </div>
    </div>
  );
}