import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import NavbarLogo from "../components/navbarlogo";
import pfp from "../assets/pfp.png";
import { supabase } from "../lib/supabase";

import Earth from "../assets/earth.png";
import Health from "../assets/health.png";
import Science from "../assets/science.png";
import History from "../assets/history.png";
import PopCulture from "../assets/popculture.png";

type TabType = "profile" | "edit" | "posted" | "liked" | "saved";

interface BiteSummary {
  id: number;
  segment: string;
  title: string;
  content: string;
  bite_likes?: { id: number }[];
}

interface JoinedBiteRow {
  bite_id: number;
  bites: BiteSummary | null;
}

interface ForumActivityRow {
  message: string;
  bites: { title: string } | null;
}

const segmentImages: Record<string, string> = {
  "Earth & Environment": Earth,
  "Lifestyle & Health": Health,
  "Science & Technology": Science,
  "History & Culture": History,
  "Pop Culture & Entertainment": PopCulture,
};

const segmentColors: Record<string, string> = {
  "Earth & Environment": "bg-[var(--earth)]",
  "Lifestyle & Health": "bg-[var(--health)]",
  "Science & Technology": "bg-[var(--science)]",
  "History & Culture": "bg-[var(--history)]",
  "Pop Culture & Entertainment": "bg-[var(--pop)]",
};

