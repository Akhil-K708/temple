import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Calendar,
  Clock,
  Sparkles,
  CheckCircle2,
  X,
  User,
  Phone,
  Users,
  IndianRupee,
  Scissors,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import TearTicket from "../components/TearTicket";

const EVENTS_DATA = [
  {
    id: "hanuman-jayanti",
    ticketNo: "EVT-201",
    badge: "Maha Utsavam",
    title: "Sri Hanuman Jayanti Maha Utsavam",
    date: "28 Dec 2026",
    timing: "5:30 AM – 9:30 PM",
    amount: 1116,
    desc: "Grand Panchamrutha Abhishekam, 108 Kalasha Pooja, Maha Annadanam, and evening Rathotsavam procession.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT8kvwzrPbuacetLUQ49Q6EXLs4blt-Gdj3w-Le7aK-FL7uXR0VjNKGfcI&s=10",
  },
  {
    id: "sundarakanda-parayanam",
    ticketNo: "EVT-202",
    badge: "Pournami Special",
    title: "Pournami Sundarakanda Parayanam",
    date: "24 Dec 2026",
    timing: "6:00 PM – 8:30 PM",
    amount: 501,
    desc: "Sacred full-moon evening Sundarakanda Parayanam, Sankata Nashana prayers, and Maha Harathi.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR0-_KJKP_8zIaSj_YVHNoU8yxXtXDRVwEZHTJNuYIss9JTOYe4ucwIPmI&s=10",
  },
  {
    id: "laksha-deepotsavam",
    ticketNo: "EVT-203",
    badge: "Annual Utsavam",
    title: "Laksha Deepotsavam & Vedic Homam",
    date: "09 Jan 2027",
    timing: "5:30 PM – 9:00 PM",
    amount: 2116,
    desc: "Sacred illumination of lamps across the temple prakaram with Vedic Agni Homam and divine blessings.",
    image:
      "https://gopuja.com/_next/image?url=%2Fgallery%2Flibrary%2Fhoma-pandits-ceremony.webp&w=3840&q=75",
  },
  {
    id: "srirama-navami",
    ticketNo: "EVT-204",
    badge: "Temple Festival",
    title: "Sri Rama Pattabhishekam & Hanuman Seva",
    date: "16 Apr 2027",
    timing: "7:00 AM – 1:00 PM",
    amount: 751,
    desc: "Auspicious celebration honoring Lord Rama and Sri Veeranjaneya Swamy with Vedic chanting and Annadanam.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSRgVWPE7Jqvb-hI7HofHnv7i5hRMGo725uOzIBggybOQ&s",
  },
];

