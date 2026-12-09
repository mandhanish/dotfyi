import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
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
import ScrollIcon from "../components/scroll";

interface BiteItem {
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

function DiscoverCard({
  card,
  currentUserId,
}: {
  card: BiteItem;
  currentUserId: string | null;
}) {
  const navigate = useNavigate();
  const [isExpanded, setIsExpanded] = useState(false);
  const [isLiked, setIsLiked] = useState(card.userHasLiked);
  const [likesCount, setLikesCount] = useState(card.likesCount);
  const [isSaved, setIsSaved] = useState(card.userHasSaved);
  const [savedCount, setSavedCount] = useState(card.savesCount);

  const handleLikeClick = async () => {
    if (!currentUserId) return;
    if (isLiked) {
      setIsLiked(false);
      setLikesCount((prev) => prev - 1);
      await supabase
        .from("bite_likes")
        .delete()
        .match({ bite_id: card.id, user_id: currentUserId });
    } else {
      setIsLiked(true);
      setLikesCount((prev) => prev + 1);
      await supabase
        .from("bite_likes")
        .insert([{ bite_id: card.id, user_id: currentUserId }]);
    }
  };

  const handleSaveClick = async () => {
    if (!currentUserId) return;
    if (isSaved) {
      setIsSaved(false);
      setSavedCount((prev) => prev - 1);
      await supabase
        .from("bite_saves")
        .delete()
        .match({ bite_id: card.id, user_id: currentUserId });
    } else {
      setIsSaved(true);
      setSavedCount((prev) => prev + 1);
      await supabase
        .from("bite_saves")
        .insert([{ bite_id: card.id, user_id: currentUserId }]);
    }
  };

  const cardImage = segmentImages[card.segment] || Earth;
  const bgColor = segmentColors[card.segment] || "bg-[var(--earth)]";

  return (
    <article className={`${bgColor} p-3 sm:p-6 border-2 border-fyiBlack`}>
      <div className="bg-white p-4 sm:p-6 flex flex-col gap-4 border-2 border-fyiBlack">
        {/* Header Mobile: Author di kiri, #id di kanan */}
        <div className="flex md:hidden items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <img
              src={ProfilePic}
              alt={card.author_username}
              className="h-9 w-9 object-cover border-2 border-fyiBlack shrink-0"
            />
            <span className="font-space font-bold text-xs sm:text-sm text-fyiBlack truncate">
              {card.author_username}
            </span>
          </div>
          <p className="font-space font-bold text-xs sm:text-sm text-fyiBlack shrink-0">
            #{card.id}
          </p>
        </div>

        {/* Bagian Atas: Mobile vertikal, Desktop 12 kolom */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-6 items-start">
          <div className="md:col-span-5 bg-[#EAEAEA] border-2 border-fyiBlack aspect-[3/2] flex items-center justify-center overflow-hidden">
            <img
              src={cardImage}
              alt={card.segment}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="md:col-span-7 flex flex-col gap-2.5 sm:gap-4 min-w-0">
            <div className="flex justify-between items-center gap-2">
              <p className="font-space font-semibold text-xs sm:text-sm text-fyiBlack/70">
                {card.segment}
              </p>
              <p className="hidden md:block font-space font-bold text-sm text-fyiBlack shrink-0">
                #{card.id}
              </p>
            </div>

            <h2 className="font-space font-bold text-xl sm:text-3xl lg:text-4xl text-fyiBlack leading-tight break-words">
              {card.title}
            </h2>

            <button
              type="button"
              onClick={() => setIsExpanded(!isExpanded)}
              aria-expanded={isExpanded}
              className="font-space font-bold text-xs sm:text-sm text-fyiBlack underline text-left cursor-pointer w-fit hover:text-fyiRed"
            >
              {isExpanded ? "Show less..." : "Show more..."}
            </button>
          </div>
        </div>

        {/* Konten Expand dengan Animasi */}
        <AnimatePresence initial={false}>
          {isExpanded && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="overflow-hidden"
            >
              <div className="font-sans text-xs sm:text-sm text-fyiBlack/90 flex flex-col gap-3 leading-relaxed pt-3 pb-1 border-t-2 border-dashed border-fyiBlack/20 whitespace-pre-line break-words">
                <p>{card.content}</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Footer Kartu: Responsif di mobile & desktop */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t-2 border-fyiBlack">
          <div className="flex items-center justify-between sm:justify-start gap-4 sm:gap-6 w-full sm:w-auto">
            <button
              type="button"
              onClick={() => navigate(`/forum?biteId=${card.id}`)}
              className="bg-fyiYellow px-4 sm:px-6 py-2 sm:py-2.5 text-center flex justify-center items-center font-space font-bold text-fyiRed text-sm sm:text-lg border-2 border-fyiBlack shadow-[4px_4px_0px_0px_color-mix(in_srgb,var(--black)_80%,transparent)] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all cursor-pointer shrink-0"
            >
              Join Forum
            </button>

            {/* Author di Desktop */}
            <div className="hidden md:flex items-center gap-2.5 min-w-0">
              <img
                src={ProfilePic}
                alt={card.author_username}
                className="h-[52px] w-auto object-cover border-2 border-fyiBlack shrink-0"
              />
              <span className="font-space font-bold text-sm text-fyiBlack truncate">
                {card.author_username}
              </span>
            </div>

            {/* Like & Save di Mobile (sebaris sejajar Join Forum) */}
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

          {/* Like & Save di Desktop/Tablet */}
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
  );
}

export default function Discover() {
  const [cards, setCards] = useState<BiteItem[]>([]);
  const [loading, setLoading] = useState(true);
  const currentUserId = localStorage.getItem("userId");

  useEffect(() => {
    const fetchBites = async () => {
      const { data: bitesData } = await supabase
        .from("bites")
        .select("*, bite_likes(user_id), bite_saves(user_id)")
        .order("created_at", { ascending: false });

      if (bitesData) {
        const formatted: BiteItem[] = bitesData.map((b) => ({
          id: b.id,
          segment: b.segment,
          title: b.title,
          content: b.content,
          author_username: b.author_username,
          likesCount: b.bite_likes?.length || 0,
          savesCount: b.bite_saves?.length || 0,
          userHasLiked:
            b.bite_likes?.some(
              (l: { user_id: string }) => l.user_id === currentUserId
            ) || false,
          userHasSaved:
            b.bite_saves?.some(
              (s: { user_id: string }) => s.user_id === currentUserId
            ) || false,
        }));
        setCards(formatted);
      }
      setLoading(false);
    };

    fetchBites();
  }, [currentUserId]);

  return (
    <section className="relative min-h-screen w-full bg-grid-pattern flex flex-col justify-between overflow-x-hidden">
      <Navbar />
      <div className="flex-1 flex justify-center px-4 sm:px-8 md:px-[96px] pt-24 sm:pt-[9rem] pb-16">
        <div className="flex flex-col gap-6 sm:gap-8 w-full max-w-5xl">
          {loading ? (
            <p className="font-space font-bold text-center text-lg sm:text-xl">
              Memuat Bites...
            </p>
          ) : cards.length === 0 ? (
            <p className="font-space font-bold text-center text-lg sm:text-xl">
              Belum ada Bite. Yuk buat di halaman Write!
            </p>
          ) : (
            cards.map((card) => (
              <DiscoverCard
                key={card.id}
                card={card}
                currentUserId={currentUserId}
              />
            ))
          )}
        </div>
      </div>
      <ScrollIcon />
    </section>
  );
}