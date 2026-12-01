import { useState } from "react";
import NavbarComp from "../components/navbar";

// Import gambar per segmen
import EarthImg from "../assets/earth.png";
import HealthImg from "../assets/health.png";
import ScienceImg from "../assets/science.png";
import HistoryImg from "../assets/history.png";
import PopImg from "../assets/popculture.png";

// Pemetaan Gambar berdasarkan nama Segmen
const segmentImages: { [key: string]: string } = {
  "Earth & Environment": EarthImg,
  "Lifestyle & Health": HealthImg,
  "Science & Technology": ScienceImg,
  "History & Culture": HistoryImg,
  "Pop Culture & Entertainment": PopImg,
};

// Pemetaan Warna Background Preview Box berdasarkan Segmen
const segmentBgColors: { [key: string]: string } = {
  "Earth & Environment": "bg-[var(--earth)]",
  "Lifestyle & Health": "bg-[var(--health)]",
  "Science & Technology": "bg-[var(--science)]",
  "History & Culture": "bg-[var(--history)]",
  "Pop Culture & Entertainment": "bg-[var(--pop)]",
};

export default function WritePage() {
  const [segment, setSegment] = useState("Earth & Environment");
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");

  const currentImage = segmentImages[segment] || EarthImg;
  const currentBgColor = segmentBgColors[segment] || "bg-[var(--earth)]";

  return (
    <>
      <NavbarComp />
      <section className="relative min-h-screen w-full bg-grid-pattern flex flex-col justify-between overflow-x-hidden">
        <div className="flex-1 flex px-6 sm:px-[96px] pt-[126px] pb-12 items-center justify-center">
          
          <div className="bg-fyiRed w-full  border-2 p-6 border-fyiBlack shadow-[6px_6px_0px_#000000]">
            <div className="bg-[#FFF8E7] w-full border-2 border-fyiBlack grid grid-cols-12 gap-8 p-8 items-start">
              
              <div className="col-span-12 md:col-span-5 flex flex-col gap-4">
                <div
                  className={`${currentBgColor} border-2 border-fyiBlack overflow-hidden flex items-center justify-center transition-colors duration-300 p-4`}
                >
                  <img
                    src={currentImage}
                    alt={segment}
                    className="w-[378px] h-[228px] object-cover "
                  />
                </div>
                <button className="bg-fyiYellow border-2 border-fyiBlack font-space font-extrabold text-2xl text-fyiRed py-3 shadow-[3px_3px_0px_#000000] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all cursor-pointer">
                  Post Bite
                </button>
              </div>

              <div className="col-span-12 md:col-span-7 flex flex-col gap-4 items-start w-full">
                
                <div className="relative inline-block w-auto">
                  <select
                    value={segment}
                    onChange={(e) => setSegment(e.target.value)}
                    className="appearance-none bg-fyiYellow border-2 border-fyiBlack px-4 py-2 pr-10 font-space font-bold text-sm text-fyiBlack outline-none cursor-pointer shadow-[2px_2px_0px_#000000]"
                  >
                    <option value="Earth & Environment">Earth & Environment</option>
                    <option value="Science & Technology">Science & Technology</option>
                    <option value="History & Culture">History & Culture</option>
                    <option value="Lifestyle & Health">Lifestyle & Health</option>
                    <option value="Pop Culture & Entertainment">Pop Culture & Entertainment</option>
                  </select>
                  
                  <div className="absolute inset-y-0 right-0 flex items-center px-3 pointer-events-none text-fyiBlack">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="w-4 h-4 stroke-[3]"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>

                <div className="w-full">
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Write Funfact..."
                    className="w-full bg-[#FFEAC1] border-2 border-fyiBlack p-3 font-space font-bold text-base text-fyiBlack placeholder:text-fyiBlack/40 outline-none shadow-[2px_2px_0px_#000000]"
                  />
                </div>

                <div className="w-full ">
                  <textarea
                    
                    value={desc}
                    onChange={(e) => setDesc(e.target.value)}
                    placeholder="Desc..."
                    className="w-full h-[217px] bg-[#FFEAC1] border-2 border-fyiBlack p-3 font-sans text-sm text-fyiBlack placeholder:text-fyiBlack/40 outline-none shadow-[2px_2px_0px_#000000] resize-none"
                  />
                </div>

              </div>

            </div>
          </div>

        </div>
      </section>
    </>
  );
}