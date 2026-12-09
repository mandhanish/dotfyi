import { useState } from "react";
import NavbarComp from "../components/navbar";
import SearchIcon from "../assets/searchIcon.svg";
import SegmentCard from "../sections/segmentedCard";

export default function SegmentPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const categories = [
    "All",
    "Science & Technology",
    "History & Culture",
    "Lifestyle & Health",
    "Earth & Environment",
    "Pop Culture & Entertainment",
  ];

  const categoryActiveColors: Record<string, string> = {
    All: "bg-fyiYellow",
    "Science & Technology": "bg-[var(--science)]",
    "History & Culture": "bg-[var(--history)]",
    "Lifestyle & Health": "bg-[var(--health)]",
    "Earth & Environment": "bg-[var(--earth)]",
    "Pop Culture & Entertainment": "bg-[var(--pop)]",
  };

  return (
    <div className="relative min-h-dvh lg:h-screen w-full bg-grid-pattern flex flex-col justify-between px-3 sm:px-8 lg:px-[96px] pt-20 sm:pt-24 lg:pt-[102px] overflow-x-hidden lg:overflow-hidden">
      <NavbarComp />

      <div className="flex-1 flex flex-col min-h-0 mt-3 sm:mt-6">
        {/* Search & Filter Kategori */}
        <div className="w-full z-30">
          <div className="w-full md:w-9/12 lg:w-8/12">
            <div className="bg-fyiRed border-2 border-fyiBlack shadow-[2px_2px_0px_#000000]">
              <form
                onSubmit={(e) => e.preventDefault()}
                className="relative w-full"
              >
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="search..."
                  className="bg-fyiRed w-full px-3 sm:px-4 pr-10 py-2 text-xs sm:text-base text-white placeholder:text-white/80 outline-none font-sans"
                />
                <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                  <img
                    src={SearchIcon}
                    alt="Search"
                    className="h-4 w-4 sm:h-5 sm:w-5"
                  />
                </div>
              </form>
            </div>
          </div>

          <div className="flex flex-wrap lg:flex-nowrap items-center mt-2.5 sm:mt-3 gap-1.5 sm:gap-3 font-normal font-sans text-[10px] sm:text-[12px]">
            {categories.map((cat) => {
              const isActive = selectedCategory === cat;
              const activeColorClass =
                categoryActiveColors[cat] || "bg-fyiYellow";

              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-2 sm:px-4 py-1 shrink-0 border-2 border-fyiBlack transition-all cursor-pointer ${
                    isActive
                      ? `${activeColorClass} font-bold shadow-[2px_2px_0px_#000000] -translate-y-0.5`
                      : "bg-white hover:bg-black/5"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Grid Kartu Responsif */}
        <div className="flex-1 min-h-0 mt-4 sm:mt-6 lg:overflow-y-auto lg:overscroll-contain lg:pr-4 pb-8 sm:pb-10">
          <SegmentCard
            selectedCategory={selectedCategory}
            searchQuery={searchQuery}
          />
        </div>
      </div>
    </div>
  );
}