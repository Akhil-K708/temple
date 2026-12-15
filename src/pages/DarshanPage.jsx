import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Sparkles,
  Clock,
  Sun,
  Sunset,
  Calendar,
  ShieldCheck,
  Users,
  HeartHandshake,
  ArrowRight,
  CheckCircle2,
  Info,
  Flame,
  Bell,
} from "lucide-react";

const MORNING_SCHEDULE = [
  {
    time: "5:30 AM – 6:00 AM",
    ritual: "Suprabhatam & Nirmalya Visarjana",
    desc: "Sacred awakening chants and sanctum purification.",
    tag: "Nitya Ritual",
  },
  {
    time: "6:00 AM – 7:00 AM",
    ritual: "Panchamrutha Abhishekam & Sindoora Alankaram",
    desc: "Holy bath and daily fresh Sindoora decoration of Swamy.",
    tag: "Abhishekam",
  },
  {
    time: "7:00 AM – 11:30 AM",
    ritual: "Sarva Darshanam & Nitya Archana",
    desc: "Open darshan for all devotees along with Ashtothara Archana.",
    tag: "Open Darshan",
  },
  {
    time: "11:30 AM – 12:15 PM",
    ritual: "Maha Naivedyam & Madhyahna Harathi",
    desc: "Sacred midday food offering followed by Karpoora Harathi.",
    tag: "Harathi",
  },
  {
    time: "12:30 PM",
    ritual: "Dwara Bandhanam (Temple Closes)",
    desc: "Sanctum closes for afternoon rest; Nitya Annadanam continues outside.",
    tag: "Break",
  },
];

const EVENING_SCHEDULE = [
  {
    time: "4:30 PM – 5:00 PM",
    ritual: "Dwara Darshanam & Evening Alankaram",
    desc: "Temple reopens with fresh flower garlands and lamp lighting.",
    tag: "Reopens",
  },
  {
    time: "5:00 PM – 6:30 PM",
    ritual: "Sarva Darshanam & Hanuman Chalisa Parayanam",
    desc: "Peaceful evening darshan and collective Chalisa chanting.",
    tag: "Open Darshan",
  },
  {
    time: "6:30 PM – 7:15 PM",
    ritual: "Pradosha Kaala Sandhya Maha Harathi",
    desc: "Grand evening Maha Harathi with Vedic mantras and bells.",
    tag: "Maha Harathi",
  },
  {
    time: "7:15 PM – 8:15 PM",
    ritual: "Night Darshanam & Prasadam Distribution",
    desc: "Final darshan slot for devotees and sacred Laddu/Vada prasadam.",
    tag: "Open Darshan",
  },
  {
    time: "8:30 PM",
    ritual: "Pavalimpu Seva & Ekantha Seva",
    desc: "Closing lullaby ritual; sanctum closes for the night.",
    tag: "Closing",
  },
];

const DARSHAN_TYPES = [
  {
    title: "Sarva Darshanam",
    badge: "Free Entry",
    waitTime: "15 – 25 Mins",
    timing: "7:00 AM – 12:15 PM & 4:30 PM – 8:15 PM",
    desc: "Complimentary queue darshan open to all devotees daily with full view of the Moolavirat.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRtx8Hj0s6mIvGTsvUkrWZ3AzPsoeLyCgTg066QEK0PDfWkfAMxQtbNIOc&s=10",
    fallback: "/images/temple.jpg",
  },
  {
    title: "Mangalvara & Shanivara Special",
    badge: "Tue & Sat",
    waitTime: "30 – 45 Mins",
    timing: "5:30 AM – 1:00 PM & 4:00 PM – 9:00 PM",
    desc: "Extended darshan hours with special Sindoora Alankaram, Vadamala Seva, and Aaku Pooja.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQEyJ3GrAqOTFIPxZpZJ_wnrDe8LDBtCHpk5ldL9qHZQw&s",
    fallback: "/images/hanuman.jpg",
  },
  {
    title: "Senior Citizen & Divyangjan",
    badge: "Priority Access",
    waitTime: "5 – 10 Mins",
    timing: "9:00 AM – 11:30 AM & 5:00 PM – 7:00 PM",
    desc: "Dedicated barrier-free entry with seating assistance and wheelchair support at the East Gopuram.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTcLFrW6DjdCVEcFA1puhWZhnb6v7cxUcnCWAlC5isL5g&s",
    fallback: "/images/festival.jpg",
  },
];

const GUIDELINES = [
  "Traditional Indian attire (Dhoti/Kurta, Saree, Salwar Kameez) is encouraged inside the sanctum.",
  "Please switch mobile phones to silent mode; photography inside the Garbhalayam is strictly prohibited.",
  "Footwear stands and cloakrooms are available free of charge near the Main Raja Gopuram entrance.",
  "Maintain silence in the queue lines and follow temple volunteer instructions during Tuesday & Saturday rush.",
];