export default function EventsPage() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [bookingEvent, setBookingEvent] = useState(null);
  const [tornTicketId, setTornTicketId] = useState(null);
  const [passes, setPasses] = useState(1);
  const [devoteeName, setDevoteeName] = useState("");
  const [phone, setPhone] = useState("");
  const [gotram, setGotram] = useState("");
  const [bookingSuccess, setBookingSuccess] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const handleOpenEventBooking = (ev) => {
    if (!user) {
      navigate("/login", {
        state: {
          from: "/events",
          message: `Please login to book or sponsor "${ev.title}".`,
        },
      });
      return;
    }

    setTornTicketId(ev.id);
    setBookingEvent(ev);
    setPasses(1);
    setDevoteeName(user.name || "");
    setPhone(user.phone || "");
    setGotram("");
    setBookingSuccess("");
    setErrorMsg("");
  };

  const closeBooking = () => {
    setBookingEvent(null);
    setTornTicketId(null);
  };

  const totalAmount = bookingEvent ? bookingEvent.amount * passes : 0;

  const handleConfirmBooking = (e) => {
    e.preventDefault();
    if (!devoteeName.trim() || !phone.trim()) {
      setErrorMsg("Please enter Devotee Name and Mobile Number.");
      return;
    }
    const bookingId = `EVT-${Math.floor(100000 + Math.random() * 900000)}`;
    setBookingSuccess(bookingId);
    setErrorMsg("");
  };

  return (
    <main className="bg-[#FAF6F0] min-h-screen">
      {/* Hero Banner */}
      <section className="relative pt-32 pb-16 bg-gradient-to-br from-[#240707] via-[#3B0D0D] to-[#1A0606] text-[#FFFBF5] border-b border-[#D4AF37]/40 overflow-hidden">
        <div className="absolute -top-24 right-1/4 w-96 h-96 bg-[#C84B11]/20 rounded-full blur-[120px] pointer-events-none" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-[#E5B84B]">
            <Sparkles className="w-4 h-4 text-[#D4AF37]" />
            <span>Utsavalu &amp; Celebrations</span>
          </div>
          <h1 className="font-royal text-3xl sm:text-5xl font-bold mt-2">
            Upcoming Temple Events
          </h1>
          <div className="gold-divider max-w-[200px] mx-auto my-4" />
          <p className="text-sm sm:text-base text-[#E8D5B5] max-w-2xl mx-auto leading-relaxed">
            Drag and tear the golden event ticket stub below to book your
            participation and sponsor auspicious temple utsavalu.
          </p>
        </div>
      </section>

      {/* Interactive TearTicket Events Grid */}
      <section className="py-16 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-14 place-items-center">
          {EVENTS_DATA.map((ev, idx) => (
            <div
              key={ev.id}
              className="w-full max-w-[520px] flex flex-col items-center gap-4"
            >
              <TearTicket
                image={ev.image}
                imageAlt={ev.title}
                orientation="horizontal"
                scrim
                imageRadius={10}
                torn={tornTicketId === ev.id}
                onTear={() => handleOpenEventBooking(ev)}
                width={520}
                height={270}
                stubSize={165}
                radius={18}
                holes={12}
                holeSize={6}
                notch={4}
                roughness={0}
                tearAngle={28}
                stretch={28}
                resistance={0.42}
                rotate={idx % 2 === 0 ? -1.5 : 1.5}
                tilt
                tiltMax={8}
                tiltReach={240}
                parallax={6}
                perspective={1000}
                background="#240707"
                stubBackground="#3B0D0D"
                color="#FFFBF5"
                border
                borderColor="rgba(212, 175, 55, 0.55)"
                borderWidth={1.2}
                recenter
                ariaLabel={`Tear stub to book ${ev.title}`}
                stub={
                  <div className="h-full w-full p-4 flex flex-col justify-between text-center border-l border-dashed border-[#D4AF37]/30">
                    <div className="space-y-1">
                      <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#E5B84B]">
                        Event Pass
                      </p>
                      <p className="font-royal text-xl font-bold text-[#FFFBF5]">
                        ₹{ev.amount.toLocaleString("en-IN")}
                      </p>
                      <p className="text-[10px] text-[#E8D5B5]/85">
                        {ev.date}
                      </p>
                    </div>

                    <div className="py-2 px-2 rounded-xl bg-[#C84B11] text-white border border-[#D4AF37]/70 shadow-sm">
                      <span className="inline-flex items-center justify-center gap-1 text-[11px] font-bold uppercase tracking-wider">
                        <Scissors className="w-3.5 h-3.5" />
                        Tear to Book
                      </span>
                    </div>

                    <div className="space-y-0.5">
                      <p className="text-[10px] text-[#E8D5B5]/80 uppercase tracking-wider">
                        Sponsorship
                      </p>
                      <p className="font-mono text-[11px] font-semibold text-[#F3DF9E]">
                        No. {ev.ticketNo}
                      </p>
                    </div>
                  </div>
                }
              >
                <div className="h-full w-full p-5 flex flex-col justify-between">
                  <div>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#240707]/85 border border-[#D4AF37]/60 text-[#F3DF9E] text-[10px] font-semibold uppercase tracking-wider">
                      <Calendar className="w-3 h-3 text-[#D4AF37]" />
                      {ev.badge}
                    </span>
                  </div>

                  <div className="space-y-1">
                    <h2 className="font-royal text-lg sm:text-xl font-bold text-[#FFFBF5] leading-snug">
                      {ev.title}
                    </h2>
                    <p className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#E5B84B]">
                      <Clock className="w-3.5 h-3.5" />
                      {ev.date} • {ev.timing}
                    </p>
                    <p className="text-[11px] text-[#E8D5B5]/90 line-clamp-2 leading-relaxed">
                      {ev.desc}
                    </p>
                  </div>
                </div>
              </TearTicket>

              <button
                type="button"
                onClick={() => handleOpenEventBooking(ev)}
                className="text-xs font-semibold text-[#C84B11] hover:text-[#4A1212] underline underline-offset-4 transition-colors cursor-pointer"
              >
                Or click here to book {ev.title}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Event Sponsorship Booking Modal */}
      {bookingEvent && (
        <div
          onClick={closeBooking}
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl border-2 border-[#D4AF37]/70 max-w-lg w-full p-6 sm:p-8 shadow-2xl relative"
          >
            <button
              type="button"
              onClick={closeBooking}
              aria-label="Close modal"
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#FAF6F0] hover:bg-[#F1E6D6] text-[#4A1212] flex items-center justify-center cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {bookingSuccess ? (
              <div className="text-center py-6 space-y-4">
                <div className="w-14 h-14 mx-auto rounded-full bg-green-100 text-green-700 flex items-center justify-center">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="font-royal text-2xl font-bold text-[#4A1212]">
                  Event Booking Confirmed
                </h3>
                <p className="text-sm text-[#5C4B43]">
                  Thank you for sponsoring{" "}
                  <span className="font-semibold text-[#4A1212]">
                    {bookingEvent.title}
                  </span>{" "}
                  ({bookingEvent.date}).
                </p>
                <div className="bg-[#FAF6F0] border border-[#E8D5B5] rounded-2xl p-4 text-xs sm:text-sm text-[#24140E] space-y-1.5">
                  <p>
                    <strong>Booking ID:</strong> {bookingSuccess}
                  </p>
                  <p>
                    <strong>Devotee:</strong> {devoteeName} ({phone})
                  </p>
                  <p>
                    <strong>Passes / Sankalpams:</strong> {passes}
                  </p>
                  <p className="font-bold text-[#C84B11] text-base pt-1">
                    Total Paid: ₹{totalAmount.toLocaleString("en-IN")}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={closeBooking}
                  className="px-6 py-2.5 rounded-full bg-[#C84B11] hover:bg-[#A83B0A] text-white text-sm font-semibold cursor-pointer"
                >
                  Done
                </button>
              </div>
            ) : (
              <>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#C84B11]">
                  {bookingEvent.date} • {bookingEvent.timing}
                </p>
                <h3 className="font-royal text-2xl font-bold text-[#4A1212] mt-1">
                  {bookingEvent.title}
                </h3>

                {errorMsg && (
                  <div className="mt-4 p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700">
                    {errorMsg}
                  </div>
                )}

                <form onSubmit={handleConfirmBooking} className="mt-5 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#4A1212] mb-1">
                        Devotee Name *
                      </label>
                      <div className="relative">
                        <User className="w-4 h-4 text-[#C84B11] absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          value={devoteeName}
                          onChange={(e) => setDevoteeName(e.target.value)}
                          className="w-full pl-9 pr-3 py-2 rounded-xl bg-[#FAF6F0] border border-[#E8D5B5] focus:border-[#C84B11] focus:bg-white focus:outline-none text-sm"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#4A1212] mb-1">
                        Mobile Number *
                      </label>
                      <div className="relative">
                        <Phone className="w-4 h-4 text-[#C84B11] absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          className="w-full pl-9 pr-3 py-2 rounded-xl bg-[#FAF6F0] border border-[#E8D5B5] focus:border-[#C84B11] focus:bg-white focus:outline-none text-sm"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#4A1212] mb-1">
                        Gotram (Optional)
                      </label>
                      <input
                        type="text"
                        value={gotram}
                        onChange={(e) => setGotram(e.target.value)}
                        placeholder="e.g. Bharadwaja"
                        className="w-full px-3 py-2 rounded-xl bg-[#FAF6F0] border border-[#E8D5B5] focus:border-[#C84B11] focus:bg-white focus:outline-none text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#4A1212] mb-1">
                        Number of Passes / Sankalpams
                      </label>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setPasses((p) => Math.max(1, p - 1))}
                          className="w-9 h-9 rounded-xl bg-[#FAF6F0] border border-[#E8D5B5] font-bold text-[#4A1212] cursor-pointer"
                        >
                          -
                        </button>
                        <span className="flex-1 text-center font-bold text-sm text-[#24140E] inline-flex items-center justify-center gap-1.5">
                          <Users className="w-4 h-4 text-[#C84B11]" />
                          {passes}
                        </span>
                        <button
                          type="button"
                          onClick={() => setPasses((p) => Math.min(10, p + 1))}
                          className="w-9 h-9 rounded-xl bg-[#FAF6F0] border border-[#E8D5B5] font-bold text-[#4A1212] cursor-pointer"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="bg-[#FAF6F0] border border-[#E8D5B5] rounded-2xl p-4 flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#4A1212]">
                      Total Sponsorship Payable
                    </span>
                    <span className="font-royal text-xl font-bold text-[#C84B11] inline-flex items-center">
                      <IndianRupee className="w-4 h-4" />
                      {totalAmount.toLocaleString("en-IN")}
                    </span>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 rounded-full bg-[#C84B11] hover:bg-[#A83B0A] text-white text-sm font-semibold border border-[#D4AF37]/70 shadow-md transition-all cursor-pointer"
                  >
                    Pay &amp; Confirm Booking • ₹
                    {totalAmount.toLocaleString("en-IN")}
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </main>
  );
}