import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "../components/navbar";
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
import ScrollIcon from "../components/scroll"

const segmentImages: { [key: string]: string } = {
  "Earth & Environment": Earth,
  "Lifestyle & Health": Health,
  "Science & Technology": Science, 
  "History & Culture": History,
  "Pop Culture & Entertainment": PopCulture,
};

const dummyCards = [
  {
    id: 1,
    segment: "Earth & Environment",
    segmentColor: "bg-[var(--earth)]",
    number: "#204",
    title: "Shrimp's heart is located inside their head",
    content: [
      "The answer, of course, comes down to biology: which means that Shrimp School is back in session! According to Telangana Today, shrimp have their hearts – along with other vital organs such as their stomach and ventral nerve cord – inside of their heads due to the safety this part of the body provides over the tail-end.",
      "If you’ve ever prepared head-on shrimp, then you’ll know that the head and thorax are the thickest and hardest parts of the body. This section, known as the cephalic portion, is covered with a thick protective substance, known as an exoskeleton. This exoskeleton guards the shrimp’s internal organs against harm, as damage to any of them could be fatal.",
    ],
    author: "@rabbitwabwc",
    likes: 542,
    bookmarks: 40,
  },
  {
    id: 2,
    segment: "Lifestyle & Health",
    segmentColor: "bg-[var(--health)]",
    number: "#205",
    title: "Tomato is a fruits, not a vegetables",
    content: [
      "Venus takes 243 Earth days to rotate on its axis once, which is the slowest rotation of any planet in the Solar System. However, it only takes about 225 Earth days to complete one orbit around the Sun.",
      "This bizarre phenomenon means that a full day-night cycle on Venus lasts longer than its entire trip around the Sun!",
    ],
    author: "@stargazer",
    likes: 890,
    bookmarks: 124,
  },
  {
    id: 3,
    segment: "Science & Technology",
    segmentColor: "bg-[var(--science)]",
    number: "#206",
    title: "The first computer mouse was made of wood",
    content: [
      "Invented by Douglas Engelbart in 1964, the very first computer prototype mouse was carved out of a block of wood with two metal wheels on the bottom.",
      "It was bulky, difficult to maneuver compared to modern optical mice, but it revolutionized how humans interact with computers forever.",
    ],
    author: "@techgeek",
    likes: 412,
    bookmarks: 55,
  },
  {
    id: 4,
    segment: "History & Culture",
    segmentColor: "bg-[var(--history)]",
    number: "#207",
    title: "Cleopatra lived closer to the iPhone than the Pyramids",
    content: [
      "Ancient Egyptian pyramids were already ancient history by the time Cleopatra ruled Egypt. The Great Pyramid of Giza was built around 2500 BCE.",
      "Cleopatra lived around 30 BCE, which is closer to the modern era and the invention of smartphones than to the construction of the pyramids.",
    ],
    author: "@historybuff",
    likes: 1250,
    bookmarks: 310,
  },
  {
    id: 5,
    segment: "Pop Culture & Entertainment",
    segmentColor: "bg-[var(--pop)]",
    number: "#208",
    title: "Octopuses have three hearts and blue blood",
    content: [
      "Two of their hearts pump blood exclusively to the gills, while the third pumps it to the rest of the body. When an octopus swims, the heart that pumps to the body actually stops beating!",
      "Because of this, octopuses much prefer crawling over swimming, as swimming exhausts them very quickly.",
    ],
    author: "@zoolover",
    likes: 673,
    bookmarks: 88,
  },
];

