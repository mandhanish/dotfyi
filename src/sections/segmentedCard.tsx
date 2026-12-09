import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";

import Earth from "../assets/earth.png";
import Health from "../assets/health.png";
import Science from "../assets/science.png";
import History from "../assets/history.png";
import PopCulture from "../assets/popculture.png";

interface SegmentCardProps {
  selectedCategory: string;
  searchQuery: string;
}

interface BiteRow {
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

export default function SegmentCard({
  selectedCategory,
  searchQuery,
}: SegmentCardProps) {
  const navigate = useNavigate();
  const [items, setItems] = useState<BiteRow[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBites = async () => {
      setLoading(true);
      const { data, error } = await supabase
        .from("bites")
        .select("id, segment, title, content, author_username")
        .order("created_at", { ascending: false });

      if (!error && data) {
        setItems(data);
      }
      setLoading(false);
    };

    fetchBites();
  }, []);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return items.filter((item) => {
      const matchesCategory =
        selectedCategory === "All" || item.segment === selectedCategory;
      const matchesQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.content.toLowerCase().includes(q) ||
        item.segment.toLowerCase().includes(q) ||
        (item.author_username || "").toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [items, selectedCategory, searchQuery]);

  if (loading) {
    return (
      <p className="font-space font-bold text-center text-sm sm:text-lg py-10">
        Memuat Bites...
      </p>
    );
  }

  if (filteredItems.length === 0) {
    return (
      <p className="font-space font-bold text-center text-sm sm:text-lg py-10">
        Tidak ada Bite yang cocok.
      </p>
    );
  }

  return (
    <div className="grid grid-cols-2 min-[360px]:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2.5 sm:gap-4 lg:gap-5">
      {filteredItems.map((item) => {
        const bgColorClass = segmentColors[item.segment] || "bg-[var(--earth)]";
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
            className={`${bgColorClass} p-1.5 sm:p-2.5 lg:p-3 border-2 border-fyiBlack flex flex-col min-w-0 cursor-pointer transition-all duration-150 hover:-translate-y-1 hover:shadow-[4px_4px_0px_#000000] active:translate-y-0 active:shadow-none`}
          >
            <div className="bg-white border-2 border-fyiBlack p-2 sm:p-3 lg:p-3.5 flex-1 flex flex-col min-w-0">
              <div className="flex items-center justify-between gap-1 mb-1.5 sm:mb-2">
                <span className="font-space font-medium text-[8px] sm:text-[11px] text-fyiBlack/80 truncate">
                  {item.segment}
                </span>
                <span className="font-space font-bold text-[8px] sm:text-[11px] text-fyiBlack shrink-0">
                  #{item.id}
                </span>
              </div>

              <div
                className={`${bgColorClass} border-2 border-fyiBlack aspect-[4/3] overflow-hidden mb-2 sm:mb-3`}
              >
                <img
                  src={imgSrc}
                  alt={item.segment}
                  className="w-full h-full object-cover"
                />
              </div>

              <h3 className="font-space font-bold text-xs sm:text-base lg:text-lg text-fyiBlack leading-snug line-clamp-3 break-words">
                {item.title}
              </h3>
            </div>
          </article>
        );
      })}
    </div>
  );
}
