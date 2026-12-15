import { useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  Sparkles,
  ArrowRight,
  Images,
  ChevronLeft,
  ChevronRight,
  Flame,
} from "lucide-react";
import CardSwap from "./CardSwap";
import { GALLERY_ITEMS } from "../data/templeData";

export default function GallerySection() {
  const swapRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const cardItems = useMemo(
    () =>
      GALLERY_ITEMS.map((item) => ({
        title: `${item.title} • ${item.subtitle}`,
        image: item.src,
        alt: item.alt,
        icon: <Flame size={14} className="text-[#E5B84B]" />,
      })),
    []
  );

  const currentItem = GALLERY_ITEMS[activeIndex] ?? GALLERY_ITEMS[0];

  return (
    <section
      id="gallery"
      className="relative py-20 bg-gradient-to-br from-[#240707] via-[#3B0D0D] to-[#1A0606] text-[#FFFBF5] border-t border-[#D4AF37]/40 z-10 overflow-hidden"
    >
      {/* Subtle Ambient Saffron Glow */}
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[520px] h-[520px] bg-[#C84B11]/15 rounded-full blur-[140px] pointer-events-none" />

      <div className="relative z-10 max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
          {/* Left Column: Compact Heading, Active Photo Info, Controls & View All */}
          <div className="lg:col-span-4 text-center lg:text-left space-y-5">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-[#E5B84B]">
              <Sparkles className="w-4 h-4 text-[#D4AF37]" />
              <span>Divine Glimpses</span>
            </div>

            <h2 className="font-royal text-3xl sm:text-4xl lg:text-5xl font-bold text-[#FFFBF5] leading-tight">
              Our{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#E5B84B] via-[#F7E7C6] to-[#D4AF37]">
                Gallery
              </span>
            </h2>

            <div className="gold-divider w-28 mx-auto lg:mx-0" />

            <p className="text-sm sm:text-base text-[#E8D5B5] leading-relaxed">
              Witness sacred moments of Nitya Sindoora Alankaram, evening Maha
              Harathi, and grand temple utsavalu. Drag or click any card to
              flip through the stack.
            </p>

            {/* Current Active Card Info + Manual Controls */}
            <div className="bg-white/5 border border-[#D4AF37]/35 backdrop-blur-sm rounded-2xl p-4 flex items-center justify-between gap-3">
              <div className="text-left min-w-0">
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#E5B84B] font-semibold">
                  {String(activeIndex + 1).padStart(2, "0")} /{" "}
                  {String(GALLERY_ITEMS.length).padStart(2, "0")} •{" "}
                  {currentItem.category}
                </p>
                <p className="font-royal text-base sm:text-lg font-bold text-[#FFFBF5] truncate mt-0.5">
                  {currentItem.title}
                </p>
                <p className="text-xs text-[#D6C2A8] truncate">
                  {currentItem.subtitle}
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => swapRef.current?.prev()}
                  aria-label="Previous photo"
                  className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#C84B11] border border-[#D4AF37]/50 text-[#FFFBF5] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() => swapRef.current?.next()}
                  aria-label="Next photo"
                  className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#C84B11] border border-[#D4AF37]/50 text-[#FFFBF5] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* View All Gallery Button */}
            <div className="pt-1">
              <Link
                to="/gallery"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#C84B11] hover:bg-[#E05A1E] text-white text-sm sm:text-base font-semibold border border-[#D4AF37]/70 shadow-lg shadow-[#C84B11]/30 transition-all hover:-translate-y-0.5"
              >
                <Images className="w-4 h-4" />
                View All Gallery
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Right Column: Enlarged React Bits CardSwap Stack */}
          <div className="lg:col-span-8 w-full h-[430px] sm:h-[530px] lg:h-[640px] relative">
            <CardSwap
              ref={swapRef}
              items={cardItems}
              theme="temple"
              width={600}
              height={430}
              cardDistance={44}
              verticalDistance={44}
              depth={80}
              skewAmount={4}
              visibleCards={4}
              delay={3800}
              autoplay={true}
              pauseOnHover={true}
              draggable={true}
              cardRadius={20}
              onChange={(idx) => setActiveIndex(idx)}
            />
          </div>
        </div>
      </div>
    </section>
  );
}