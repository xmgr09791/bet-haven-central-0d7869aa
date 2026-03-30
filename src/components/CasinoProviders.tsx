import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef } from "react";

const providers = Array.from({ length: 10 }, (_, i) => ({
  id: i + 1,
  img: `/images/providers/provider${i + 1}.webp`,
}));

export function CasinoProviders() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: "left" | "right") => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: dir === "left" ? -300 : 300,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="mt-1">
      {/* Section header */}
      <div className="flex items-center gap-2 bg-green-bar px-3 py-1.5">
        <span className="text-xs">🎰</span>
        <span className="text-[11px] font-bold uppercase tracking-wider text-primary-foreground">
          Casino Provider
        </span>
      </div>

      {/* Provider scroll */}
      <div className="relative bg-card">
        <button
          onClick={() => scroll("left")}
          className="absolute left-0 top-1/2 -translate-y-1/2 z-10 rounded-r bg-foreground/40 p-1 text-primary-foreground hover:bg-foreground/60"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        <div
          ref={scrollRef}
          className="flex gap-1 overflow-x-auto scrollbar-hide p-2"
        >
          {providers.map((p) => (
            <button
              key={p.id}
              className="shrink-0 w-[120px] md:w-[140px] rounded overflow-hidden hover:opacity-80 transition-opacity"
            >
              <img
                src={p.img}
                alt={`Provider ${p.id}`}
                className="h-full w-full object-cover aspect-[3/2]"
                loading="lazy"
              />
            </button>
          ))}
        </div>

        <button
          onClick={() => scroll("right")}
          className="absolute right-0 top-1/2 -translate-y-1/2 z-10 rounded-l bg-foreground/40 p-1 text-primary-foreground hover:bg-foreground/60"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
