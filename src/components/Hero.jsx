import { useNavigate } from "react-router-dom";
import {
  Clock,
  MapPin,
  ArrowRight,
  Sparkles,
  HeartHandshake,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Hero() {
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
    <section
      id="home"
      className="relative w-full min-h-screen lg:h-screen lg:min-h-[640px] flex items-center pt-20 pb-8 overflow-hidden bg-[#1D0707]"
    >
      {/* Background Temple Image + Royal Maroon Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/temple.jpg"
          alt="Sri Veeranjaneya Swamy Temple"
          className="w-full h-full object-cover object-center opacity-40 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1A0606]/95 via-[#3B0D0D]/80 to-[#1A0606]/85" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1A0606] via-transparent to-[#1A0606]/50" />
      </div>

      {/* Subtle Ambient Saffron Glow */}
      <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-[#C84B11]/20 rounded-full blur-[120px] pointer-events-none" />

      {/* Main Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Column */}
          <div className="lg:col-span-7 text-center lg:text-left space-y-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/40 text-[#F3DF9E] text-xs font-medium tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>OM SRI HANUMATE NAMAHA • JAI SRI RAM</span>
            </div>

            <h1 className="font-royal text-3xl sm:text-5xl xl:text-[56px] font-bold text-[#FFFBF5] leading-[1.12]">
              Sri Veeranjaneya <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#E5B84B] via-[#F7E7C6] to-[#D4AF37]">
                Swamy Devasthanam
              </span>
            </h1>

            <p className="text-[#E8D5B5] text-sm sm:text-base lg:text-lg max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Experience divine peace, eternal strength, and the sacred
              blessings of Lord Hanuman. Join daily Nitya Archana, special
              Tuesday &amp; Saturday Sindoor Abhishekam, and Annadanam Sevas.
            </p>

            {/* Primary CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-1">
              <button
                type="button"
                onClick={handleDonateClick}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-[#C84B11] hover:bg-[#E05A1E] text-white text-sm sm:text-base font-semibold border border-[#D4AF37]/70 shadow-lg shadow-[#C84B11]/30 transition-all hover:-translate-y-0.5 cursor-pointer"
              >
                <HeartHandshake className="w-4 h-4" />
                Donate
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => navigate("/darshan")}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-white/10 hover:bg-white/20 text-[#FFFBF5] text-sm sm:text-base font-semibold border border-[#D4AF37]/50 backdrop-blur-sm transition-all cursor-pointer"
              >
                <Clock className="w-4 h-4 text-[#E5B84B]" />
                Darshan Timings
              </button>
            </div>

            {/* Live Status & Location */}
            <div className="pt-1 flex flex-wrap items-center justify-center lg:justify-start gap-5 text-xs sm:text-sm text-[#E8D5B5]/90">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#22C55E] animate-pulse" />
                <span>Temple Open Today</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#D4AF37]" />
                <span>Sacred Kshetram, Telangana</span>
              </div>
            </div>
          </div>

          {/* Right Column: Enlarged Gold Arched Deity Portrait */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-72 sm:w-80 lg:w-[370px] xl:w-[420px]">
              <div className="absolute -inset-3 rounded-t-[215px] rounded-b-3xl border border-[#D4AF37]/50 pointer-events-none" />
              <div className="absolute -inset-1.5 rounded-t-[210px] rounded-b-2xl border-2 border-[#D4AF37]/80 pointer-events-none" />

              <div className="relative overflow-hidden rounded-t-[205px] rounded-b-2xl bg-[#2A0909] shadow-2xl h-[380px] sm:h-[430px] lg:h-[68vh] min-h-[420px] max-h-[540px]">
                <img
                  src="/images/hanuman.jpg"
                  alt="Lord Hanuman Darshan"
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A0606]/90 via-transparent to-transparent" />

                <div className="absolute bottom-4 left-4 right-4 text-center">
                  <p className="font-royal text-[#F3DF9E] text-sm sm:text-base tracking-widest uppercase">
                    Sankata Mochana
                  </p>
                  <p className="text-xs text-[#E8D5B5] mt-0.5">
                    Nitya Sindoora Alankaram
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}