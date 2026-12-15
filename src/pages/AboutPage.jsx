import {
  Sparkles,
  Flame,
  ShieldCheck,
  CheckCircle2,
  Award,
  HeartHandshake,
  BookOpen,
  Hand,
} from "lucide-react";
import Lanyard from "../components/Lanyard";

const COMMITTEE_MEMBERS = [
  {
    id: "chairman",
    badge: "Trust Board Head",
    role: "Temple Chairman & Managing Trustee",
    name: "Sri Venkata Narayana Rao",
    tenure: "Serving Since 2014",
    summary:
      "Leads the Devasthanam Trust Board, overseeing overall temple administration, transparent E-Hundi management, and long-term kshetram development.",
    responsibilities: [
      "Supervises temple infrastructure, gopuram maintenance, and devotee queue facilities.",
      "Ensures 100% transparent accounting for all E-Hundi & Annadanam contributions.",
      "Coordinates with civic authorities during Hanuman Jayanti & annual Brahmotsavam.",
    ],
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=640&h=900&q=80",
    strapColor: "#4A1212",
    finish: "glossy",
  },
  {
    id: "chief-archaka",
    badge: "Vedic & Agama Head",
    role: "Pradhana Archaka (Chief Priest)",
    name: "Sri Srinivasacharyulu Garu",
    tenure: "Serving Since 2010",
    summary:
      "Guides all daily Agama Shastra rituals, Vedic homams, and auspicious festival poojas with strict adherence to traditional Hanuman worship.",
    responsibilities: [
      "Performs daily Suprabhatam, Nitya Sindoora Alankaram, and evening Maha Harathi.",
      "Conducts special Tuesday & Saturday Panchamrutha Abhishekam and Vadamala Sevas.",
      "Leads monthly Pournami Sundarakanda Parayanam and Vedic chanting sessions.",
    ],
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=640&h=900&q=80",
    strapColor: "#8C2B07",
    finish: "holographic",
  },
  {
    id: "annadanam-head",
    badge: "Seva & Utsava Head",
    role: "Annadanam & Utsava Committee Head",
    name: "Sri Rajeshwar Reddy",
    tenure: "Serving Since 2018",
    summary:
      "Manages daily Nitya Annadanam, Prasadam preparation, volunteer coordination, and grand festival arrangements for visiting devotees.",
    responsibilities: [
      "Organizes hygienic, sattvic Nitya Annadanam meals for hundreds of devotees every day.",
      "Coordinates festival lighting, flower alankaram, and Rathotsavam logistics.",
      "Oversees devotee helpdesk, senior citizen darshan assistance, and Go-Shala care.",
    ],
    image:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=640&h=900&q=80",
    strapColor: "#3B0D0D",
    finish: "glossy",
  },
];

