import { useNavigate } from "react-router-dom";
import {
  Sparkles,
  HeartHandshake,
  ArrowRight,
  ShieldCheck,
  ReceiptText,
  Flame,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import Hero from "../components/Hero";
import ServicesStack from "../components/ServicesStack";
import SevasSection from "../components/EventsSection";
import GallerySection from "../components/GallerySection";

export default function Home() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleDonateClick = () => {
    if (user) {
      navigate("/donate");
    } else {
      navigate("/login", {
        state: {
          from: "/donate",
          message: "Please login to your devotee account to donate to E-Hundi.",
        },
      });
    }
  };

  return (
    <main className="bg-[#FAF6F0]">
      {/* 1. Hero Section (Dark Royal Maroon) */}
      <Hero />

      {/* 2. ScrollStack Alternating Devotee Services Section (Light Ivory) */}
      <ServicesStack />

      {/* 3. About Temple / Sthala Puranam Section (Dark Royal Maroon) */}
      <section
        id="about"
        className="relative py-20 bg-gradient-to-br from-[#240707] via-[#3B0D0D] to-[#1A0606] text-[#FFFBF5] border-y border-[#D4AF37]/40 overflow-hidden z-10"
      >
        {/* Subtle Ambient Saffron Glow */}
        <div className="absolute -top-24 right-1/4 w-96 h-96 bg-[#C84B11]/15 rounded-full blur-[120px] pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Image Frame */}
            <div className="lg:col-span-5">
              <div className="relative">
                <div className="absolute -inset-3 rounded-2xl border border-[#D4AF37]/50 pointer-events-none" />
                <img
                  src="/images/temple.jpg"
                  alt="Sri Veeranjaneya Swamy Temple Gopuram"
                  className="w-full h-[380px] object-cover rounded-2xl shadow-2xl border border-[#D4AF37]/30"
                />
                <div className="absolute bottom-4 left-4 bg-[#1A0606]/90 backdrop-blur-sm text-[#F7E7C6] px-4 py-2.5 rounded-xl border border-[#D4AF37]/60">
                  <p className="font-royal text-sm font-bold text-[#E5B84B]">
                    Sacred Heritage
                  </p>
                  <p className="text-xs text-[#E8D5B5]">
                    Daily Vedic Rituals &amp; Nitya Annadanam
                  </p>
                </div>
              </div>
            </div>

            {/* Text Content */}
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-[#E5B84B]">
                <Sparkles className="w-4 h-4 text-[#D4AF37]" />
                <span>Sthala Puranam</span>
              </div>

              <h2 className="font-royal text-3xl sm:text-4xl font-bold text-[#FFFBF5] leading-tight">
                A Sacred Sanctuary of Devotion,{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#E5B84B] via-[#F7E7C6] to-[#D4AF37]">
                  Courage &amp; Divine Grace
                </span>
              </h2>

              <div className="gold-divider w-36" />

              <p className="text-[#F3E6D3] leading-relaxed">
                Sri Veeranjaneya Swamy Devasthanam stands as a timeless beacon
                of faith and spiritual strength. Devotees visit from across the
                region to seek the blessings of Lord Hanuman for protection,
                peace of mind, and relief from obstacles.
              </p>

              <p className="text-[#D6C2A8] leading-relaxed">
                Every Tuesday and Saturday, special Sindoora Alankaram, Vadamala
                offerings, and collective Hanuman Chalisa parayanams fill the
                sanctum with vibrant spiritual energy, followed by sacred
                Prasadam and Annadanam for all devotees.
              </p>

              <div className="grid grid-cols-3 gap-4 pt-4">
                <div className="bg-white/5 border border-[#D4AF37]/35 backdrop-blur-sm rounded-xl p-4 text-center">
                  <p className="font-royal text-2xl font-bold text-[#E5B84B]">
                    365
                  </p>
                  <p className="text-xs text-[#E8D5B5] mt-1">Days Annadanam</p>
                </div>
                <div className="bg-white/5 border border-[#D4AF37]/35 backdrop-blur-sm rounded-xl p-4 text-center">
                  <p className="font-royal text-2xl font-bold text-[#E5B84B]">
                    12+
                  </p>
                  <p className="text-xs text-[#E8D5B5] mt-1">Daily Sevas</p>
                </div>
                <div className="bg-white/5 border border-[#D4AF37]/35 backdrop-blur-sm rounded-xl p-4 text-center">
                  <p className="font-royal text-2xl font-bold text-[#E5B84B]">
                    108
                  </p>
                  <p className="text-xs text-[#E8D5B5] mt-1">
                    Chalisa Parayanam
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Upcoming Events HoloCard Section (Light White) */}
      <SevasSection />

      {/* 5. Our Gallery CardSwap Section (Dark Royal Maroon) */}
      <GallerySection />

      {/* 6. E-Hundi Donation Call-to-Action Card (White Background) */}
      <section className="py-20 bg-white relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-3xl bg-[#FAF6F0] border-2 border-[#D4AF37]/70 shadow-xl overflow-hidden">
            {/* Decorative Corner Gold Glow */}
            <div className="absolute -top-24 -right-24 w-72 h-72 bg-[#D4AF37]/15 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-[#C84B11]/10 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center p-8 sm:p-12 lg:p-14">
              {/* Left Side: Donation Information */}
              <div className="lg:col-span-8 space-y-4">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#E8D5B5] text-xs font-bold uppercase tracking-[0.2em] text-[#C84B11]">
                  <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>Sacred E-Hundi Offering</span>
                </div>

                <h2 className="font-royal text-2xl sm:text-3xl lg:text-4xl font-bold text-[#4A1212] leading-tight">
                  Support Nitya Annadanam &amp; Temple Seva Activities
                </h2>

                <div className="gold-divider w-28" />

                <p className="text-sm sm:text-base text-[#5C4B43] leading-relaxed max-w-2xl">
                  Your humble offering to Sri Veeranjaneya Swamy E-Hundi
                  directly supports daily Nitya Annadanam for visiting devotees,
                  Vedic pooja rituals, Go-Shala care, and temple development.
                </p>

                {/* Donation Highlights */}
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white border border-[#E8D5B5] text-xs sm:text-sm font-medium text-[#24140E]">
                    <Flame className="w-4 h-4 text-[#C84B11]" />
                    Nitya Annadanam &amp; Pooja
                  </span>
                  <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white border border-[#E8D5B5] text-xs sm:text-sm font-medium text-[#24140E]">
                    <ReceiptText className="w-4 h-4 text-[#C84B11]" />
                    Instant Digital Receipt in Profile
                  </span>
                  <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white border border-[#E8D5B5] text-xs sm:text-sm font-medium text-[#24140E]">
                    <ShieldCheck className="w-4 h-4 text-[#C84B11]" />
                    100% Secure UPI &amp; Online Transfer
                  </span>
                </div>
              </div>

              {/* Right Side: Action Box & Donate Button */}
              <div className="lg:col-span-4 flex flex-col items-stretch sm:items-center lg:items-end justify-center">
                <div className="w-full max-w-xs bg-white rounded-2xl p-6 border border-[#E8D5B5] shadow-md text-center space-y-4">
                  <div className="w-12 h-12 mx-auto rounded-full bg-gradient-to-br from-[#C84B11] to-[#7A1C0A] border-2 border-[#D4AF37] flex items-center justify-center shadow-sm">
                    <HeartHandshake className="w-6 h-6 text-[#F7E7C6]" />
                  </div>

                  <div>
                    <p className="font-royal text-lg font-bold text-[#4A1212]">
                      Offer Your Kanuka
                    </p>
                    <p className="text-xs text-[#6B5B53] mt-1">
                      Offerings start from ₹116.{" "}
                      {user
                        ? "Ready to proceed to E-Hundi."
                        : "Devotee login required to donate & save receipts."}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={handleDonateClick}
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#C84B11] hover:bg-[#A83B0A] text-white text-sm sm:text-base font-semibold border border-[#D4AF37]/70 shadow-lg shadow-[#C84B11]/25 transition-all hover:-translate-y-0.5 cursor-pointer"
                  >
                    <HeartHandshake className="w-4 h-4" />
                    Donate Now
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}