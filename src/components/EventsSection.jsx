import { Link } from "react-router-dom";
import { Sparkles, Calendar, Clock, ArrowRight } from "lucide-react";
import HoloCard from "./HoloCard";

const FEATURED_EVENTS = [
  {
    id: "hanuman-jayanti",
    badge: "Maha Utsavam",
    title: "Sri Hanuman Jayanti",
    price: "₹1,116",
    timing: "28 Dec 2026 • 5:30 AM Onwards",
    desc: "Grand Panchamrutha Abhishekam, 108 Kalasha Pooja, Maha Annadanam, and evening Rathotsavam celebrations.",
    image:
      "https://nyganeshtemple.org/wp-content/uploads/2019/11/Sri_Hanuman.jpg",
    preset: "gold",
  },
  {
    id: "sundarakanda-parayanam",
    badge: "Pournami Special",
    title: "Sundarakanda Parayanam",
    price: "₹501",
    timing: "24 Dec 2026 • 6:00 PM – 8:30 PM",
    desc: "Collective chanting of sacred Sundarakanda followed by Maha Harathi and special Prasadam distribution.",
    image:
      "https://i.pinimg.com/originals/e7/ba/7d/e7ba7d5e4c347f9873844e57dacb2c03.jpg",
    preset: "gold",
  },
  {
    id: "laksha-deepotsavam",
    badge: "Annual Event",
    title: "Laksha Deepotsavam",
    price: "₹2,116",
    timing: "09 Jan 2027 • 5:30 PM – 9:00 PM",
    desc: "Illumination of sacred lamps across the temple prakaram with Vedic homam and special blessings for sponsors.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQJqZslV3nP7N3e0CEH27t02sazrn1BXARqU_8Ak3j0HWsbmaH-BCXmjn4&s=10",
    preset: "gold",
  },
];

export default function EventsSection() {
  return (
    <section
      id="events"
      className="py-20 bg-white border-b border-[#E8D5B5]/80 relative z-10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-[#C84B11]">
            <Sparkles className="w-4 h-4 text-[#D4AF37]" />
            <span>Utsavalu &amp; Celebrations</span>
          </div>
          <h2 className="font-royal text-3xl sm:text-4xl font-bold text-[#4A1212] mt-2">
            Upcoming Temple Events
          </h2>
          <div className="gold-divider max-w-[180px] mx-auto my-4" />
          <p className="text-sm sm:text-base text-[#6B5B53]">
            Participate in grand temple festivals, monthly Sundarakanda
            Parayanam, and sponsor auspicious Utsava offerings for your family.
          </p>
        </div>

        {/* 3 HoloCard Event Items */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-8">
          {FEATURED_EVENTS.map((event) => (
            <div
              key={event.id}
              className="flex flex-col items-center text-center group h-full"
            >
              {/* 3D Interactive Golden HoloCard */}
              <div className="relative flex justify-center w-full">
                <HoloCard
                  image={event.image}
                  alt={event.title}
                  preset={event.preset}
                  foilColor="#f3df9e"
                  intensity={0.55}
                  edgeSparkle={0.85}
                  frame={3.5}
                  glare={0.45}
                  width={310}
                  aspectRatio={0.8}
                  radius={20}
                  tiltMax={12}
                  hoverScale={1.03}
                  idle={true}
                  shadow={true}
                />
              </div>

              {/* Event Details Card Below HoloCard */}
              <div className="mt-6 w-full max-w-[310px] flex-1 flex flex-col items-center">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FAF6F0] border border-[#E8D5B5] text-[11px] font-semibold text-[#C84B11] uppercase tracking-wider">
                  <Calendar className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>{event.badge}</span>
                </div>

                <h3 className="font-royal text-xl font-bold text-[#4A1212] mt-3 group-hover:text-[#C84B11] transition-colors">
                  {event.title}
                </h3>

                <div className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-medium text-[#6B5B53]">
                  <Clock className="w-3.5 h-3.5 text-[#C84B11]" />
                  <span>{event.timing}</span>
                </div>

                <p className="text-xs sm:text-sm text-[#5C4B43] mt-2.5 leading-relaxed mb-4">
                  {event.desc}
                </p>

                <div className="mt-auto pt-3.5 w-full border-t border-[#E8D5B5]/80 flex items-center justify-between">
                  <div className="text-left">
                    <span className="block text-[10px] uppercase tracking-wider text-[#6B5B53]">
                      Event Sponsorship
                    </span>
                    <span className="font-royal text-lg font-bold text-[#C84B11]">
                      {event.price}
                    </span>
                  </div>

                  <Link
                    to="/events"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#FAF6F0] hover:bg-[#C84B11] text-[#4A1212] hover:text-white text-xs font-semibold border border-[#D4AF37]/70 transition-colors"
                  >
                    Sponsor Event
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Events Redirect Button */}
        <div className="mt-14 text-center">
          <Link
            to="/events"
            className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#C84B11] hover:bg-[#A83B0A] text-white text-sm sm:text-base font-semibold border border-[#D4AF37]/70 shadow-lg shadow-[#C84B11]/20 transition-all hover:-translate-y-0.5"
          >
            <Calendar className="w-4 h-4" />
            View All Events
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}