export default function DarshanPage() {
  const [activeSlot, setActiveSlot] = useState("morning");

  const currentSchedule =
    activeSlot === "morning" ? MORNING_SCHEDULE : EVENING_SCHEDULE;

  return (
    <main className="bg-[#FAF6F0] min-h-screen">
      {/* 1. Page Hero Banner */}
      <section className="relative pt-32 pb-16 bg-gradient-to-br from-[#240707] via-[#3B0D0D] to-[#1A0606] text-[#FFFBF5] border-b border-[#D4AF37]/40 overflow-hidden">
        <div className="absolute -top-24 right-1/4 w-96 h-96 bg-[#C84B11]/20 rounded-full blur-[120px] pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-[#E5B84B]">
            <Sparkles className="w-4 h-4 text-[#D4AF37]" />
            <span>Nitya Darshanam &amp; Aarti</span>
          </div>
          <h1 className="font-royal text-3xl sm:text-5xl font-bold mt-2">
            Darshan Timings &amp; Schedule
          </h1>
          <div className="gold-divider max-w-[200px] mx-auto my-4" />
          <p className="text-sm sm:text-base text-[#E8D5B5] max-w-2xl mx-auto leading-relaxed">
            Plan your sacred visit to Sri Veeranjaneya Swamy Devasthanam. Check
            daily Suprabhatam, Abhishekam, Sarva Darshanam, and Maha Harathi
            timings.
          </p>

          {/* Quick Live Status Pills */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-[#D4AF37]/50 text-xs sm:text-sm font-medium text-[#FFFBF5]">
              <span className="w-2.5 h-2.5 rounded-full bg-[#22C55E] animate-pulse" />
              Temple Open Daily: 5:30 AM – 8:30 PM
            </span>
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#C84B11]/25 border border-[#D4AF37]/50 text-xs sm:text-sm font-medium text-[#F3DF9E]">
              <Flame className="w-4 h-4 text-[#E5B84B]" />
              Tue &amp; Sat: Extended Darshan till 9:00 PM
            </span>
          </div>
        </div>
      </section>

      {/* 2. Quick Morning / Evening / Special Summary Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="bg-white rounded-2xl p-6 border border-[#D4AF37]/60 shadow-lg flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#FAF6F0] border border-[#E8D5B5] text-[#C84B11] flex items-center justify-center shrink-0">
              <Sun className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#C84B11]">
                Morning Darshan
              </p>
              <p className="font-royal text-xl font-bold text-[#4A1212] mt-0.5">
                5:30 AM – 12:30 PM
              </p>
              <p className="text-xs text-[#6B5B53] mt-1">
                Suprabhatam, Abhishekam &amp; Sarva Darshanam
              </p>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-[#D4AF37]/60 shadow-lg flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#FAF6F0] border border-[#E8D5B5] text-[#C84B11] flex items-center justify-center shrink-0">
              <Sunset className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#C84B11]">
                Evening Darshan
              </p>
              <p className="font-royal text-xl font-bold text-[#4A1212] mt-0.5">
                4:30 PM – 8:30 PM
              </p>
              <p className="text-xs text-[#6B5B53] mt-1">
                Sandhya Harathi, Chalisa &amp; Ekantha Seva
              </p>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-[#D4AF37]/60 shadow-lg flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#4A1212] text-[#F3DF9E] flex items-center justify-center shrink-0">
              <Calendar className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#C84B11]">
                Special Pooja Days
              </p>
              <p className="font-royal text-xl font-bold text-[#4A1212] mt-0.5">
                Tuesday &amp; Saturday
              </p>
              <p className="text-xs text-[#6B5B53] mt-1">
                Sindoor Archana, Vadamala &amp; Aaku Pooja
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Daily Rituals & Aarti Timetable (Interactive Tabs) */}
      <section className="py-16 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-[#C84B11]">
            <Bell className="w-4 h-4 text-[#D4AF37]" />
            <span>Daily Temple Timetable</span>
          </div>
          <h2 className="font-royal text-3xl sm:text-4xl font-bold text-[#4A1212] mt-2">
            Nitya Pooja &amp; Darshan Schedule
          </h2>
          <div className="gold-divider max-w-[180px] mx-auto my-4" />
        </div>

        {/* Morning / Evening Toggle Tabs */}
        <div className="flex justify-center mb-8">
          <div className="inline-flex p-1.5 rounded-full bg-white border border-[#E8D5B5] shadow-sm">
            <button
              type="button"
              onClick={() => setActiveSlot("morning")}
              className={`inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-semibold transition-all cursor-pointer ${
                activeSlot === "morning"
                  ? "bg-[#C84B11] text-white shadow-sm"
                  : "text-[#4A1212] hover:text-[#C84B11]"
              }`}
            >
              <Sun className="w-4 h-4" />
              Morning Session
            </button>
            <button
              type="button"
              onClick={() => setActiveSlot("evening")}
              className={`inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-semibold transition-all cursor-pointer ${
                activeSlot === "evening"
                  ? "bg-[#C84B11] text-white shadow-sm"
                  : "text-[#4A1212] hover:text-[#C84B11]"
              }`}
            >
              <Sunset className="w-4 h-4" />
              Evening Session
            </button>
          </div>
        </div>

        {/* Schedule List Card */}
        <div className="bg-white rounded-3xl border border-[#E8D5B5] shadow-md overflow-hidden divide-y divide-[#F1E6D6]">
          {currentSchedule.map((item) => (
            <div
              key={item.time}
              className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-[#FAF6F0]/60 transition-colors"
            >
              <div className="flex items-start gap-4">
                <div className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#FAF6F0] border border-[#E8D5B5] text-xs sm:text-sm font-bold text-[#4A1212] shrink-0 min-w-[165px] justify-center">
                  <Clock className="w-3.5 h-3.5 text-[#C84B11]" />
                  <span>{item.time}</span>
                </div>
                <div>
                  <h3 className="font-royal text-base sm:text-lg font-bold text-[#4A1212]">
                    {item.ritual}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#6B5B53] mt-0.5">
                    {item.desc}
                  </p>
                </div>
              </div>

              <span className="self-start sm:self-center shrink-0 px-3 py-1 rounded-full bg-[#FFF6EB] border border-[#D4AF37]/50 text-[11px] font-semibold uppercase tracking-wider text-[#C84B11]">
                {item.tag}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Darshan Categories (3 Image Cards) */}
      <section className="py-16 bg-white border-y border-[#E8D5B5]/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-[#C84B11]">
              <Users className="w-4 h-4 text-[#D4AF37]" />
              <span>Devotee Queue Options</span>
            </div>
            <h2 className="font-royal text-3xl sm:text-4xl font-bold text-[#4A1212] mt-2">
              Darshan Types &amp; Entry Info
            </h2>
            <div className="gold-divider max-w-[180px] mx-auto my-4" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {DARSHAN_TYPES.map((card) => (
              <div
                key={card.title}
                className="group bg-[#FAF6F0] rounded-3xl overflow-hidden border border-[#E8D5B5] hover:border-[#D4AF37] shadow-sm hover:shadow-xl transition-all flex flex-col"
              >
                <div className="relative h-52 overflow-hidden bg-[#240707]">
                  <img
                    src={card.image}
                    alt={card.title}
                    onError={(e) => {
                      e.currentTarget.src = card.fallback;
                    }}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1A0606]/80 via-transparent to-transparent" />
                  <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-[#240707]/85 border border-[#D4AF37]/60 text-[#F3DF9E] text-xs font-semibold">
                    {card.badge}
                  </span>
                  <span className="absolute bottom-3 left-3.5 text-xs font-medium text-[#FFFBF5] inline-flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#E5B84B]" />
                    Approx. Wait: {card.waitTime}
                  </span>
                </div>

                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="font-royal text-xl font-bold text-[#4A1212]">
                    {card.title}
                  </h3>
                  <p className="text-xs font-semibold text-[#C84B11] mt-1">
                    {card.timing}
                  </p>
                  <p className="text-sm text-[#5C4B43] mt-3 leading-relaxed flex-1">
                    {card.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Temple Guidelines & E-Hundi CTA */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Guidelines Box */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-7 sm:p-9 border border-[#E8D5B5] shadow-sm">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#C84B11]">
              <Info className="w-4 h-4 text-[#D4AF37]" />
              <span>Visitor Etiquette</span>
            </div>
            <h2 className="font-royal text-2xl sm:text-3xl font-bold text-[#4A1212] mt-2">
              Dress Code &amp; Darshan Guidelines
            </h2>
            <div className="gold-divider w-24 my-4" />

            <ul className="space-y-3.5 mt-4">
              {GUIDELINES.map((rule) => (
                <li
                  key={rule}
                  className="flex items-start gap-3 text-sm text-[#4A3B34] leading-relaxed"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#C84B11] mt-1 shrink-0" />
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Royal CTA Card */}
          <div className="lg:col-span-5 bg-gradient-to-br from-[#240707] via-[#3B0D0D] to-[#1A0606] rounded-3xl p-8 sm:p-9 border border-[#D4AF37]/60 text-[#FFFBF5] flex flex-col justify-between shadow-xl">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-[#C84B11]/25 border border-[#D4AF37]/60 flex items-center justify-center">
                <ShieldCheck className="w-6 h-6 text-[#E5B84B]" />
              </div>
              <h3 className="font-royal text-2xl font-bold">
                Visiting on Tuesday or Saturday?
              </h3>
              <p className="text-sm text-[#E8D5B5] leading-relaxed">
                Arrive before 6:30 AM for peaceful Abhishekam darshan. You can
                also contribute to Nitya Annadanam or E-Hundi online before your
                visit.
              </p>
            </div>

            <div className="mt-7 flex flex-col sm:flex-row gap-3">
              <Link
                to="/donate"
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#C84B11] hover:bg-[#E05A1E] text-white text-sm font-semibold border border-[#D4AF37]/70 transition-all"
              >
                <HeartHandshake className="w-4 h-4" />
                Donate E-Hundi
              </Link>
              <Link
                to="/contact"
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-white/10 hover:bg-white/20 text-[#FFFBF5] text-sm font-semibold border border-[#D4AF37]/50 transition-all"
              >
                Get Directions
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}