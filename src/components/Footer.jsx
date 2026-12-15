import { Link } from "react-router-dom";
import { Flame, MapPin, Phone, Mail, Clock } from "lucide-react";

const QUICK_LINKS = [
  { label: "Home", to: "/" },
  { label: "About Temple", to: "/about" },
  { label: "Darshan & Aarti Timings", to: "/darshan" },
  { label: "Online Seva Booking", to: "/sevas" },
  { label: "Upcoming Utsavalu", to: "/events" },
  { label: "E-Hundi Donations", to: "/donate" },
  { label: "Photo Gallery", to: "/gallery" },
  { label: "Contact Temple", to: "/contact" },
];

export default function Footer() {
  return (
    <footer className="bg-[#240707] text-[#E8D5B5] border-t-4 border-[#D4AF37]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Column 1: Temple Brand */}
          <div className="space-y-4">
            <Link
              to="/"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="flex items-center gap-3 group w-fit"
            >
              <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#C84B11] to-[#7A1C0A] border-2 border-[#D4AF37] flex items-center justify-center group-hover:scale-105 transition-transform">
                <Flame className="w-5 h-5 text-[#F7E7C6]" />
              </div>
              <div>
                <h3 className="font-royal text-lg font-bold text-[#FFFBF5] leading-tight">
                  Sri Veeranjaneya
                </h3>
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#E5B84B]">
                  Swamy Devasthanam
                </p>
              </div>
            </Link>
            <p className="text-sm text-[#D6C2A8] leading-relaxed">
              A sacred abode dedicated to Lord Hanuman, serving devotees with
              daily Vedic rituals, Nitya Annadanam, and spiritual festivals.
            </p>
            <p className="font-royal text-xs tracking-widest text-[#D4AF37]">
              JAI BAJRANGBALI • JAI SRI RAM
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="font-royal text-base font-bold text-[#F3DF9E] mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-sm">
              {QUICK_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    className="hover:text-[#D4AF37] transition-colors inline-flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C84B11]" />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Daily Timings */}
          <div>
            <h4 className="font-royal text-base font-bold text-[#F3DF9E] mb-4">
              Temple Timings
            </h4>
            <ul className="space-y-3 text-sm text-[#D6C2A8]">
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#D4AF37] mt-0.5 shrink-0" />
                <div>
                  <span className="block text-[#FFFBF5] font-medium">
                    Suprabhatam &amp; Abhishekam
                  </span>
                  <span>5:30 AM – 7:00 AM</span>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#D4AF37] mt-0.5 shrink-0" />
                <div>
                  <span className="block text-[#FFFBF5] font-medium">
                    Sarva Darshanam
                  </span>
                  <span>7:00 AM – 12:30 PM</span>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#D4AF37] mt-0.5 shrink-0" />
                <div>
                  <span className="block text-[#FFFBF5] font-medium">
                    Evening Darshan &amp; Harathi
                  </span>
                  <span>4:30 PM – 8:30 PM</span>
                </div>
              </li>
            </ul>
          </div>

          {/* Column 4: Temple Office Contact */}
          <div>
            <h4 className="font-royal text-base font-bold text-[#F3DF9E] mb-4">
              Temple Office
            </h4>
            <ul className="space-y-3 text-sm text-[#D6C2A8]">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#D4AF37] mt-0.5 shrink-0" />
                <span>
                  Sri Veeranjaneya Swamy Temple Road, Main Kshetram, Hyderabad,
                  Telangana - 500001
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <a
                  href="tel:+919876543210"
                  className="hover:text-[#FFFBF5] transition-colors"
                >
                  +91 98765 43210
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <a
                  href="mailto:info@hanumantemple.org"
                  className="hover:text-[#FFFBF5] transition-colors"
                >
                  info@hanumantemple.org
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Gold Divider & Copyright */}
        <div className="gold-divider my-8 opacity-40" />
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#BFA88E]">
          <p>
            © {new Date().getFullYear()} Sri Veeranjaneya Swamy Devasthanam. All
            rights reserved.
          </p>
          <p>Designed with Devotion for Devotees</p>
        </div>
      </div>
    </footer>
  );
}