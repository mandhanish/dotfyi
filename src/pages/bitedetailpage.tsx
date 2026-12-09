import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Navbar from "../components/navbar";
import { supabase } from "../lib/supabase";

import Earth from "../assets/earth.png";
import Health from "../assets/health.png";
import Science from "../assets/science.png";
import History from "../assets/history.png";
import PopCulture from "../assets/popculture.png";
import ProfilePic from "../assets/pfp.png";
import LikeOutline from "../assets/like1.svg";
import LikeFill from "../assets/like2.svg";
import SaveOutline from "../assets/save1.svg";
import SaveFill from "../assets/save2.svg";

interface BiteDetail {
  id: number;
  segment: string;
  title: string;
  content: string;
  author_username: string;
  likesCount: number;
  savesCount: number;
  userHasLiked: boolean;
  userHasSaved: boolean;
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

export default function BiteDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const biteId = Number(id);
  const currentUserId = localStorage.getItem("userId");

  const [bite, setBite] = useState<BiteDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [isLiked, setIsLiked] = useState(false);
  const [likesCount, setLikesCount] = useState(0);
  const [isSaved, setIsSaved] = useState(false);
  const [savedCount, setSavedCount] = useState(0);

  useEffect(() => {
    const fetchBiteDetail = async () => {
      if (!biteId) {
        setLoading(false);
        return;
      }

      setLoading(true);
      const { data } = await supabase
        .from("bites")
        .select("*, bite_likes(user_id), bite_saves(user_id)")
        .eq("id", biteId)
        .single();

      if (data) {
        const liked =
          data.bite_likes?.some(
            (l: { user_id: string }) => l.user_id === currentUserId
          ) || false;
        const saved =
          data.bite_saves?.some(
            (s: { user_id: string }) => s.user_id === currentUserId
          ) || false;

        setBite({
          id: data.id,
          segment: data.segment,
          title: data.title,
          content: data.content,
          author_username: data.author_username || "@anonymous",
          likesCount: data.bite_likes?.length || 0,
          savesCount: data.bite_saves?.length || 0,
          userHasLiked: liked,
          userHasSaved: saved,
        });
        setIsLiked(liked);
        setLikesCount(data.bite_likes?.length || 0);
        setIsSaved(saved);
        setSavedCount(data.bite_saves?.length || 0);
      } else {
        setBite(null);
      }

      setLoading(false);
    };

    fetchBiteDetail();
  }, [biteId, currentUserId]);

  const handleLikeClick = async () => {
    if (!currentUserId || !bite) return;
    if (isLiked) {
      setIsLiked(false);
      setLikesCount((prev) => Math.max(0, prev - 1));
      await supabase
        .from("bite_likes")
        .delete()
        .match({ bite_id: bite.id, user_id: currentUserId });
    } else {
      setIsLiked(true);
      setLikesCount((prev) => prev + 1);
      await supabase
        .from("bite_likes")
        .insert([{ bite_id: bite.id, user_id: currentUserId }]);
    }
  };

  const handleSaveClick = async () => {
    if (!currentUserId || !bite) return;
    if (isSaved) {
      setIsSaved(false);
      setSavedCount((prev) => Math.max(0, prev - 1));
      await supabase
        .from("bite_saves")
        .delete()
        .match({ bite_id: bite.id, user_id: currentUserId });
    } else {
      setIsSaved(true);
      setSavedCount((prev) => prev + 1);
      await supabase
        .from("bite_saves")
        .insert([{ bite_id: bite.id, user_id: currentUserId }]);
    }
  };

  const cardImage = bite ? segmentImages[bite.segment] || Earth : Earth;
  const bgColor = bite
    ? segmentColors[bite.segment] || "bg-[var(--earth)]"
    : "bg-[var(--earth)]";