export default function ProfilePage() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<TabType>("profile");
  const [loading, setLoading] = useState(true);

  const userId = localStorage.getItem("userId");

  const [fullName, setFullName] = useState("");
  const [username, setUsername] = useState("");
  const [bio, setBio] = useState("");
  const [savingProfile, setSavingProfile] = useState(false);

  const [postedBites, setPostedBites] = useState<BiteSummary[]>([]);
  const [likedBites, setLikedBites] = useState<BiteSummary[]>([]);
  const [savedBites, setSavedBites] = useState<BiteSummary[]>([]);
  const [stats, setStats] = useState({ bites: 0, likes: 0, forums: 0 });
  const [recentActivities, setRecentActivities] = useState<string[]>([]);

  useEffect(() => {
    if (!userId) {
      navigate("/login");
      return;
    }

    const fetchProfileData = async () => {
      setLoading(true);

      const { data: profile } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", userId)
        .single();

      if (profile) {
        setFullName(profile.full_name || "FunFolks Member");
        setUsername(profile.username || "@user");
        setBio(profile.bio || "");
      }

      const { data: myBites } = await supabase
        .from("bites")
        .select("id, segment, title, content, bite_likes(id)")
        .eq("user_id", userId)
        .order("created_at", { ascending: false });

      const userBitesList = (myBites as BiteSummary[]) || [];
      setPostedBites(userBitesList);

      const totalLikesReceived = userBitesList.reduce(
        (acc, b) => acc + (b.bite_likes?.length || 0),
        0
      );

      const { data: likesData } = await supabase
        .from("bite_likes")
        .select("bite_id, bites(id, segment, title, content)")
        .eq("user_id", userId);
      const likedList = ((likesData as unknown as JoinedBiteRow[]) || [])
        .map((item) => item.bites)
        .filter((b): b is BiteSummary => b !== null);
      setLikedBites(likedList);

      const { data: savesData } = await supabase
        .from("bite_saves")
        .select("bite_id, bites(id, segment, title, content)")
        .eq("user_id", userId);
      const savedList = ((savesData as unknown as JoinedBiteRow[]) || [])
        .map((item) => item.bites)
        .filter((b): b is BiteSummary => b !== null);
      setSavedBites(savedList);

      const { data: forumData } = await supabase
        .from("forum_comments")
        .select("message, bites(title)")
        .eq("user_id", userId)
        .order("created_at", { ascending: false });

      const userComments = (forumData as unknown as ForumActivityRow[]) || [];

      setStats({
        bites: userBitesList.length,
        likes: totalLikesReceived,
        forums: userComments.length,
      });

      const activities: string[] = [];
      userBitesList.slice(0, 2).forEach((b) => {
        activities.push(`Memposting Bite baru: "${b.title}" (${b.segment})`);
      });
      userComments.slice(0, 2).forEach((c) => {
        activities.push(
          `Berkomentar di forum "${c.bites?.title || "Diskusi"}": "${c.message}"`
        );
      });
      setRecentActivities(activities);

      setLoading(false);
    };

    fetchProfileData();
  }, [userId, navigate]);

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userId) return;

    const formattedUsername = username.startsWith("@")
      ? username
      : `@${username}`;
    setSavingProfile(true);

    const { error } = await supabase
      .from("profiles")
      .update({
        full_name: fullName,
        username: formattedUsername,
        bio,
      })
      .eq("id", userId);

    setSavingProfile(false);

    if (error) {
      alert("Gagal memperbarui profil: " + error.message);
      return;
    }

    localStorage.setItem("username", formattedUsername);
    setUsername(formattedUsername);
    alert("Profil berhasil diperbarui!");
    setActiveTab("profile");
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("userId");
    localStorage.removeItem("username");
    navigate("/login");
  };

  const getTabClass = (tab: TabType) =>
    activeTab === tab
      ? "w-auto lg:w-full bg-fyiYellow text-fyiRed font-space font-bold text-xs sm:text-sm lg:text-[15px] px-2.5 sm:px-3.5 py-2 lg:py-2.5 flex items-center gap-1.5 sm:gap-2.5 border-2 border-fyiBlack shadow-[2px_2px_0px_#000000] lg:shadow-[3px_3px_0px_#000000] cursor-pointer whitespace-nowrap"
      : "w-auto lg:w-full text-fyiYellow hover:text-white font-space font-bold text-xs sm:text-sm lg:text-[15px] px-2.5 sm:px-3.5 py-2 lg:py-2.5 flex items-center gap-1.5 sm:gap-2.5 border-2 border-transparent transition-colors cursor-pointer whitespace-nowrap";

  const renderBiteCards = (items: BiteSummary[], emptyMsg: string) => {
    if (items.length === 0) {
      return (
        <p className="font-sans text-fyiBlack/60 text-sm sm:text-base">
          {emptyMsg}
        </p>
      );
    }

    return (
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4 max-h-[460px] overflow-y-auto pr-1 sm:pr-2 pb-2">
        {items.map((item) => {
          const bgColorClass =
            segmentColors[item.segment] || "bg-[var(--earth)]";
          const imgSrc = segmentImages[item.segment] || Earth;

          return (
            <article
              key={item.id}
              role="button"
              tabIndex={0}
              onClick={() => navigate(`/bite/${item.id}`)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  navigate(`/bite/${item.id}`);
                }
              }}
              className={`${bgColorClass} p-1.5 sm:p-2.5 border-2 border-fyiBlack flex flex-col min-w-0 cursor-pointer transition-all duration-150 hover:-translate-y-1 hover:shadow-[4px_4px_0px_#000000] active:translate-y-0 active:shadow-none`}
            >
              <div className="bg-white border-2 border-fyiBlack p-2 sm:p-2.5 flex-1 flex flex-col justify-between min-w-0">
                <div>
                  <div className="flex items-center justify-between gap-1 mb-1.5">
                    <span className="font-space font-medium text-[8px] sm:text-[10px] text-fyiBlack/80 truncate">
                      {item.segment}
                    </span>
                    <span className="font-space font-bold text-[8px] sm:text-[10px] text-fyiBlack shrink-0">
                      #{item.id}
                    </span>
                  </div>

                  <div
                    className={`${bgColorClass} border-2 border-fyiBlack aspect-[4/3] overflow-hidden mb-2`}
                  >
                    <img
                      src={imgSrc}
                      alt={item.segment}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <h4 className="font-space font-bold text-xs sm:text-sm text-fyiBlack leading-snug line-clamp-2 break-words mb-2.5">
                    {item.title}
                  </h4>
                </div>

                <span className="w-full text-center font-space font-bold text-[10px] sm:text-xs bg-fyiYellow py-1 px-2 border-2 border-fyiBlack text-fyiRed shadow-[2px_2px_0px_#000000]">
                  See Bite &gt;
                </span>
              </div>
            </article>
          );
        })}
      </div>
    );
  };

  return (
    <div className="relative min-h-screen w-full bg-grid-pattern-red flex flex-col pb-12 overflow-x-hidden">
      <NavbarLogo />

      <div className="w-full max-w-7xl mx-auto flex flex-col lg:grid lg:grid-cols-12 gap-4 lg:gap-7 px-5 sm:px-10 lg:px-[96px] pt-4 lg:pt-6 flex-1">
        {/* Sidebar Desktop / Tab Bar Mobile */}
        <div className="lg:col-span-3 xl:col-span-2 flex flex-col justify-between lg:py-2">
          <div className="flex flex-wrap lg:flex-col gap-2 sm:gap-2.5 items-center lg:items-start">
            <button
              type="button"
              onClick={() => setActiveTab("profile")}
              className={getTabClass("profile")}
            >
              <svg
                className="w-4 h-4 sm:w-5 sm:h-5 fill-current shrink-0"
                viewBox="0 0 24 24"
              >
                <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
              </svg>
              <span>Profile</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("edit")}
              className={getTabClass("edit")}
            >
              <svg
                className="w-4 h-4 sm:w-5 sm:h-5 fill-current shrink-0"
                viewBox="0 0 24 24"
              >
                <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z" />
              </svg>
              <span>Edit Profile</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("posted")}
              className={getTabClass("posted")}
            >
              <svg
                className="w-4 h-4 sm:w-5 sm:h-5 fill-current shrink-0"
                viewBox="0 0 24 24"
              >
                <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 14H4V8h16v10z" />
              </svg>
              <span>Bites Posted</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("liked")}
              className={getTabClass("liked")}
            >
              <svg
                className="w-4 h-4 sm:w-5 sm:h-5 fill-current shrink-0"
                viewBox="0 0 24 24"
              >
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
              <span>Liked</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("saved")}
              className={getTabClass("saved")}
            >
              <svg
                className="w-4 h-4 sm:w-5 sm:h-5 fill-current shrink-0"
                viewBox="0 0 24 24"
              >
                <path d="M17 3H7c-1.1 0-1.99.9-1.99 2L5 21l7-3 7 3V5c0-1.1-.9-2-2-2z" />
              </svg>
              <span>Saved</span>
            </button>
          </div>

          {/* Log Out Desktop */}
          <button
            type="button"
            onClick={handleLogout}
            className="hidden lg:flex w-full text-fyiYellow hover:text-white font-space font-bold text-[15px] px-3.5 py-2.5 items-center gap-2.5 transition-colors cursor-pointer mt-8 whitespace-nowrap"
          >
            <svg className="w-5 h-5 fill-current shrink-0" viewBox="0 0 24 24">
              <path d="M10.09 15.59L11.5 17l5-5-5-5-1.41 1.41L12.67 11H3v2h9.67l-2.58 2.59zM19 3H5c-1.11 0-2 .9-2 2v4h2V5h14v14H5v-4H3v4c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2z" />
            </svg>
            <span>Log Out</span>
          </button>
        </div>

        {/* Kartu Konten Utama (tinggi minimum seragam di semua tab) */}
        <div className="lg:col-span-9 xl:col-span-10 bg-fyiWhite border-2 border-fyiBlack shadow-[4px_4px_0px_#000000] min-h-[540px] lg:min-h-[560px] flex flex-col justify-between overflow-hidden">
          <div className="bg-fyiYellow px-4 sm:px-6 py-3 sm:py-4 font-space font-extrabold text-fyiRed text-2xl sm:text-3xl lg:text-4xl border-b-2 border-fyiBlack shrink-0">
            {activeTab === "profile" && "FunFolks Profile"}
            {activeTab === "edit" && "Edit Profile"}
            {activeTab === "posted" && `Bites Posted (${postedBites.length})`}
            {activeTab === "liked" && `Liked Bites (${likedBites.length})`}
            {activeTab === "saved" && `Saved Bites (${savedBites.length})`}
          </div>

          {loading ? (
            <div className="p-6 sm:p-8 font-space font-bold text-fyiRed flex-1">
              Memuat data profil...
            </div>
          ) : (
            <>
              {activeTab === "profile" && (
                <>
                  <div className="p-4 sm:p-6 lg:p-8 flex flex-col lg:grid lg:grid-cols-12 gap-5 lg:gap-6 items-start">
                    {/* Foto + Info User */}
                    <div className="w-full lg:col-span-9 grid grid-cols-12 gap-4 sm:gap-6 items-start">
                      <div className="col-span-5 sm:col-span-4 lg:col-span-5 bg-fyiRed border-2 border-fyiBlack aspect-square overflow-hidden shadow-[3px_3px_0px_#000000]">
                        <img
                          src={pfp}
                          alt="Profile"
                          className="w-full h-full object-cover"
                        />
                      </div>

                      <div className="col-span-7 sm:col-span-8 lg:col-span-7 text-fyiRed flex flex-col justify-start min-w-0">
                        <h1 className="text-xl sm:text-3xl lg:text-4xl font-space font-extrabold leading-tight break-words">
                          {fullName}
                        </h1>
                        <p className="text-xs sm:text-base lg:text-lg font-sans text-fyiRed/80 mb-3 sm:mb-5 truncate">
                          {username}
                        </p>
                        <p className="text-xs sm:text-sm lg:text-base font-sans leading-relaxed break-words">
                          {bio || "Belum ada bio."}
                        </p>
                      </div>
                    </div>

                    {/* Statistik */}
                    <div className="w-full lg:col-span-3 grid grid-cols-3 lg:flex lg:flex-col gap-2 sm:gap-3">
                      <div className="bg-fyiRed px-2 py-2.5 sm:p-3 border-2 border-fyiBlack shadow-[2px_2px_0px_#000000] flex items-center justify-center text-fyiYellow font-space gap-1 sm:gap-2">
                        <span className="text-lg sm:text-2xl lg:text-3xl font-extrabold">
                          {stats.bites}
                        </span>
                        <span className="text-xs sm:text-base lg:text-xl font-bold">
                          Bites
                        </span>
                      </div>
                      <div className="bg-fyiRed px-2 py-2.5 sm:p-3 border-2 border-fyiBlack shadow-[2px_2px_0px_#000000] flex items-center justify-center text-fyiYellow font-space gap-1 sm:gap-2">
                        <span className="text-lg sm:text-2xl lg:text-3xl font-extrabold">
                          {stats.likes}
                        </span>
                        <span className="text-xs sm:text-base lg:text-xl font-bold">
                          Likes
                        </span>
                      </div>
                      <div className="bg-fyiRed px-2 py-2.5 sm:p-3 border-2 border-fyiBlack shadow-[2px_2px_0px_#000000] flex items-center justify-center text-fyiYellow font-space gap-1 sm:gap-2">
                        <span className="text-lg sm:text-2xl lg:text-3xl font-extrabold">
                          {stats.forums}
                        </span>
                        <span className="text-xs sm:text-base lg:text-xl font-bold">
                          Forums
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Recent Activity */}
                  <div className="bg-fyiYellow p-4 sm:p-6 border-t-2 border-fyiBlack flex-1 min-h-[140px]">
                    <div className="flex justify-between items-center mb-3">
                      <h3 className="font-space font-extrabold text-base sm:text-xl text-fyiRed">
                        Recent Activity
                      </h3>
                      <a
                        href="/discover"
                        className="font-space font-bold text-xs sm:text-sm text-fyiRed hover:underline"
                      >
                        show more &gt;
                      </a>
                    </div>
                    {recentActivities.length === 0 ? (
                      <p className="font-sans text-xs sm:text-sm text-fyiBlack/70">
                        Belum ada aktivitas terbaru. Mulai posting Bite atau
                        berdiskusi di Forum!
                      </p>
                    ) : (
                      <ul className="flex flex-col gap-2">
                        {recentActivities.map((act, idx) => (
                          <li
                            key={idx}
                            className="bg-white border-2 border-fyiBlack px-3 sm:px-4 py-2 font-sans text-xs font-medium text-fyiBlack shadow-[2px_2px_0px_#000000] break-words"
                          >
                            {act}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </>
              )}

              {activeTab === "edit" && (
                <form
                  onSubmit={handleSaveProfile}
                  className="px-4 sm:px-6 lg:px-8 pt-5 sm:pt-6 pb-8 flex flex-col gap-3.5 max-w-2xl flex-1 justify-start"
                >
                  <div>
                    <label className="block font-space font-bold text-xs sm:text-sm text-fyiBlack mb-1">
                      Display Name
                    </label>
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full bg-[#FFEAC1] border-2 border-fyiBlack p-2.5 sm:p-3 font-sans text-sm text-fyiBlack outline-none shadow-[2px_2px_0px_#000000]"
                    />
                  </div>
                  <div>
                    <label className="block font-space font-bold text-xs sm:text-sm text-fyiBlack mb-1">
                      Username
                    </label>
                    <input
                      type="text"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      className="w-full bg-[#FFEAC1] border-2 border-fyiBlack p-2.5 sm:p-3 font-sans text-sm text-fyiBlack outline-none shadow-[2px_2px_0px_#000000]"
                    />
                  </div>
                  <div>
                    <label className="block font-space font-bold text-xs sm:text-sm text-fyiBlack mb-1">
                      Bio
                    </label>
                    <textarea
                      value={bio}
                      onChange={(e) => setBio(e.target.value)}
                      rows={4}
                      className="w-full bg-[#FFEAC1] border-2 border-fyiBlack p-2.5 sm:p-3 font-sans text-sm text-fyiBlack outline-none shadow-[2px_2px_0px_#000000] resize-none"
                    />
                  </div>
                  <div className="pt-1">
                    <button
                      type="submit"
                      disabled={savingProfile}
                      className="w-fit bg-fyiYellow border-2 border-fyiBlack px-5 sm:px-6 py-2.5 sm:py-3 font-space font-extrabold text-base sm:text-lg text-fyiRed shadow-[3px_3px_0px_#000000] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all cursor-pointer"
                    >
                      {savingProfile ? "Menyimpan..." : "Save Changes"}
                    </button>
                  </div>
                </form>
              )}

              {activeTab === "posted" && (
                <div className="p-4 sm:p-6 lg:p-8 flex-1">
                  {renderBiteCards(
                    postedBites,
                    "Kamu belum memposting Bite apa pun."
                  )}
                </div>
              )}

              {activeTab === "liked" && (
                <div className="p-4 sm:p-6 lg:p-8 flex-1">
                  {renderBiteCards(
                    likedBites,
                    "Belum ada Bite yang kamu sukai."
                  )}
                </div>
              )}

              {activeTab === "saved" && (
                <div className="p-4 sm:p-6 lg:p-8 flex-1">
                  {renderBiteCards(
                    savedBites,
                    "Belum ada Bite yang kamu simpan."
                  )}
                </div>
              )}
            </>
          )}
        </div>

        {/* Log Out Mobile (di kiri bawah kartu) */}
        <div className="flex lg:hidden justify-start mt-1">
          <button
            type="button"
            onClick={handleLogout}
            className="text-fyiYellow hover:text-white font-space font-bold text-sm sm:text-base px-1 py-2 flex items-center gap-2 transition-colors cursor-pointer"
          >
            <svg className="w-5 h-5 fill-current shrink-0" viewBox="0 0 24 24">
              <path d="M10.09 15.59L11.5 17l5-5-5-5-1.41 1.41L12.67 11H3v2h9.67l-2.58 2.59zM19 3H5c-1.11 0-2 .9-2 2v4h2V5h14v14H5v-4H3v4c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2z" />
            </svg>
            <span>Log Out</span>
          </button>
        </div>
      </div>
    </div>
  );
}