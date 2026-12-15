import { Link } from "react-router-dom";
import {
  Flame,
  HeartHandshake,
  Calendar,
  Clock,
  Sparkles,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import ScrollStack, { ScrollStackItem } from "./ScrollStack";

const SERVICES = [
  {
    id: "darshan",
    tag: "01 • Nitya Darshanam",
    icon: Clock,
    title: "Daily Darshan & Aarti",
    desc: "Begin your day with the sacred Suprabhatam and Nitya Sindoora Alankaram of Sri Veeranjaneya Swamy. Experience peaceful Sarva Darshanam and divine evening Maha Harathi.",
    highlights: [
      "Morning Darshan: 5:30 AM – 12:30 PM",
      "Evening Darshan & Harathi: 4:30 PM – 8:30 PM",
      "Special Queue on Tuesdays & Saturdays",
    ],
    cta: "View Darshan Timings",
    path: "/darshan",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR9fVkLJu7jaIvlMvekcOYfPTALdMmzZ2q9SiraoFjJndGjIGQaLIm1eDYw&s=10",
    fallbackImage: "/images/temple.jpg",
  },
  {
    id: "sevas",
    tag: "02 • Sacred Rituals",
    icon: Flame,
    title: "Online Sevas & Archana",
    desc: "Book sacred temple rituals online in the name of your family with Gotram and Nakshatram. Participate in traditional Vedic poojas performed by temple priests.",
    highlights: [
      "Mangalvara & Shanivara Sindoor Archana",
      "Vadamala Seva & Panchamrutha Abhishekam",
      "Aaku Pooja & Sankata Nashana Stotra Archana",
    ],
    cta: "Book a Seva",
    path: "/sevas",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQyrJlPaIGVFFR2x-Q2yBeVSe4dgnVpYPD_niMFv1YpubMf-9x93d0S2Z5b&s=10",
    fallbackImage: "/images/hanuman.jpg",
  },
  {
    id: "donate",
    tag: "03 • Sacred Offering",
    icon: HeartHandshake,
    title: "E-Hundi & Nitya Annadanam",
    desc: "Contribute towards daily Nitya Annadanam, temple maintenance, and Go-Shala seva from anywhere. Every contribution supports feeding devotees and preserving Vedic traditions.",
    highlights: [
      "Auspicious offerings starting from ₹116",
      "Instant UPI & Online transfer support",
      "Digital receipt saved in your Devotee Profile",
    ],
    cta: "Donate to E-Hundi",
    path: "/donate",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSEZ9o_g30ZvQ5qNFLRfbOz803IzGNHyp9jD8DVR31f2aNRW7diD-gdxOo&s=10",
    fallbackImage: "/images/temple.jpg",
  },
  {
    id: "events",
    tag: "04 • Temple Celebrations",
    icon: Calendar,
    title: "Utsavalu & Special Events",
    desc: "Join thousands of devotees during auspicious temple festivals, Hanuman Jayanti celebrations, Sri Rama Navami, and monthly collective Sundarakanda Parayanams.",
    highlights: [
      "Sri Hanuman Jayanti Maha Utsavam",
      "Monthly Pournami Sundarakanda Parayanam",
      "Annual Brahmotsavam & Rathotsavam",
    ],
    cta: "Explore Upcoming Events",
    path: "/events",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQDjEZrqsZ0pa1223UJ2Kq7ymUJsV7gK2lWfzXmB9BhCd34c3qiMxaZAp66&s=10",
    fallbackImage: "/images/festival.jpg",
  },
];

export default function ServicesStack() {
  return (
    <section className="pt-16 pb-10 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      {/* Section Heading */}
      <div className="text-center max-w-2xl mx-auto mb-12">
        <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-[#C84B11]">
          <Sparkles className="w-4 h-4 text-[#D4AF37]" />
          <span>Temple Services</span>
        </div>
        <h2 className="font-royal text-3xl sm:text-4xl font-bold text-[#4A1212] mt-2">
          Sacred Offerings &amp; Devotee Sevas
        </h2>
        <div className="gold-divider max-w-[180px] mx-auto my-4" />
        <p className="text-sm sm:text-base text-[#6B5B53]">
          Scroll to explore daily darshan, sacred sevas, e-hundi offerings, and
          upcoming temple utsavalu.
        </p>
      </div>

      {/* React Bits ScrollStack with Alternating Left/Right Cards */}
      <ScrollStack
        useWindowScroll={true}
        stackPosition="84px"
        itemDistance={75}
        itemStackDistance={12}
        itemScale={0.035}
        baseScale={0.88}
        dimAmount={0.18}
        holdDistance={150}
        smoothScroll={true}
      >
        {SERVICES.map((item, index) => {
          const Icon = item.icon;
          const isImageRight = index % 2 === 1;

          return (
            <ScrollStackItem key={item.id}>
              <div className="grid grid-cols-1 lg:grid-cols-12 lg:grid-rows-1 items-stretch lg:h-[410px]">
                {/* Image Column */}
                <div
                  className={`relative lg:col-span-6 h-[220px] sm:h-[260px] lg:h-full min-h-0 overflow-hidden bg-[#240707] ${
                    isImageRight ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    onError={(e) => {
                      e.currentTarget.src = item.fallbackImage;
                    }}
                    className="absolute inset-0 w-full h-full object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1A0606]/70 via-transparent to-transparent" />

                  {/* Top Floating Gold Tag */}
                  <div className="absolute top-4 left-4 z-10 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#240707]/85 backdrop-blur-sm border border-[#D4AF37]/60 text-[#F3DF9E] text-xs font-semibold tracking-wider">
                    <Icon className="w-3.5 h-3.5 text-[#D4AF37]" />
                    <span>{item.tag}</span>
                  </div>
                </div>

                {/* Information Column */}
                <div
                  className={`lg:col-span-6 lg:h-full min-h-0 p-6 sm:p-7 lg:px-9 lg:py-6 flex flex-col justify-center gap-2.5 bg-white ${
                    isImageRight ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <div className="w-10 h-10 rounded-xl bg-[#FAF6F0] border border-[#E8D5B5] text-[#C84B11] flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>

                  <h3 className="font-royal text-xl sm:text-2xl lg:text-[26px] font-bold text-[#4A1212] leading-tight">
                    {item.title}
                  </h3>

                  <div className="gold-divider w-20" />

                  <p className="text-xs sm:text-sm text-[#5C4B43] leading-relaxed">
                    {item.desc}
                  </p>

                  <ul className="flex flex-col gap-1.5 pt-1">
                    {item.highlights.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2 text-xs sm:text-sm text-[#24140E]"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#C84B11] mt-0.5 shrink-0" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-2">
                    <Link
                      to={item.path}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#C84B11] hover:bg-[#A83B0A] text-white text-xs sm:text-sm font-semibold border border-[#D4AF37]/60 shadow-sm transition-all hover:-translate-y-0.5"
                    >
                      {item.cta}
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </ScrollStackItem>
          );
        })}
      </ScrollStack>
    </section>
  );
}