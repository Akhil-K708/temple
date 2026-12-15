import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Flame,
  Sparkles,
  Clock,
  CheckCircle2,
  X,
  Calendar,
  User,
  Phone,
  BookOpen,
  Scissors,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import TearTicket from "../components/TearTicket";

const SEVAS_LIST = [
  {
    id: "nitya-archana",
    ticketNo: "SV-101",
    category: "Daily Pooja",
    title: "Nitya Ashtothara Archana",
    timing: "Daily • 7:00 AM – 11:30 AM",
    duration: "20 Mins",
    desc: "Sacred chanting of 108 names of Sri Veeranjaneya Swamy in the name of the devotee and family.",
    image:
      "https://d161fa2zahtt3z.cloudfront.net/pooja/card/hanuman.png",
  },
  {
    id: "sindoor-alankaram",
    ticketNo: "SV-102",
    category: "Tue & Sat Special",
    title: "Sindoora Alankaram & Abhishekam",
    timing: "Tue & Sat • 6:00 AM – 10:30 AM",
    duration: "45 Mins",
    desc: "Traditional sacred oil and sindoor decoration of Lord Hanuman for courage, protection, and strength.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcToO7VFfX-NGBE0dscXN72Itkpm3mhED6xYGEKn4tibaH5Jkniu48Jyub8Y&s=10",
  },
  {
    id: "vadamala-aaku-pooja",
    ticketNo: "SV-103",
    category: "Auspicious Offering",
    title: "Vadamala & Betel Leaf Pooja",
    timing: "Tue & Sat • 7:30 AM – 11:30 AM",
    duration: "30 Mins",
    desc: "Devotional offering of sacred garlands and betel leaves to remove obstacles and bring positivity.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRwMLpG7iprAJVNOCLu1xNH4JG72Wp3FXbybCeX-3MZCJ6SL8CH-Fu6hlhI&s=10",
  },
  {
    id: "chalisa-parayanam",
    ticketNo: "SV-104",
    category: "Group Seva",
    title: "Hanuman Chalisa & Sundarakanda",
    timing: "Evening • 5:30 PM – 7:30 PM",
    duration: "90 Mins",
    desc: "Collective devotional chanting with devotees followed by evening Maha Harathi and prasadam.",
    image:
      "https://gitapress.org/uploads/media1772104401706.webp",
  },
];