function DiscoverCard({ card }: { card: (typeof dummyCards)[0] }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [likesCount, setLikesCount] = useState(card.likes);
  const [isSaved, setIsSaved] = useState(false);
  const [savedCount, setSavedCount] = useState(card.bookmarks);

  const handleLikeClick = () => {
    if (isLiked) {
      setIsLiked(false);
      setLikesCount(likesCount - 1);
    } else {
      setIsLiked(true);
      setLikesCount(likesCount + 1);
    }
  };

  const handleSaveClick = () => {
    if (isSaved) {
      setIsSaved(false);
      setSavedCount(savedCount - 1);
    } else {
      setIsSaved(true);
      setSavedCount(savedCount + 1);
    }
  };

  const cardImage = segmentImages[card.segment] || Earth;

  return (
    <div
      className={`${card.segmentColor} p-6 mx-[0px] border-2 border-fyiBlack `}
    >
      <div className="bg-white p-6 flex flex-col gap-4 border-2 border-fyiBlack">
        <div className="grid grid-cols-12 gap-6 items-start">
          <div className="col-span-5 bg-[#EAEAEA] border-2 border-fyiBlack aspect-[3/2] flex items-center justify-center overflow-hidden">
            <img
              src={cardImage}
              alt={card.segment}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="col-span-7 flex flex-col gap-4">
            <div className="flex justify-between items-center">
              <p className="font-space font-semibold text-sm text-fyiBlack/70">
                {card.segment}
              </p>
              <p className="font-space font-bold text-sm text-fyiBlack">
                {card.number}
              </p>
            </div>

            <h2 className="font-space font-bold text-3xl lg:text-4xl text-fyiBlack leading-tight">
              {card.title}
            </h2>

            <div>
              <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="font-space font-bold text-sm text-fyiBlack underline text-left cursor-pointer w-fit hover:text-fyiRed"
              >
                {isExpanded ? "Show less..." : "Show more..."}
              </button>
            </div>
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
              <div className="font-sans text-sm text-fyiBlack/90 flex flex-col gap-3 leading-relaxed pt-2 pb-2 border-t-2 border-dashed border-fyiBlack/20">
                {card.content.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="grid grid-cols-12 sm:flex-row items-center gap-[20px] pt-4 border-t-2 border-fyiBlack">
          <div className="col-span-5">
            <button className="bg-fyiYellow px-6 col-span-3 py-2.5 text-center flex justify-center items-center font-space font-bold text-fyiRed text-lg border-2 border-fyiBlack shadow-[4px_4px_0px_0px_color-mix(in_srgb,var(--black)_80%,transparent)] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all w-full sm:w-auto cursor-pointer">
              Join Forum
            </button>
          </div>
          <div className="col-span-7 ">
            <div className="flex justify-between items-center gap-6 w-full sm:w-auto">
              <div className="flex items-center gap-2">
                <img src={ProfilePic} alt="" className="h-[52px] w-auto border-2 border-fyiBlack " />
                <span className="font-space font-bold text-sm text-fyiBlack">
                  {card.author}
                </span>
              </div>

              <div className="flex items-center gap-4 font-space font-bold text-sm text-fyiBlack">
                <button
                  onClick={handleLikeClick}
                  className="flex items-center gap-1.5 cursor-pointer hover:opacity-80 transition-opacity select-none"
                >
                  <span>{likesCount}</span>
                  <img
                    src={isLiked ? LikeFill : LikeOutline}
                    alt="Like"
                    className="w-5 h-5 object-contain"
                  />
                </button>

                <button
                  onClick={handleSaveClick}
                  className="flex items-center gap-1.5 cursor-pointer hover:opacity-80 transition-opacity select-none"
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
        </div>
      </div>
    </div>
  );
}

export default function Discover() {
  return (
    <>
      <section className="relative min-h-screen w-full bg-grid-pattern flex flex-col justify-between overflow-x-hidden">
        <Navbar />

        <div className="flex-1 flex justify-center px-6 sm:px-[96px] pt-[9rem] pb-[4rem]">
          <div className="flex flex-col gap-8">
            {dummyCards.map((card) => (
              <DiscoverCard key={card.id} card={card} />
            ))}
          </div>
        </div>

        <ScrollIcon />
      </section>
    </>
  );
}
