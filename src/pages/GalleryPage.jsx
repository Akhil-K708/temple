import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Sparkles,
  ArrowLeft,
  X,
  ZoomIn,
  Flame,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import HoloCard from "../components/HoloCard";
import { GALLERY_ITEMS } from "../data/templeData";

const CATEGORIES = ["All", "Temple", "Rituals", "Festivals"];

const getHoloImageUrl = (src) => {
  if (src.includes("images.unsplash.com")) {
    return src.replace("w=900", "w=640&h=800");
  }
  return src;
};

export default function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const filteredItems =
    selectedCategory === "All"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === selectedCategory);

  const activeImage =
    lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  useEffect(() => {
    if (lightboxIndex === null) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") {
        setLightboxIndex((prev) => (prev + 1) % filteredItems.length);
      }
      if (e.key === "ArrowLeft") {
        setLightboxIndex(
          (prev) => (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxIndex, filteredItems.length]);

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    setLightboxIndex(null);
  };

  return (
    <main className="bg-[#FAF6F0] min-h-screen">
      {/* Page Hero Banner */}
      <section className="relative pt-32 pb-16 bg-gradient-to-br from-[#240707] via-[#3B0D0D] to-[#1A0606] text-[#FFFBF5] border-b border-[#D4AF37]/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-[#E5B84B]">
            <Sparkles className="w-4 h-4 text-[#D4AF37]" />
            <span>Sacred Moments</span>
          </div>
          <h1 className="font-royal text-3xl sm:text-5xl font-bold mt-2">
            Temple Photo Gallery
          </h1>
          <div className="gold-divider max-w-[200px] mx-auto my-4" />
          <p className="text-sm sm:text-base text-[#E8D5B5] max-w-2xl mx-auto">
            Witness the divine beauty of Sri Veeranjaneya Swamy Devasthanam,
            daily pooja rituals, and grand festival celebrations. Click any card
            to view in full size.
          </p>
        </div>
      </section>

      {/* Filters & HoloCard Grid */}
      <section className="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-12">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#4A1212] hover:text-[#C84B11] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>

          <div className="flex flex-wrap items-center gap-2">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => handleCategoryChange(category)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  selectedCategory === category
                    ? "bg-[#C84B11] text-white border border-[#D4AF37]/70 shadow-sm"
                    : "bg-white text-[#4A1212] border border-[#E8D5B5] hover:border-[#D4AF37]"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Uniform-Size Golden HoloCard Photo Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10">
          {filteredItems.map((item, idx) => (
            <div
              key={`${item.title}-${idx}`}
              role="button"
              tabIndex={0}
              onClick={() => setLightboxIndex(idx)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setLightboxIndex(idx);
                }
              }}
              className="flex flex-col items-center text-center group cursor-pointer outline-none"
            >
              {/* 3D Interactive Golden HoloCard */}
              <div className="relative flex justify-center w-full">
                <HoloCard
                  image={getHoloImageUrl(item.src)}
                  alt={item.alt}
                  preset="gold"
                  foilColor="#f3df9e"
                  intensity={0.55}
                  edgeSparkle={0.85}
                  frame={3.5}
                  glare={0.45}
                  width={280}
                  aspectRatio={0.8}
                  radius={20}
                  tiltMax={12}
                  hoverScale={1.03}
                  idle={true}
                  shadow={true}
                />

                {/* Subtle Zoom Hint on Hover */}
                <span className="pointer-events-none absolute bottom-3 right-1/2 translate-x-1/2 px-3 py-1 rounded-full bg-[#240707]/85 border border-[#D4AF37]/60 text-[#F3DF9E] text-[11px] font-semibold inline-flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity shadow-lg">
                  <ZoomIn className="w-3.5 h-3.5 text-[#D4AF37]" />
                  Click to Enlarge
                </span>
              </div>

              {/* Photo Details Below HoloCard */}
              <div className="mt-5 w-full max-w-[280px] flex flex-col items-center">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#E8D5B5] text-[11px] font-semibold text-[#C84B11] uppercase tracking-wider">
                  <Flame className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>{item.category}</span>
                </div>

                <h3 className="font-royal text-lg font-bold text-[#4A1212] mt-2.5 group-hover:text-[#C84B11] transition-colors">
                  {item.title}
                </h3>

                <p className="text-xs text-[#6B5B53] mt-0.5">{item.subtitle}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Large Lightbox Modal */}
      {activeImage && (
        <div
          onClick={() => setLightboxIndex(null)}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
        >
          {/* Previous Button */}
          {filteredItems.length > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIndex(
                  (prev) =>
                    (prev - 1 + filteredItems.length) % filteredItems.length
                );
              }}
              aria-label="Previous image"
              className="hidden sm:flex fixed left-5 top-1/2 -translate-y-1/2 z-50 w-12 h-12 rounded-full bg-[#240707]/85 hover:bg-[#C84B11] border border-[#D4AF37]/60 text-white items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
          )}

          {/* Next Button */}
          {filteredItems.length > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIndex((prev) => (prev + 1) % filteredItems.length);
              }}
              aria-label="Next image"
              className="hidden sm:flex fixed right-5 top-1/2 -translate-y-1/2 z-50 w-12 h-12 rounded-full bg-[#240707]/85 hover:bg-[#C84B11] border border-[#D4AF37]/60 text-white items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          )}

          {/* Enlarged Image Card */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-5xl w-full bg-[#240707] rounded-3xl overflow-hidden border border-[#D4AF37]/70 shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close Preview"
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/70 hover:bg-[#C84B11] border border-[#D4AF37]/50 text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="w-full bg-[#140404] flex items-center justify-center">
              <img
                src={activeImage.src}
                alt={activeImage.alt}
                className="w-full max-h-[78vh] object-contain"
              />
            </div>

            <div className="p-5 flex flex-wrap items-center justify-between gap-4 border-t border-[#D4AF37]/30 bg-gradient-to-r from-[#240707] to-[#3B0D0D]">
              <div>
                <h3 className="font-royal text-xl font-bold text-[#FFFBF5]">
                  {activeImage.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#E8D5B5] mt-0.5">
                  {activeImage.subtitle}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs text-[#D6C2A8]">
                  {lightboxIndex + 1} / {filteredItems.length}
                </span>
                <span className="px-3.5 py-1 rounded-full bg-[#C84B11]/25 border border-[#D4AF37]/60 text-[#F3DF9E] text-xs font-semibold">
                  {activeImage.category}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}