export default function SevasPage() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [selectedSeva, setSelectedSeva] = useState(null);
  const [tornTicketId, setTornTicketId] = useState(null);
  const [devoteeName, setDevoteeName] = useState("");
  const [phone, setPhone] = useState("");
  const [gotram, setGotram] = useState("");
  const [nakshatram, setNakshatram] = useState("");
  const [sevaDate, setSevaDate] = useState("");
  const [submittedRef, setSubmittedRef] = useState("");
  const [formError, setFormError] = useState("");

  const openBooking = (seva) => {
    if (!user) {
      navigate("/login", {
        state: {
          from: "/sevas",
          message: `Please login to register for "${seva.title}".`,
        },
      });
      return;
    }

    setTornTicketId(seva.id);
    setSelectedSeva(seva);
    setSubmittedRef("");
    setFormError("");
    setDevoteeName(user.name || "");
    setPhone(user.phone || "");
    setGotram("");
    setNakshatram("");
    setSevaDate("");
  };

  const closeBooking = () => {
    setSelectedSeva(null);
    setTornTicketId(null);
  };

  const handleBookSubmit = (e) => {
    e.preventDefault();
    if (!devoteeName.trim() || !phone.trim() || !sevaDate) {
      setFormError(
        "Please fill in Devotee Name, Mobile Number, and Preferred Date."
      );
      return;
    }
    const refId = `SV-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedRef(refId);
    setFormError("");
  };

  return (
    <main className="bg-[#FAF6F0] min-h-screen">
      {/* Hero Banner */}
      <section className="relative pt-32 pb-16 bg-gradient-to-br from-[#240707] via-[#3B0D0D] to-[#1A0606] text-[#FFFBF5] border-b border-[#D4AF37]/40 overflow-hidden">
        <div className="absolute -top-24 right-1/4 w-96 h-96 bg-[#C84B11]/20 rounded-full blur-[120px] pointer-events-none" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-[#E5B84B]">
            <Sparkles className="w-4 h-4 text-[#D4AF37]" />
            <span>Sacred Rituals &amp; Poojas</span>
          </div>
          <h1 className="font-royal text-3xl sm:text-5xl font-bold mt-2">
            Temple Sevas &amp; Sankalpam
          </h1>
          <div className="gold-divider max-w-[200px] mx-auto my-4" />
          <p className="text-sm sm:text-base text-[#E8D5B5] max-w-2xl mx-auto leading-relaxed">
            Drag and tear the golden ticket stub on any Seva below to register
            your family Gotram, Nakshatram, and preferred date.
          </p>
        </div>
      </section>

      {/* Interactive TearTicket Sevas Grid */}
      <section className="py-16 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-14 place-items-center">
          {SEVAS_LIST.map((seva, idx) => (
            <div
              key={seva.id}
              className="w-full max-w-[520px] flex flex-col items-center gap-4"
            >
              <TearTicket
                image={seva.image}
                imageAlt={seva.title}
                orientation="horizontal"
                scrim
                imageRadius={10}
                torn={tornTicketId === seva.id}
                onTear={() => openBooking(seva)}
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
                ariaLabel={`Tear stub to register for ${seva.title}`}
                stub={
                  <div className="h-full w-full p-4 flex flex-col justify-between text-center border-l border-dashed border-[#D4AF37]/30">
                    <div className="space-y-1">
                      <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#C84B11]/25 border border-[#D4AF37]/60 text-[#E5B84B] mx-auto">
                        <Flame className="w-4 h-4" />
                      </span>
                      <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#E5B84B]">
                        Seva Pass
                      </p>
                      <p className="font-royal text-xs font-bold text-[#FFFBF5]">
                        {seva.duration}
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
                        Sankalpam
                      </p>
                      <p className="font-mono text-[11px] font-semibold text-[#F3DF9E]">
                        No. {seva.ticketNo}
                      </p>
                    </div>
                  </div>
                }
              >
                <div className="h-full w-full p-5 flex flex-col justify-between">
                  <div>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#240707]/85 border border-[#D4AF37]/60 text-[#F3DF9E] text-[10px] font-semibold uppercase tracking-wider">
                      <Sparkles className="w-3 h-3 text-[#D4AF37]" />
                      {seva.category}
                    </span>
                  </div>

                  <div className="space-y-1">
                    <h2 className="font-royal text-lg sm:text-xl font-bold text-[#FFFBF5] leading-snug">
                      {seva.title}
                    </h2>
                    <p className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#E5B84B]">
                      <Clock className="w-3.5 h-3.5" />
                      {seva.timing}
                    </p>
                    <p className="text-[11px] text-[#E8D5B5]/90 line-clamp-2 leading-relaxed">
                      {seva.desc}
                    </p>
                  </div>
                </div>
              </TearTicket>

              <button
                type="button"
                onClick={() => openBooking(seva)}
                className="text-xs font-semibold text-[#C84B11] hover:text-[#4A1212] underline underline-offset-4 transition-colors cursor-pointer"
              >
                Or click here to register {seva.title}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Seva Sankalpam Registration Modal */}
      {selectedSeva && (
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

            {submittedRef ? (
              <div className="text-center py-6 space-y-4">
                <div className="w-14 h-14 mx-auto rounded-full bg-green-100 text-green-700 flex items-center justify-center">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="font-royal text-2xl font-bold text-[#4A1212]">
                  Seva Sankalpam Registered
                </h3>
                <p className="text-sm text-[#5C4B43]">
                  Your request for{" "}
                  <span className="font-semibold text-[#4A1212]">
                    {selectedSeva.title}
                  </span>{" "}
                  on <span className="font-semibold">{sevaDate}</span> has been
                  noted by the temple office.
                </p>
                <div className="bg-[#FAF6F0] border border-[#E8D5B5] rounded-2xl p-4 text-xs text-[#4A3B34] space-y-1">
                  <p>
                    <strong>Reference ID:</strong> {submittedRef}
                  </p>
                  <p>
                    <strong>Devotee:</strong> {devoteeName} ({phone})
                  </p>
                  {gotram && (
                    <p>
                      <strong>Gotram / Nakshatram:</strong> {gotram}{" "}
                      {nakshatram ? `• ${nakshatram}` : ""}
                    </p>
                  )}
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
                  {selectedSeva.category}
                </p>
                <h3 className="font-royal text-2xl font-bold text-[#4A1212] mt-1">
                  {selectedSeva.title}
                </h3>
                <p className="text-xs text-[#6B5B53] mt-1">
                  {selectedSeva.timing}
                </p>

                {formError && (
                  <div className="mt-4 p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700">
                    {formError}
                  </div>
                )}

                <form onSubmit={handleBookSubmit} className="mt-5 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#4A1212] mb-1">
                        Devotee Full Name *
                      </label>
                      <div className="relative">
                        <User className="w-4 h-4 text-[#C84B11] absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          value={devoteeName}
                          onChange={(e) => setDevoteeName(e.target.value)}
                          placeholder="Full name"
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
                          placeholder="+91 98765 43210"
                          className="w-full pl-9 pr-3 py-2 rounded-xl bg-[#FAF6F0] border border-[#E8D5B5] focus:border-[#C84B11] focus:bg-white focus:outline-none text-sm"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#4A1212] mb-1">
                        Gotram
                      </label>
                      <div className="relative">
                        <BookOpen className="w-4 h-4 text-[#C84B11] absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          value={gotram}
                          onChange={(e) => setGotram(e.target.value)}
                          placeholder="e.g. Kashyapa"
                          className="w-full pl-9 pr-3 py-2 rounded-xl bg-[#FAF6F0] border border-[#E8D5B5] focus:border-[#C84B11] focus:bg-white focus:outline-none text-sm"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#4A1212] mb-1">
                        Nakshatram
                      </label>
                      <input
                        type="text"
                        value={nakshatram}
                        onChange={(e) => setNakshatram(e.target.value)}
                        placeholder="e.g. Swathi / Rohini"
                        className="w-full px-3 py-2 rounded-xl bg-[#FAF6F0] border border-[#E8D5B5] focus:border-[#C84B11] focus:bg-white focus:outline-none text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#4A1212] mb-1">
                      Preferred Seva Date *
                    </label>
                    <div className="relative">
                      <Calendar className="w-4 h-4 text-[#C84B11] absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="date"
                        value={sevaDate}
                        onChange={(e) => setSevaDate(e.target.value)}
                        className="w-full pl-9 pr-3 py-2 rounded-xl bg-[#FAF6F0] border border-[#E8D5B5] focus:border-[#C84B11] focus:bg-white focus:outline-none text-sm"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 rounded-full bg-[#C84B11] hover:bg-[#A83B0A] text-white text-sm font-semibold border border-[#D4AF37]/70 shadow-md transition-all cursor-pointer"
                  >
                    Confirm Seva Sankalpam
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