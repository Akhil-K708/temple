import { useState, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X, Flame, HeartHandshake } from "lucide-react";

const NAV_LINKS = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Darshan", to: "/darshan" },
  { label: "Sevas", to: "/sevas" },
  { label: "Events", to: "/events" },
  { label: "Gallery", to: "/gallery" },
  { label: "Contact", to: "/contact" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const location = useLocation();

  const isHomePage = location.pathname === "/";
  const isDonatePage = location.pathname === "/donate";

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const solidHeader = isScrolled || !isHomePage;

  return (
    <header className="fixed top-0 left-0 right-0 z-40 transition-all duration-300">
      <nav
        className={`transition-all duration-300 ${
          solidHeader
            ? "bg-[#FAF6F0]/95 backdrop-blur-md shadow-md border-b border-[#E8D5B5]"
            : "bg-gradient-to-b from-[#1A0606]/90 to-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-[72px]">
            {/* Temple Logo */}
            <Link
              to="/"
              onClick={() => {
                setMobileMenuOpen(false);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="flex items-center gap-3 group"
            >
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#C84B11] to-[#7A1C0A] border-2 border-[#D4AF37] flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
                <Flame className="w-5 h-5 text-[#F7E7C6]" />
              </div>
              <div>
                <span
                  className={`font-royal block text-base sm:text-lg font-bold tracking-wide leading-tight ${
                    solidHeader ? "text-[#4A1212]" : "text-[#FFFBF5]"
                  }`}
                >
                  Sri Veeranjaneya
                </span>
                <span
                  className={`block text-[10px] uppercase tracking-[0.2em] font-semibold ${
                    solidHeader ? "text-[#C84B11]" : "text-[#E5B84B]"
                  }`}
                >
                  Swamy Devasthanam
                </span>
              </div>
            </Link>

            {/* Desktop Menu with Active Indicator */}
            <div className="hidden lg:flex items-center gap-7">
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.label}
                  to={link.to}
                  end={link.to === "/"}
                  className={({ isActive }) =>
                    `text-sm transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:bg-[#D4AF37] after:transition-all ${
                      isActive
                        ? solidHeader
                          ? "font-semibold text-[#C84B11] after:w-full"
                          : "font-semibold text-[#E5B84B] after:w-full"
                        : solidHeader
                          ? "font-medium text-[#24140E] hover:text-[#C84B11] after:w-0 hover:after:w-full"
                          : "font-medium text-[#FAF6F0] hover:text-[#E5B84B] after:w-0 hover:after:w-full"
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </div>

            {/* Desktop Right Action */}
            <div className="hidden lg:flex items-center gap-3">
              <NavLink
                to="/donate"
                className={`inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#C84B11] hover:bg-[#A83B0A] text-white text-sm font-semibold border border-[#D4AF37]/60 shadow-sm transition-all cursor-pointer ${
                  isDonatePage
                    ? "ring-2 ring-[#D4AF37] ring-offset-2 ring-offset-[#FAF6F0]"
                    : ""
                }`}
              >
                <HeartHandshake className="w-4 h-4" />
                E-Hundi
              </NavLink>
            </div>

            {/* Mobile Hamburger */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle Menu"
              className={`lg:hidden p-2 rounded-lg transition-colors cursor-pointer ${
                solidHeader ? "text-[#4A1212]" : "text-white"
              }`}
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#FAF6F0] border-t border-[#E8D5B5] shadow-xl px-5 py-5 space-y-4">
            <div className="flex flex-col space-y-1.5">
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.label}
                  to={link.to}
                  end={link.to === "/"}
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `py-2.5 px-3 rounded-lg transition-colors ${
                      isActive
                        ? "bg-[#F1E6D6] text-[#C84B11] font-semibold border-l-4 border-[#C84B11]"
                        : "text-[#24140E] font-medium hover:bg-[#F1E6D6] hover:text-[#C84B11]"
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </div>

            <div className="pt-3 border-t border-[#E8D5B5] flex flex-col gap-2.5">
              <NavLink
                to="/donate"
                onClick={() => setMobileMenuOpen(false)}
                className={`w-full py-2.5 rounded-full bg-[#C84B11] text-white text-center font-semibold flex items-center justify-center gap-2 ${
                  isDonatePage ? "ring-2 ring-[#D4AF37]" : ""
                }`}
              >
                <HeartHandshake className="w-4 h-4" />
                Donate to E-Hundi
              </NavLink>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}