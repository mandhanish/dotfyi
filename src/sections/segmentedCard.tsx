import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";

import Earth from "../assets/earth.png";
import Health from "../assets/health.png";
import Science from "../assets/science.png";
import History from "../assets/history.png";
import PopCulture from "../assets/popculture.png";

interface BiteCardItem {
  id: number;
  segment: string;
  title: string;
  content: string;
  author_username: string;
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

interface SegmentCardProps {
  selectedCategory: string;
  searchQuery: string;
}

export default function SegmentCard({ selectedCategory, searchQuery }: SegmentCardProps) {
  const navigate = useNavigate();
  const [bites, setBites] = useState<BiteCardItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBites = async () => {
      const { data } = await supabase
        .from("bites")
        .select("id, segment, title, content, author_username")
        .order("created_at", { ascending: false });
      if (data) setBites(data);
      setLoading(false);
    };
    fetchBites();
  }, []);

  const filteredBites = bites.filter((bite) => {
    const matchCategory = selectedCategory === "All" || bite.segment === selectedCategory;
    const matchSearch =
      bite.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      bite.content.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCategory && matchSearch;
  });

  if (loading) {
    return <p className="font-space font-bold text-lg">Memuat kategori...</p>;
  }

  if (filteredBites.length === 0) {
    return <p className="font-space font-bold text-lg">Tidak ada Bite yang cocok dengan pencarian/kategori ini.</p>;
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {filteredBites.map((bite) => {
        const bgColor = segmentColors[bite.segment] || "bg-[var(--earth)]";
        const imgSrc = segmentImages[bite.segment] || Earth;

        return (
          <div
            key={bite.id}
            className={`${bgColor} p-4 border-2 border-fyiBlack shadow-[4px_4px_0px_#000000] flex flex-col justify-between`}
          >
            <div className="bg-white p-4 border-2 border-fyiBlack flex flex-col gap-3 h-full justify-between">
              <div>
                <div className="aspect-[3/2] border-2 border-fyiBlack overflow-hidden mb-3">
                  <img src={imgSrc} alt={bite.segment} className="w-full h-full object-cover" />
                </div>
                <span className="font-space font-bold text-xs text-fyiBlack/70">{bite.segment}</span>
                <h3 className="font-space font-extrabold text-xl text-fyiBlack mt-1 line-clamp-2">
                  {bite.title}
                </h3>
                <p className="font-sans text-xs text-fyiBlack/80 mt-2 line-clamp-3">{bite.content}</p>
              </div>

              <div className="pt-3 mt-3 border-t-2 border-fyiBlack flex justify-between items-center">
                <span className="font-space font-bold text-xs text-fyiBlack">{bite.author_username}</span>
                <button
                  onClick={() => navigate(`/forum?biteId=${bite.id}`)}
                  className="bg-fyiYellow px-3 py-1.5 font-space font-bold text-xs text-fyiRed border-2 border-fyiBlack shadow-[2px_2px_0px_#000000] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all cursor-pointer"
                >
                  Join Forum
                </button>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}