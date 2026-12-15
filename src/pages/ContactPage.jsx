import { useState } from "react";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Sparkles,
  Send,
  CheckCircle2,
  MessageSquare,
  User,
} from "lucide-react";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("Darshan & Pooja Enquiry");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !message.trim()) {
      setError("Please enter your Name, Mobile Number, and Message.");
      return;
    }
    setSent(true);
    setError("");
  };

  const resetForm = () => {
    setName("");
    setEmail("");
    setPhone("");
    setSubject("Darshan & Pooja Enquiry");
    setMessage("");
    setSent(false);
    setError("");
  };

  return (
    <main className="bg-[#FAF6F0] min-h-screen">
      {/* Hero Banner */}
      <section className="relative pt-32 pb-16 bg-gradient-to-br from-[#240707] via-[#3B0D0D] to-[#1A0606] text-[#FFFBF5] border-b border-[#D4AF37]/40 overflow-hidden">
        <div className="absolute -top-24 right-1/4 w-96 h-96 bg-[#C84B11]/20 rounded-full blur-[120px] pointer-events-none" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-[#E5B84B]">
            <Sparkles className="w-4 h-4 text-[#D4AF37]" />
            <span>Temple Office &amp; Helpdesk</span>
          </div>
          <h1 className="font-royal text-3xl sm:text-5xl font-bold mt-2">
            Contact Devasthanam
          </h1>
          <div className="gold-divider max-w-[200px] mx-auto my-4" />
          <p className="text-sm sm:text-base text-[#E8D5B5] max-w-2xl mx-auto leading-relaxed">
            Reach out to Sri Veeranjaneya Swamy Devasthanam office for darshan
            guidance, seva queries, event sponsorships, and Annadanam support.
          </p>
        </div>
      </section>

      {/* Contact Info Cards + Form */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left 5 Cols: Temple Contact Details */}
          <div className="lg:col-span-5 space-y-5">
            <div className="bg-white rounded-3xl p-6 sm:p-7 border border-[#E8D5B5] shadow-sm space-y-5">
              <h2 className="font-royal text-2xl font-bold text-[#4A1212]">
                Temple Information
              </h2>
              <div className="gold-divider w-24" />

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#FAF6F0] border border-[#E8D5B5] text-[#C84B11] flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-royal text-sm font-bold text-[#4A1212]">
                    Kshetram Address
                  </h3>
                  <p className="text-xs sm:text-sm text-[#6B5B53] mt-1 leading-relaxed">
                    Sri Veeranjaneya Swamy Temple Road, Main Kshetram,
                    Hyderabad, Telangana - 500001
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#FAF6F0] border border-[#E8D5B5] text-[#C84B11] flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-royal text-sm font-bold text-[#4A1212]">
                    Temple Office Phone
                  </h3>
                  <a
                    href="tel:+919876543210"
                    className="block text-xs sm:text-sm text-[#C84B11] font-semibold hover:underline mt-1"
                  >
                    +91 98765 43210
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#FAF6F0] border border-[#E8D5B5] text-[#C84B11] flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-royal text-sm font-bold text-[#4A1212]">
                    Official Email
                  </h3>
                  <a
                    href="mailto:info@hanumantemple.org"
                    className="block text-xs sm:text-sm text-[#C84B11] font-semibold hover:underline mt-1"
                  >
                    info@hanumantemple.org
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#FAF6F0] border border-[#E8D5B5] text-[#C84B11] flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-royal text-sm font-bold text-[#4A1212]">
                    Office &amp; Darshan Hours
                  </h3>
                  <p className="text-xs sm:text-sm text-[#6B5B53] mt-1">
                    Morning: 5:30 AM – 12:30 PM
                  </p>
                  <p className="text-xs sm:text-sm text-[#6B5B53]">
                    Evening: 4:30 PM – 8:30 PM
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right 7 Cols: Devotee Message Form */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-7 sm:p-9 border border-[#E8D5B5] shadow-md">
            {sent ? (
              <div className="text-center py-10 space-y-4">
                <div className="w-14 h-14 mx-auto rounded-full bg-green-100 text-green-700 flex items-center justify-center">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h2 className="font-royal text-2xl font-bold text-[#4A1212]">
                  Message Received
                </h2>
                <p className="text-sm text-[#5C4B43] max-w-md mx-auto">
                  Thank you, <span className="font-semibold">{name}</span>. Our
                  temple office team will get back to you on{" "}
                  <span className="font-semibold">{phone}</span> shortly.
                </p>
                <button
                  type="button"
                  onClick={resetForm}
                  className="px-6 py-2.5 rounded-full bg-[#C84B11] hover:bg-[#A83B0A] text-white text-sm font-semibold cursor-pointer"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <>
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#C84B11]">
                  <MessageSquare className="w-4 h-4 text-[#D4AF37]" />
                  <span>Send an Enquiry</span>
                </div>
                <h2 className="font-royal text-2xl sm:text-3xl font-bold text-[#4A1212] mt-1">
                  Devotee Support Form
                </h2>
                <div className="gold-divider w-24 my-3.5" />

                {error && (
                  <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700">
                    {error}
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4 mt-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#4A1212] mb-1.5">
                        Your Name *
                      </label>
                      <div className="relative">
                        <User className="w-4 h-4 text-[#C84B11] absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Full name"
                          className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#FAF6F0] border border-[#E8D5B5] focus:border-[#C84B11] focus:bg-white focus:outline-none text-sm"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#4A1212] mb-1.5">
                        Mobile Number *
                      </label>
                      <div className="relative">
                        <Phone className="w-4 h-4 text-[#C84B11] absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+91 98765 43210"
                          className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#FAF6F0] border border-[#E8D5B5] focus:border-[#C84B11] focus:bg-white focus:outline-none text-sm"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#4A1212] mb-1.5">
                        Email Address (Optional)
                      </label>
                      <div className="relative">
                        <Mail className="w-4 h-4 text-[#C84B11] absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="devotee@gmail.com"
                          className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#FAF6F0] border border-[#E8D5B5] focus:border-[#C84B11] focus:bg-white focus:outline-none text-sm"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#4A1212] mb-1.5">
                        Enquiry Topic
                      </label>
                      <select
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF6F0] border border-[#E8D5B5] focus:border-[#C84B11] focus:bg-white focus:outline-none text-sm text-[#24140E]"
                      >
                        <option>Darshan &amp; Pooja Enquiry</option>
                        <option>Event Sponsorship</option>
                        <option>Nitya Annadanam / E-Hundi</option>
                        <option>General Temple Information</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#4A1212] mb-1.5">
                      Message *
                    </label>
                    <textarea
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Write your message or query for the temple office..."
                      className="w-full px-4 py-2.5 rounded-xl bg-[#FAF6F0] border border-[#E8D5B5] focus:border-[#C84B11] focus:bg-white focus:outline-none text-sm resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-[#C84B11] hover:bg-[#A83B0A] text-white text-sm font-semibold border border-[#D4AF37]/70 shadow-md transition-all cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    Send Message
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}