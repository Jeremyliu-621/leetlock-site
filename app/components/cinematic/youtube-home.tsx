// A faithful-enough, deliberately low-text YouTube home that renders inside the
// browser viewport once the user finally earns their way through. Skeleton bars
// stand in for copy so the page reads as "loaded" without a wall of words.

function PlayBadge() {
  return (
    <span className="grid h-7 w-7 place-items-center rounded-full bg-[#ff0033] shadow-sm">
      <svg width="11" height="11" viewBox="0 0 16 16" fill="#fff" aria-hidden="true">
        <path d="M5 3.5 12 8l-7 4.5z" />
      </svg>
    </span>
  );
}

const THUMBS = [
  'linear-gradient(135deg,#f3d9b1,#e8a87c)',
  'linear-gradient(135deg,#cfe0c3,#9bbf9b)',
  'linear-gradient(135deg,#d8cde8,#b3a0d6)',
  'linear-gradient(135deg,#f6c6c0,#e89b94)',
  'linear-gradient(135deg,#bcd6e8,#8fb6d6)',
  'linear-gradient(135deg,#f0e0a8,#d6bf73)',
] as const;

function Bar({ w, dim }: { w: string; dim?: boolean }) {
  return <span className="block h-2 rounded-full" style={{ width: w, background: dim ? '#e4ded2' : '#cfc7ba' }} />;
}

export function YouTubeHome() {
  return (
    <div className="flex h-full flex-col bg-white text-[#0f0f0f]">
      {/* top bar */}
      <header className="flex shrink-0 items-center gap-4 border-b border-[#eee] px-4 py-2.5">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#606060" strokeWidth="2" aria-hidden="true">
          <path d="M3 6h18M3 12h18M3 18h18" strokeLinecap="round" />
        </svg>
        <div className="flex items-center gap-1">
          <span className="grid h-[18px] w-[26px] place-items-center rounded-[5px] bg-[#ff0033]">
            <svg width="12" height="12" viewBox="0 0 16 16" fill="#fff" aria-hidden="true">
              <path d="M5 3.5 12 8l-7 4.5z" />
            </svg>
          </span>
          <span className="text-[15px] font-bold tracking-tight">YouTube</span>
        </div>
        <div className="mx-auto flex w-full max-w-sm items-center">
          <div className="flex h-8 flex-1 items-center rounded-l-full border border-[#ccc] px-4 text-[13px] text-[#909090]">
            Search
          </div>
          <div className="grid h-8 w-12 place-items-center rounded-r-full border border-l-0 border-[#ccc] bg-[#f8f8f8]">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#606060" strokeWidth="2" aria-hidden="true">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3-3" strokeLinecap="round" />
            </svg>
          </div>
        </div>
        <span className="h-7 w-7 rounded-full bg-gradient-to-br from-[#f3d9b1] to-[#e8a87c]" aria-hidden="true" />
      </header>

      {/* chip row */}
      <div className="flex shrink-0 gap-2 border-b border-[#f2f2f2] px-4 py-2">
        {['All', 'Music', 'Coding', 'Live', 'Lo-fi', 'News'].map((c, i) => (
          <span
            key={c}
            className={`rounded-lg px-3 py-1 text-[12px] font-medium ${
              i === 0 ? 'bg-[#0f0f0f] text-white' : 'bg-[#f2f2f2] text-[#0f0f0f]'
            }`}
          >
            {c}
          </span>
        ))}
      </div>

      {/* grid */}
      <div className="scrollbar-thin grid grid-cols-2 gap-x-4 gap-y-5 overflow-y-auto p-4 sm:grid-cols-3">
        {THUMBS.map((bg, i) => (
          <div key={i}>
            <div
              className="relative aspect-video w-full overflow-hidden rounded-xl"
              style={{ background: bg }}
            >
              <span className="absolute inset-0 grid place-items-center opacity-90">
                <PlayBadge />
              </span>
              <span className="absolute bottom-1.5 right-1.5 rounded bg-black/75 px-1 py-0.5 text-[9px] font-medium text-white tabular-nums">
                1{i}:0{i}
              </span>
            </div>
            <div className="mt-2 flex gap-2.5">
              <span className="mt-0.5 h-7 w-7 shrink-0 rounded-full" style={{ background: bg }} aria-hidden="true" />
              <div className="flex-1 space-y-1.5 pt-0.5">
                <Bar w="92%" />
                <Bar w="55%" dim />
                <Bar w="38%" dim />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
