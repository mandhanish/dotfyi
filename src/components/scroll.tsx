export default function ScrollIcon() {
  return (
    <>
      <div className="fixed bottom-6 right-2 z-50 hidden md:flex items-center gap-2 select-none bg-fyiWhite border-2 border-fyiBlack px-2 py-2 ">
        <span className="font-space font-bold text-xs text-fyiBlack">
          Scroll
        </span>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={3}
          stroke="currentColor"
          className="w-4 h-4 text-fyiBlack animate-bounce"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M19.5 13.5 12 21m0 0-7.5-7.5M12 21V3"
          />
        </svg>
      </div>
    </>
  );
}