  return (
    <section className="relative min-h-screen w-full bg-grid-pattern flex flex-col overflow-x-hidden">
      <Navbar />

      <div className="flex-1 flex justify-center px-4 sm:px-8 md:px-[96px] pt-24 sm:pt-[9rem] pb-16">
        <div className="w-full max-w-4xl flex flex-col gap-5">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="self-start bg-white px-4 py-1.5 font-space font-bold text-xs sm:text-sm text-fyiBlack border-2 border-fyiBlack shadow-[2px_2px_0px_#000000] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all cursor-pointer"
          >
            ← Kembali
          </button>

          {loading ? (
            <p className="font-space font-bold text-center text-lg sm:text-xl py-10">
              Memuat Bite...
            </p>
          ) : !bite ? (
            <div className="bg-white border-2 border-fyiBlack p-6 text-center font-space font-bold">
              Bite tidak ditemukan.
            </div>
          ) : (
            <article className={`${bgColor} p-3 sm:p-6 border-2 border-fyiBlack`}>
              <div className="bg-white p-4 sm:p-6 flex flex-col gap-5 border-2 border-fyiBlack">
                {/* Header Mobile */}
                <div className="flex md:hidden items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <img
                      src={ProfilePic}
                      alt={bite.author_username}
                      className="h-9 w-9 object-cover border-2 border-fyiBlack shrink-0"
                    />
                    <span className="font-space font-bold text-xs sm:text-sm text-fyiBlack truncate">
                      {bite.author_username}
                    </span>
                  </div>
                  <p className="font-space font-bold text-xs sm:text-sm text-fyiBlack shrink-0">
                    #{bite.id}
                  </p>
                </div>

                {/* Bagian Atas */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-6 items-start">
                  <div className="md:col-span-5 bg-[#EAEAEA] border-2 border-fyiBlack aspect-[3/2] flex items-center justify-center overflow-hidden">
                    <img
                      src={cardImage}
                      alt={bite.segment}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="md:col-span-7 flex flex-col gap-3 min-w-0">
                    <div className="flex justify-between items-center gap-2">
                      <p className="font-space font-semibold text-xs sm:text-sm text-fyiBlack/70">
                        {bite.segment}
                      </p>
                      <p className="hidden md:block font-space font-bold text-sm text-fyiBlack shrink-0">
                        #{bite.id}
                      </p>
                    </div>

                    <h1 className="font-space font-bold text-2xl sm:text-3xl lg:text-4xl text-fyiBlack leading-tight break-words">
                      {bite.title}
                    </h1>
                  </div>
                </div>

                {/* Isi Lengkap Postingan */}
                <div className="font-sans text-sm sm:text-base text-fyiBlack/90 leading-relaxed pt-4 border-t-2 border-dashed border-fyiBlack/20 whitespace-pre-line break-words">
                  {bite.content}
                </div>

                {/* Footer */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t-2 border-fyiBlack">
                  <div className="flex items-center justify-between sm:justify-start gap-4 sm:gap-6 w-full sm:w-auto">
                    <button
                      type="button"
                      onClick={() => navigate(`/forum?biteId=${bite.id}`)}
                      className="bg-fyiYellow px-4 sm:px-6 py-2 sm:py-2.5 text-center flex justify-center items-center font-space font-bold text-fyiRed text-sm sm:text-lg border-2 border-fyiBlack shadow-[4px_4px_0px_0px_color-mix(in_srgb,var(--black)_80%,transparent)] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all cursor-pointer shrink-0"
                    >
                      Join Forum
                    </button>

                    <div className="hidden md:flex items-center gap-2.5 min-w-0">
                      <img
                        src={ProfilePic}
                        alt={bite.author_username}
                        className="h-[52px] w-auto object-cover border-2 border-fyiBlack shrink-0"
                      />
                      <span className="font-space font-bold text-sm text-fyiBlack truncate">
                        {bite.author_username}
                      </span>
                    </div>

                    <div className="flex sm:hidden items-center gap-3.5 font-space font-bold text-xs text-fyiBlack shrink-0">
                      <button
                        type="button"
                        onClick={handleLikeClick}
                        className="flex items-center gap-1 cursor-pointer hover:opacity-80 select-none"
                      >
                        <span>{likesCount}</span>
                        <img
                          src={isLiked ? LikeFill : LikeOutline}
                          alt="Like"
                          className="w-5 h-5 object-contain"
                        />
                      </button>

                      <button
                        type="button"
                        onClick={handleSaveClick}
                        className="flex items-center gap-1 cursor-pointer hover:opacity-80 select-none"
                      >
                        <span>{savedCount}</span>
                        <img
                          src={isSaved ? SaveFill : SaveOutline}
                          alt="Save"
                          className="w-5 h-5 object-contain"
                        />
                      </button>
                    </div>
                  </div>

                  <div className="hidden sm:flex items-center gap-4 font-space font-bold text-sm text-fyiBlack shrink-0">
                    <button
                      type="button"
                      onClick={handleLikeClick}
                      className="flex items-center gap-1.5 cursor-pointer hover:opacity-80 select-none"
                    >
                      <span>{likesCount}</span>
                      <img
                        src={isLiked ? LikeFill : LikeOutline}
                        alt="Like"
                        className="w-5 h-5 object-contain"
                      />
                    </button>

                    <button
                      type="button"
                      onClick={handleSaveClick}
                      className="flex items-center gap-1.5 cursor-pointer hover:opacity-80 select-none"
                    >
                      <span>{savedCount}</span>
                      <img
                        src={isSaved ? SaveFill : SaveOutline}
                        alt="Save"
                        className="w-5 h-5 object-contain"
                      />
                    </button>
                  </div>
                </div>
              </div>
            </article>
          )}
        </div>
      </div>
    </section>
  );
}