export default function AboutPage() {
  return (
    <main className="bg-[#FAF6F0] min-h-screen">
      {/* 1. Page Hero Banner */}
      <section className="relative pt-32 pb-16 bg-gradient-to-br from-[#240707] via-[#3B0D0D] to-[#1A0606] text-[#FFFBF5] border-b border-[#D4AF37]/40 overflow-hidden">
        <div className="absolute -top-24 right-1/4 w-96 h-96 bg-[#C84B11]/20 rounded-full blur-[120px] pointer-events-none" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-[#E5B84B]">
            <Sparkles className="w-4 h-4 text-[#D4AF37]" />
            <span>Sthala Puranam &amp; Heritage</span>
          </div>
          <h1 className="font-royal text-3xl sm:text-5xl font-bold mt-2">
            About Sri Veeranjaneya Swamy Devasthanam
          </h1>
          <div className="gold-divider max-w-[200px] mx-auto my-4" />
          <p className="text-sm sm:text-base text-[#E8D5B5] max-w-2xl mx-auto leading-relaxed">
            Discover the sacred history, spiritual traditions, and the dedicated
            committee members serving devotees with faith and transparency.
          </p>
        </div>
      </section>

      {/* 2. Temple Story & Pillars */}
      <section className="py-16 bg-white border-b border-[#E8D5B5]/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Image */}
            <div className="lg:col-span-5">
              <div className="relative">
                <div className="absolute -inset-3 rounded-2xl border border-[#D4AF37]/50 pointer-events-none" />
                <img
                  src="/images/temple.jpg"
                  alt="Sri Veeranjaneya Swamy Temple"
                  className="w-full h-[380px] object-cover rounded-2xl shadow-lg"
                />
                <div className="absolute bottom-4 left-4 bg-[#240707]/90 backdrop-blur-sm text-[#F7E7C6] px-4 py-2.5 rounded-xl border border-[#D4AF37]/60">
                  <p className="font-royal text-sm font-bold text-[#E5B84B]">
                    Sacred Kshetram
                  </p>
                  <p className="text-xs text-[#E8D5B5]">
                    Nitya Pooja • Annadanam • Go-Shala
                  </p>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-[#C84B11]">
                <BookOpen className="w-4 h-4 text-[#D4AF37]" />
                <span>Our Sacred History</span>
              </div>

              <h2 className="font-royal text-2xl sm:text-3xl lg:text-4xl font-bold text-[#4A1212] leading-tight">
                A Timeless Abode of Courage, Devotion &amp; Seva
              </h2>

              <div className="gold-divider w-28" />

              <p className="text-sm sm:text-base text-[#4A3B34] leading-relaxed">
                Sri Veeranjaneya Swamy Devasthanam was established with the
                divine vision of creating a serene spiritual sanctuary where
                devotees can experience the eternal grace of Lord Hanuman. Over
                the years, the kshetram has grown into a vibrant center of Vedic
                rituals, Hanuman Chalisa parayanams, and community service.
              </p>

              <p className="text-sm sm:text-base text-[#6B5B53] leading-relaxed">
                Guided by traditional Agama principles, every Tuesday and
                Saturday witnesses special Sindoora Alankaram, Vadamala Seva,
                and Nitya Annadanam, welcoming devotees from all walks of life.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-3">
                <div className="bg-[#FAF6F0] border border-[#E8D5B5] rounded-2xl p-4">
                  <Flame className="w-5 h-5 text-[#C84B11] mb-2" />
                  <h3 className="font-royal text-sm font-bold text-[#4A1212]">
                    Vedic Rituals
                  </h3>
                  <p className="text-xs text-[#6B5B53] mt-1">
                    Authentic daily poojas &amp; homams by learned archakas.
                  </p>
                </div>
                <div className="bg-[#FAF6F0] border border-[#E8D5B5] rounded-2xl p-4">
                  <HeartHandshake className="w-5 h-5 text-[#C84B11] mb-2" />
                  <h3 className="font-royal text-sm font-bold text-[#4A1212]">
                    Nitya Annadanam
                  </h3>
                  <p className="text-xs text-[#6B5B53] mt-1">
                    Free sacred prasadam served to devotees 365 days a year.
                  </p>
                </div>
                <div className="bg-[#FAF6F0] border border-[#E8D5B5] rounded-2xl p-4">
                  <ShieldCheck className="w-5 h-5 text-[#C84B11] mb-2" />
                  <h3 className="font-royal text-sm font-bold text-[#4A1212]">
                    Transparent Trust
                  </h3>
                  <p className="text-xs text-[#6B5B53] mt-1">
                    Dedicated committee ensuring every offering serves dharma.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Temple Committee Heads (3 Big Cards with Alternating Info & 3D Lanyard) */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-[#C84B11]">
            <Award className="w-4 h-4 text-[#D4AF37]" />
            <span>Temple Administration</span>
          </div>
          <h2 className="font-royal text-3xl sm:text-4xl font-bold text-[#4A1212] mt-2">
            Temple Committee Heads
          </h2>
          <div className="gold-divider max-w-[180px] mx-auto my-4" />
          <p className="text-sm sm:text-base text-[#6B5B53]">
            Meet the dedicated leaders guiding daily temple operations, Vedic
            rituals, and Annadanam sevas. Drag or click each 3D ID card to
            interact.
          </p>
        </div>

        {/* 3 Large Committee Cards */}
        <div className="space-y-10">
          {COMMITTEE_MEMBERS.map((member, index) => {
            const isLanyardLeft = index % 2 === 1;

            return (
              <div
                key={member.id}
                className="bg-white rounded-3xl border border-[#E8D5B5] hover:border-[#D4AF37] shadow-md hover:shadow-xl transition-all overflow-hidden"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                  {/* Information Column */}
                  <div
                    className={`lg:col-span-7 p-7 sm:p-10 lg:p-12 flex flex-col justify-center space-y-4 ${
                      isLanyardLeft ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#FAF6F0] border border-[#D4AF37]/70 text-xs font-bold uppercase tracking-wider text-[#C84B11]">
                        <Award className="w-3.5 h-3.5 text-[#D4AF37]" />
                        {member.badge}
                      </span>
                      <span className="text-xs font-medium text-[#6B5B53] px-3 py-1 rounded-full bg-[#FAF6F0] border border-[#E8D5B5]">
                        {member.tenure}
                      </span>
                    </div>

                    <div>
                      <h3 className="font-royal text-2xl sm:text-3xl font-bold text-[#4A1212]">
                        {member.name}
                      </h3>
                      <p className="text-sm sm:text-base font-semibold text-[#C84B11] mt-1">
                        {member.role}
                      </p>
                    </div>

                    <div className="gold-divider w-24" />

                    <p className="text-sm sm:text-base text-[#4A3B34] leading-relaxed">
                      {member.summary}
                    </p>

                    <div className="pt-2">
                      <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#4A1212] mb-3">
                        Key Responsibilities &amp; Seva Work
                      </p>
                      <ul className="space-y-2.5">
                        {member.responsibilities.map((work) => (
                          <li
                            key={work}
                            className="flex items-start gap-2.5 text-sm text-[#24140E]"
                          >
                            <CheckCircle2 className="w-4 h-4 text-[#C84B11] mt-0.5 shrink-0" />
                            <span>{work}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Interactive 3D Hanging Lanyard Card Column */}
                  <div
                    className={`lg:col-span-5 relative min-h-[420px] sm:min-h-[460px] bg-gradient-to-br from-[#240707] via-[#3B0D0D] to-[#1A0606] border-t lg:border-t-0 overflow-hidden ${
                      isLanyardLeft
                        ? "lg:order-1 lg:border-r border-[#D4AF37]/40"
                        : "lg:order-2 lg:border-l border-[#D4AF37]/40"
                    }`}
                  >
                    {/* Subtle Saffron Glow behind 3D card */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-[#C84B11]/20 rounded-full blur-[90px] pointer-events-none" />

                    <div className="w-full h-[420px] sm:h-[460px] lg:h-full relative z-10">
                      <Lanyard
                        frontImage={member.image}
                        backImage={member.image}
                        imageFit="cover"
                        cardColor="#FAF6F0"
                        orientation="portrait"
                        finish={member.finish}
                        cornerRadius={0.32}
                        size={0.62}
                        anchor="center"
                        strapLength={0.45}
                        strapColor={member.strapColor}
                        strapWidth={0.65}
                        metal="gold"
                        gravity={0.9}
                        damping={0.55}
                        elasticity={0.5}
                        breeze={0.45}
                        interactive={true}
                        intro={true}
                      />
                    </div>

                    {/* Subtle Interactive Hint */}
                    <div className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 z-20 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/50 backdrop-blur-sm border border-[#D4AF37]/40 text-[11px] text-[#F3DF9E] whitespace-nowrap">
                      <Hand className="w-3.5 h-3.5 text-[#D4AF37]" />
                      <span>Drag or click card to flip</span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}