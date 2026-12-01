import Earth from "../assets/earth.png";
import Health from "../assets/health.png";
import Science from "../assets/science.png";
import History from "../assets/history.png";
import PopCulture from "../assets/popculture.png";

const segmentImages: { [key: string]: string } = {
  "Earth & Environment": Earth,
  "Lifestyle & Health": Health,
  "Science & Technology": Science,
  "History & Culture": History,
  "Pop Culture & Entertainment": PopCulture,
};

    const segmentBgColors: { [key: string]: string } = {
  "Earth & Environment": "bg-[var(--earth)]",
  "Lifestyle & Health": "bg-[var(--health)]",
  "Science & Technology": "bg-[var(--science)]",
  "History & Culture": "bg-[var(--history)]",
  "Pop Culture & Entertainment": "bg-[var(--pop)]",
};

const allSegmentCards = [
  {
    id: 1,
    segment: "Lifestyle & Health",
    number: "#104",
    title: "Chewing gum boosts concentration",
    image: Health,
  },
  {
    id: 2,
    segment: "History & Culture",
    number: "#304",
    title: "Oxford is older than the Aztec Empire",
    image: History,
  },
  {
    id: 3,
    segment: "Science & Technology",
    number: "#404",
    title: "Wi-Fi isn't short for Wireless Fidelity",
    image: Science,
  },
  {
    id: 4,
    segment: "Earth & Environment",
    number: "#204",
    title: "Shrimp's heart is located in their head",
    image: Earth,
  },
  {
    id: 5,
    segment: "Pop Culture & Entertainment",
    number: "#504",
    title: "Mario was originally named Jumpman",
    image: PopCulture,
  },
  {
    id: 6,
    segment: "Lifestyle & Health",
    number: "#104",
    title: "Chewing gum boosts concentration",
    image: Health,
  },
  {
    id: 7,
    segment: "History & Culture",
    number: "#304",
    title: "Oxford is older than the Aztec Empire",
    image: History,
  },
  {
    id: 8,
    segment: "Science & Technology",
    number: "#404",
    title: "Wi-Fi isn't short for Wireless Fidelity",
    image: Science,
  },
  {
    id: 9,
    segment: "Earth & Environment",
    number: "#204",
    title: "Shrimp's heart is located in their head",
    image: Earth,
  },
  {
    id: 10,
    segment: "Pop Culture & Entertainment",
    number: "#504",
    title: "Mario was originally named Jumpman",
    image: PopCulture,
  },
  {
    id: 11,
    segment: "Earth & Environment",
    number: "#204",
    title: "Shrimp's heart is located in their head",
    image: Earth,
  },
  {
    id: 12,
    segment: "Pop Culture & Entertainment",
    number: "#504",
    title: "Mario was originally named Jumpman",
    image: PopCulture,
  },
  {
    id: 13,
    segment: "Earth & Environment",
    number: "#204",
    title: "Shrimp's heart is located in their head",
    image: Earth,
  },
  {
    id: 14,
    segment: "Pop Culture & Entertainment",
    number: "#504",
    title: "Mario was originally named Jumpman",
    image: PopCulture,
  },
];

interface SegmentedCardProps {
  selectedCategory: string;
  searchQuery: string;
}

export default function SegmentedCard({ selectedCategory, searchQuery }: SegmentedCardProps) {
  const filteredCards = allSegmentCards.filter((card) => {
    const matchesCategory =
      selectedCategory === "All" || card.segment === selectedCategory;
    const matchesSearch = card.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  if (filteredCards.length === 0) {
    return (
      <div className="col-span-full py-12 text-center font-sans text-fyiBlack/75 text-sm">
        No facts found matching your criteria.
      </div>
    );
  }

  return (

    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
      {filteredCards.map((card) => {
        const cardBgColor = segmentBgColors[card.segment] || "bg-[var(--earth)]";
        const cardImage = segmentImages[card.segment] || Earth;

        return (
          <div
            key={card.id}
            className={`${cardBgColor} p-3 border-2 border-fyiBlack shadow-[2px_2px_0px_#000000] flex flex-col justify-between`}
          >
            <div className="bg-white px-3 py-3 flex flex-col justify-between h-full gap-3 border-2 border-fyiBlack">
              <div className="flex justify-between items-start gap-1">
                <p className="font-sans text-[10px] font-semibold leading-tight">
                  {card.segment}
                </p>
                <p className="font-sans text-[10px] font-semibold shrink-0">
                  {card.number}
                </p>
              </div>

              <div className="border border-fyiBlack overflow-hidden bg-[#EAEAEA]">
                <img
                  src={cardImage}
                  alt={card.segment}
                  className="w-full h-full object-cover"
                />
              </div>

              <div>
                <p className="text-[13px] font-bold leading-snug line-clamp-2">
                  {card.title}
                </p>
              </div>

              <button className="mt-2 font-sans text-fyiRed bg-fyiYellow text-center flex justify-center items-center font-bold text-xs py-2 border-2 border-fyiBlack shadow-[2px_2px_0px_#000000] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all cursor-pointer">
                Open Bite
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}