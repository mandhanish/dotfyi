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

function DiscoverCard({ card, currentUserId }: { card: BiteItem; currentUserId: string | null }) {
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
      await supabase.from("bite_likes").delete().match({ bite_id: card.id, user_id: currentUserId });
    } else {
      setIsLiked(true);
      setLikesCount((prev) => prev + 1);
      await supabase.from("bite_likes").insert([{ bite_id: card.id, user_id: currentUserId }]);
    }
  };

  const handleSaveClick = async () => {
    if (!currentUserId) return;
    if (isSaved) {
      setIsSaved(false);
      setSavedCount((prev) => prev - 1);
      await supabase.from("bite_saves").delete().match({ bite_id: card.id, user_id: currentUserId });
    } else {
      setIsSaved(true);
      setSavedCount((prev) => prev + 1);
      await supabase.from("bite_saves").insert([{ bite_id: card.id, user_id: currentUserId }]);
    }
  };

  const cardImage = segmentImages[card.segment] || Earth;
  const bgColor = segmentColors[card.segment] || "bg-[var(--earth)]";

  return (
    <div className={`${bgColor} p-6 border-2 border-fyiBlack`}>
      <div className="bg-white p-6 flex flex-col gap-4 border-2 border-fyiBlack">
        <div className="grid grid-cols-12 gap-6 items-start">
          <div className="col-span-5 bg-[#EAEAEA] border-2 border-fyiBlack aspect-[3/2] flex items-center justify-center overflow-hidden">
            <img src={cardImage} alt={card.segment} className="w-full h-full object-cover" />
          </div>

          <div className="col-span-7 flex flex-col gap-4">
            <div className="flex justify-between items-center">
              <p className="font-space font-semibold text-sm text-fyiBlack/70">{card.segment}</p>
              <p className="font-space font-bold text-sm text-fyiBlack">#{card.id}</p>
            </div>

            <h2 className="font-space font-bold text-3xl lg:text-4xl text-fyiBlack leading-tight">
              {card.title}
            </h2>

            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="font-space font-bold text-sm text-fyiBlack underline text-left cursor-pointer w-fit hover:text-fyiRed"
            >
              {isExpanded ? "Show less..." : "Show more..."}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="overflow-hidden"
            >
              <div className="font-sans text-sm text-fyiBlack/90 flex flex-col gap-3 leading-relaxed pt-2 pb-2 border-t-2 border-dashed border-fyiBlack/20 whitespace-pre-line">
                <p>{card.content}</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="grid grid-cols-12 items-center gap-[20px] pt-4 border-t-2 border-fyiBlack">
          <div className="col-span-5">
            <button
              onClick={() => navigate(`/forum?biteId=${card.id}`)}
              className="bg-fyiYellow px-6 py-2.5 text-center flex justify-center items-center font-space font-bold text-fyiRed text-lg border-2 border-fyiBlack shadow-[4px_4px_0px_0px_color-mix(in_srgb,var(--black)_80%,transparent)] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all w-full sm:w-auto cursor-pointer"
            >
              Join Forum
            </button>
          </div>
          <div className="col-span-7">
            <div className="flex justify-between items-center gap-6 w-full">
              <div className="flex items-center gap-2">
                <img src={ProfilePic} alt="" className="h-[52px] w-auto border-2 border-fyiBlack" />
                <span className="font-space font-bold text-sm text-fyiBlack">{card.author_username}</span>
              </div>

              <div className="flex items-center gap-4 font-space font-bold text-sm text-fyiBlack">
                <button onClick={handleLikeClick} className="flex items-center gap-1.5 cursor-pointer hover:opacity-80 select-none">
                  <span>{likesCount}</span>
                  <img src={isLiked ? LikeFill : LikeOutline} alt="Like" className="w-5 h-5 object-contain" />
                </button>

                <button onClick={handleSaveClick} className="flex items-center gap-1.5 cursor-pointer hover:opacity-80 select-none">
                  <span>{savedCount}</span>
                  <img src={isSaved ? SaveFill : SaveOutline} alt="Save" className="w-5 h-5 object-contain" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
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
          userHasLiked: b.bite_likes?.some((l: { user_id: string }) => l.user_id === currentUserId) || false,
          userHasSaved: b.bite_saves?.some((s: { user_id: string }) => s.user_id === currentUserId) || false,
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
      <div className="flex-1 flex justify-center px-6 sm:px-[96px] pt-[9rem] pb-[4rem]">
        <div className="flex flex-col gap-8 w-full max-w-5xl">
          {loading ? (
            <p className="font-space font-bold text-center text-xl">Memuat Bites...</p>
          ) : cards.length === 0 ? (
            <p className="font-space font-bold text-center text-xl">Belum ada Bite. Yuk buat di halaman Write!</p>
          ) : (
            cards.map((card) => <DiscoverCard key={card.id} card={card} currentUserId={currentUserId} />)
          )}
        </div>
      </div>
      <ScrollIcon />
    </section>
  );
}