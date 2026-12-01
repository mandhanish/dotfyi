import NavbarComp from "../components/navbar";
import Img from "../assets/history.png";
import pfp from "../assets/pfp.png";

export default function ForumPage() {
  return (
    <>
      <NavbarComp />
      <section className="relative min-h-screen w-full bg-grid-pattern flex flex-col justify-between overflow-x-hidden">
        <div className="grid grid-cols-12 px-[96px] pt-[126px] gap-6">
          <div className="col-span-3 flex flex-col gap-3 overflow-y-auto h-[calc(87vh-100px)] pr-2 scrollbar-thin scrollbar-thumb-fyiRed scrollbar-track-fyiYellow">
            {Array(6)
              .fill(null)
              .map((_, index) => (
                <a href="/" key={index}>
                  <div className="bg-fyiYellow h-[88px] p-2.5 grid grid-cols-6 gap-2 border-2 border-fyiBlack shadow-[2px_2px_0px_#000000] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all">
                    <img
                      src={Img}
                      className="aspect-3/2 w-full h-full object-cover col-span-2 border-2 border-fyiBlack"
                      alt=""
                    />
                    <p className="font-space col-span-4 flex items-center text-xs font-bold leading-tight text-fyiBlack">
                      Shrimp heart is located inside their head
                    </p>
                  </div>
                </a>
              ))}
          </div>

          <div className="col-span-9 bg-fyiWhite border-2 border-fyiBlack shadow-[4px_4px_0px_#000000] flex flex-col h-[460px] relative overflow-hidden">
            <div className="bg-fyiYellow border-b-2 border-fyiBlack h-[56px] shrink-0 flex items-center justify-between px-6">
              <h2 className="font-space font-bold text-lg text-fyiBlack">
                Shrimp's heart is located inside their head
              </h2>
              <button className="bg-fyiRed text-white text-xs font-bold px-3 py-1.5 border-2 border-fyiBlack shadow-[2px_2px_0px_#000000] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all cursor-pointer">
                See Bite
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-6 flex flex-col gap-6 scrollbar-thin">
              <div className="flex items-end gap-3 justify-start w-full">
                <div className="w-10 h-10 bg-orange-500 overflow-hidden shrink-0 border-2 border-fyiBlack shadow-[2px_2px_0px_#000000]">
                  <img
                    src={pfp}
                    alt="Avatar"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex flex-col items-start max-w-[65%]">
                  <span className="text-xs font-bold text-fyiBlack mb-1 ml-1">
                    @alfacy
                  </span>
                  <div className="relative bg-[#FFEFCA] text-fyiBlack p-3 border-2 border-fyiBlack shadow-[2px_2px_0px_#000000]">
                    <p className="text-xs leading-relaxed font-sans font-medium">
                      Tapi berati organ vital lainnya juga numpuk di area situ
                      semua ya? Jadi penasaran gimana struktur dalamnya
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex items-end gap-3 justify-start w-full">
                <div className="w-10 h-10 bg-orange-500 overflow-hidden shrink-0 border-2 border-fyiBlack shadow-[2px_2px_0px_#000000]">
                  <img
                    src={pfp}
                    alt="Avatar"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex flex-col items-start max-w-[65%]">
                  <span className="text-xs font-bold text-fyiBlack mb-1 ml-1">
                    @jipeng
                  </span>
                  <div className="relative bg-[#FFEFCA] text-fyiBlack p-3 border-2 border-fyiBlack shadow-[2px_2px_0px_#000000]">
                    <p className="text-xs leading-relaxed font-sans font-medium">
                      Yup, bagian itu dinamakan cephalothorax. Cangkang kerasnya
                      (carapace) emang didesain khusus buat ngebantu
                      ngelindungin jantungnya dari benturan
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex items-end gap-3 justify-end w-full">
                <div className="flex flex-col items-end max-w-[65%]">
                  <span className="text-xs font-bold text-fyiBlack mb-1 mr-1">
                    @cnmsim
                  </span>
                  <div className="relative bg-[#FFB049] text-fyiBlack p-3 border-2 border-fyiBlack shadow-[2px_2px_0px_#000000]">
                    <p className="text-xs leading-relaxed font-sans font-medium">
                      Wah pantesan! Jadi cangkang bagian kepalanya emang lebih
                      tebel dibanding bagian ekornya ya
                    </p>
                  </div>
                </div>
                <div className="w-10 h-10 bg-orange-400 overflow-hidden shrink-0 border-2 border-fyiBlack shadow-[2px_2px_0px_#000000]">
                  <img
                    src={pfp}
                    alt="Avatar"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <div className="flex items-end gap-3 justify-start w-full">
                <div className="w-10 h-10 bg-orange-500 overflow-hidden shrink-0 border-2 border-fyiBlack shadow-[2px_2px_0px_#000000]">
                  <img
                    src={pfp}
                    alt="Avatar"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex flex-col items-start max-w-[65%]">
                  <span className="text-xs font-bold text-fyiBlack mb-1 ml-1">
                    @jipeng
                  </span>
                  <div className="relative bg-[#FFEFCA] text-fyiBlack p-3 border-2 border-fyiBlack shadow-[2px_2px_0px_#000000]">
                    <p className="text-xs leading-relaxed font-sans font-medium">
                      kerenn kan udangg!!
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-4 bg-[#FFF8E7] border-t-2 border-fyiBlack shrink-0">
              <form
                onSubmit={(e) => e.preventDefault()}
                className="flex items-center gap-3"
              >
                <input
                  type="text"
                  placeholder="Write your comment..."
                  className="flex-1 bg-white border-2 border-fyiBlack p-2.5 text-xs text-fyiBlack placeholder:text-fyiBlack/50 outline-none shadow-[2px_2px_0px_#000000]"
                />
                <button
                  type="submit"
                  className="w-10 h-10 bg-fyiRed border-2 border-fyiBlack flex items-center justify-center text-white shadow-[2px_2px_0px_#000000] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all cursor-pointer shrink-0"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="w-4 h-4"
                  >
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
