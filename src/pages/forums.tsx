import { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import NavbarComp from "../components/navbar";
import { supabase } from "../lib/supabase";

import Earth from "../assets/earth.png";
import Health from "../assets/health.png";
import Science from "../assets/science.png";
import History from "../assets/history.png";
import PopCulture from "../assets/popculture.png";
import pfp from "../assets/pfp.png";

interface BiteTopic {
  id: number;
  title: string;
  segment: string;
}

interface ForumComment {
  id: number;
  bite_id: number;
  user_id: string | null;
  username: string;
  message: string;
}

const segmentImages: Record<string, string> = {
  "Earth & Environment": Earth,
  "Lifestyle & Health": Health,
  "Science & Technology": Science,
  "History & Culture": History,
  "Pop Culture & Entertainment": PopCulture,
};

export default function ForumPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [bites, setBites] = useState<BiteTopic[]>([]);
  const [selectedBite, setSelectedBite] = useState<BiteTopic | null>(null);
  const [comments, setComments] = useState<ForumComment[]>([]);
  const [newComment, setNewComment] = useState("");

  const currentUserId = localStorage.getItem("userId");
  const currentUsername = localStorage.getItem("username") || "@user";

  useEffect(() => {
    const loadBites = async () => {
      const { data } = await supabase.from("bites").select("id, title, segment").order("created_at", { ascending: false });
      if (data && data.length > 0) {
        setBites(data);
        const biteIdParam = searchParams.get("biteId");
        const found = biteIdParam ? data.find((b) => String(b.id) === biteIdParam) : data[0];
        setSelectedBite(found || data[0]);
      }
    };
    loadBites();
  }, [searchParams]);

  useEffect(() => {
    if (!selectedBite) return;

    const loadComments = async () => {
      const { data } = await supabase
        .from("forum_comments")
        .select("*")
        .eq("bite_id", selectedBite.id)
        .order("created_at", { ascending: true });
      if (data) setComments(data);
    };
    loadComments();

    const channel = supabase
      .channel(`forum-${selectedBite.id}`)
      .on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table: "forum_comments", filter: `bite_id=eq.${selectedBite.id}` },
        (payload) => {
          setComments((prev) => [...prev, payload.new as ForumComment]);
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [selectedBite]);

  const handleSendComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim() || !selectedBite) return;

    const messageToSend = newComment;
    setNewComment("");

    await supabase.from("forum_comments").insert([
      {
        bite_id: selectedBite.id,
        user_id: currentUserId,
        username: currentUsername,
        message: messageToSend,
      },
    ]);
  };

  return (
    <>
      <NavbarComp />
      <section className="relative min-h-screen w-full bg-grid-pattern flex flex-col justify-between overflow-x-hidden">
        <div className="grid grid-cols-12 px-[96px] pt-[126px] gap-6">
          <div className="col-span-3 flex flex-col gap-3 overflow-y-auto h-[calc(87vh-100px)] pr-2">
            {bites.map((bite) => (
              <div
                key={bite.id}
                onClick={() => setSelectedBite(bite)}
                className={`cursor-pointer h-[88px] p-2.5 grid grid-cols-6 gap-2 border-2 border-fyiBlack shadow-[2px_2px_0px_#000000] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all ${
                  selectedBite?.id === bite.id ? "bg-fyiRed text-white" : "bg-fyiYellow text-fyiBlack"
                }`}
              >
                <img
                  src={segmentImages[bite.segment] || History}
                  className="aspect-3/2 w-full h-full object-cover col-span-2 border-2 border-fyiBlack"
                  alt=""
                />
                <p className="font-space col-span-4 flex items-center text-xs font-bold leading-tight">
                  {bite.title}
                </p>
              </div>
            ))}
          </div>

          <div className="col-span-9 bg-fyiWhite border-2 border-fyiBlack shadow-[4px_4px_0px_#000000] flex flex-col h-[460px] relative overflow-hidden">
            <div className="bg-fyiYellow border-b-2 border-fyiBlack h-[56px] shrink-0 flex items-center justify-between px-6">
              <h2 className="font-space font-bold text-lg text-fyiBlack">
                {selectedBite ? selectedBite.title : "Pilih topik di sebelah kiri"}
              </h2>
              <button
                onClick={() => navigate("/discover")}
                className="bg-fyiRed text-white text-xs font-bold px-3 py-1.5 border-2 border-fyiBlack shadow-[2px_2px_0px_#000000] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all cursor-pointer"
              >
                See Bite
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-6 flex flex-col gap-6">
              {comments.length === 0 ? (
                <p className="text-center text-xs text-fyiBlack/50 font-sans">Belum ada diskusi. Mulai komentar pertama!</p>
              ) : (
                comments.map((c) => {
                  const isMe = c.user_id === currentUserId;
                  return isMe ? (
                    <div key={c.id} className="flex items-end gap-3 justify-end w-full">
                      <div className="flex flex-col items-end max-w-[65%]">
                        <span className="text-xs font-bold text-fyiBlack mb-1 mr-1">{c.username}</span>
                        <div className="bg-[#FFB049] text-fyiBlack p-3 border-2 border-fyiBlack shadow-[2px_2px_0px_#000000]">
                          <p className="text-xs leading-relaxed font-sans font-medium">{c.message}</p>
                        </div>
                      </div>
                      <div className="w-10 h-10 bg-orange-400 overflow-hidden shrink-0 border-2 border-fyiBlack shadow-[2px_2px_0px_#000000]">
                        <img src={pfp} alt="Avatar" className="w-full h-full object-cover" />
                      </div>
                    </div>
                  ) : (
                    <div key={c.id} className="flex items-end gap-3 justify-start w-full">
                      <div className="w-10 h-10 bg-orange-500 overflow-hidden shrink-0 border-2 border-fyiBlack shadow-[2px_2px_0px_#000000]">
                        <img src={pfp} alt="Avatar" className="w-full h-full object-cover" />
                      </div>
                      <div className="flex flex-col items-start max-w-[65%]">
                        <span className="text-xs font-bold text-fyiBlack mb-1 ml-1">{c.username}</span>
                        <div className="bg-[#FFEFCA] text-fyiBlack p-3 border-2 border-fyiBlack shadow-[2px_2px_0px_#000000]">
                          <p className="text-xs leading-relaxed font-sans font-medium">{c.message}</p>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            <div className="p-4 bg-[#FFF8E7] border-t-2 border-fyiBlack shrink-0">
              <form onSubmit={handleSendComment} className="flex items-center gap-3">
                <input
                  type="text"
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  placeholder="Write your comment..."
                  className="flex-1 bg-white border-2 border-fyiBlack p-2.5 text-xs text-fyiBlack placeholder:text-fyiBlack/50 outline-none shadow-[2px_2px_0px_#000000]"
                />
                <button
                  type="submit"
                  className="w-10 h-10 bg-fyiRed border-2 border-fyiBlack flex items-center justify-center text-white shadow-[2px_2px_0px_#000000] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all cursor-pointer shrink-0"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                    <path d="M3.4 20.4l17.45-7.48a1 1 0 000-1.84L3.4 3.6a.993.993 0 00-1.39.91L2 9.12c0 .5.37.93.87.98L15 12 2.87 13.9c-.5.05-.87.48-.87.98l.01 4.61c0 .69.73 1.17 1.39.91z" />
                  </svg>
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}