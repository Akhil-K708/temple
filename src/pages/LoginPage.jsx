import { useState } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import {
  Flame,
  Mail,
  Lock,
  Eye,
  EyeOff,
  AlertCircle,
  Sparkles,
  ArrowRight,
  UserCheck,
  User,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function LoginPage() {
  const [mode, setMode] = useState("login"); // "login" | "register"
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const redirectPath = location.state?.from || "/profile";
  const redirectMessage = location.state?.message || "";

  const handleModeSwitch = (nextMode) => {
    setMode(nextMode);
    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (mode === "register" && (!name.trim() || !phone.trim())) {
      setError("Please enter your full name and mobile number.");
      return;
    }

    if (!email.trim() || !password.trim()) {
      setError("Please enter both your email/mobile and password.");
      return;
    }

    if (password.length < 4) {
      setError("Password must be at least 4 characters.");
      return;
    }

    const derivedName =
      mode === "register"
        ? name.trim()
        : email.includes("@")
          ? email
              .split("@")[0]
              .replace(/[._-]/g, " ")
              .replace(/\b\w/g, (c) => c.toUpperCase())
          : "Ramesh Sharma";

    login({
      name: derivedName || "Ramesh Sharma",
      email: email.includes("@") ? email.trim() : "devotee@hanumantemple.org",
      phone:
        mode === "register"
          ? phone.trim()
          : email.includes("@")
            ? "+91 98765 43210"
            : email.trim(),
    });

    navigate(redirectPath, { replace: true });
  };

  const handleQuickDemoLogin = () => {
    login({
      name: "Ramesh Sharma",
      email: "ramesh.devotee@gmail.com",
      phone: "+91 98765 43210",
    });
    navigate(redirectPath, { replace: true });
  };

  return (
    <main className="min-h-screen bg-[#FAF6F0] pt-28 pb-16 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
      <div className="w-full max-w-5xl bg-white rounded-3xl border border-[#D4AF37]/70 shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
        {/* Left Royal Temple Banner */}
        <div className="relative lg:col-span-5 bg-gradient-to-br from-[#240707] via-[#3B0D0D] to-[#1A0606] text-[#FFFBF5] p-8 sm:p-10 flex flex-col justify-between overflow-hidden">
          <img
            src="/images/temple.jpg"
            alt="Sri Veeranjaneya Swamy Temple"
            className="absolute inset-0 w-full h-full object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1A0606]/95 via-[#2E0A0A]/75 to-[#1A0606]/85" />

          {/* Top Temple Brand */}
          <div className="relative z-10 flex items-center gap-3">
            <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#C84B11] to-[#7A1C0A] border-2 border-[#D4AF37] flex items-center justify-center shadow-md shrink-0">
              <Flame className="w-5 h-5 text-[#F7E7C6]" />
            </div>
            <div>
              <p className="font-royal text-base font-bold leading-tight">
                Sri Veeranjaneya
              </p>
              <p className="text-[10px] uppercase tracking-[0.22em] text-[#E5B84B] font-semibold">
                Swamy Devasthanam
              </p>
            </div>
          </div>

          {/* Center Deity Portrait & Shloka */}
          <div className="relative z-10 my-8 text-center">
            <div className="relative w-44 h-52 mx-auto mb-5">
              <div className="absolute -inset-2 rounded-t-[100px] rounded-b-2xl border border-[#D4AF37]/60 pointer-events-none" />
              <div className="w-full h-full overflow-hidden rounded-t-[96px] rounded-b-xl border-2 border-[#D4AF37] shadow-xl bg-[#2A0909]">
                <img
                  src="/images/hanuman.jpg"
                  alt="Lord Hanuman"
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </div>

            <div className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-[#E5B84B] font-semibold">
              <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>Jai Bajrangbali • Jai Sri Ram</span>
            </div>

            <h2 className="font-royal text-2xl font-bold text-[#FFFBF5] mt-2">
              Devotee Seva Portal
            </h2>
            <p className="text-xs sm:text-sm text-[#E8D5B5] mt-2 leading-relaxed">
              Sign in to offer E-Hundi Kanuka, support Nitya Annadanam, and
              access your instant digital donation receipts anytime.
            </p>
          </div>

          {/* Bottom Trust Note */}
          <div className="relative z-10 flex items-center justify-center lg:justify-start gap-2 text-xs text-[#E8D5B5]/90 pt-4 border-t border-[#D4AF37]/30">
            <ShieldCheck className="w-4 h-4 text-[#D4AF37] shrink-0" />
            <span>Official Temple Devotee Account • Secure Portal</span>
          </div>
        </div>

        {/* Right Form Panel */}
        <div className="lg:col-span-7 p-7 sm:p-10 lg:p-12 flex flex-col justify-center">
          {/* Login / Register Toggle Tabs */}
          <div className="flex items-center gap-2 p-1 rounded-full bg-[#FAF6F0] border border-[#E8D5B5] w-full max-w-xs mb-6">
            <button
              type="button"
              onClick={() => handleModeSwitch("login")}
              className={`flex-1 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                mode === "login"
                  ? "bg-[#C84B11] text-white shadow-sm"
                  : "text-[#4A1212] hover:text-[#C84B11]"
              }`}
            >
              Devotee Login
            </button>
            <button
              type="button"
              onClick={() => handleModeSwitch("register")}
              className={`flex-1 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                mode === "register"
                  ? "bg-[#C84B11] text-white shadow-sm"
                  : "text-[#4A1212] hover:text-[#C84B11]"
              }`}
            >
              New Devotee
            </button>
          </div>

          {/* Heading */}
          <div>
            <h1 className="font-royal text-2xl sm:text-3xl font-bold text-[#4A1212]">
              {mode === "login" ? "Welcome Back, Devotee" : "Create Account"}
            </h1>
            <p className="text-sm text-[#6B5B53] mt-1">
              {mode === "login"
                ? "Enter your details below to continue to your account."
                : "Register once to track all your E-Hundi offerings & receipts."}
            </p>
          </div>

          {/* Login Required Alert Banner (when redirected from Donate / Profile) */}
          {redirectMessage && (
            <div className="mt-5 flex items-start gap-2.5 p-3.5 rounded-xl bg-[#FFF6EB] border border-[#C84B11]/40 text-[#7A1C0A] text-xs sm:text-sm">
              <AlertCircle className="w-4 h-4 text-[#C84B11] mt-0.5 shrink-0" />
              <p className="font-medium leading-snug">{redirectMessage}</p>
            </div>
          )}

          {/* Validation Error Banner */}
          {error && (
            <div className="mt-4 flex items-start gap-2.5 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs sm:text-sm">
              <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
              <p>{error}</p>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            {mode === "register" && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A1212] mb-1.5">
                    Full Name
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-[#C84B11] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        setError("");
                      }}
                      placeholder="e.g. Ramesh Sharma"
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#FAF6F0] border border-[#E8D5B5] focus:border-[#C84B11] focus:bg-white focus:outline-none text-sm text-[#24140E]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A1212] mb-1.5">
                    Mobile Number
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-[#C84B11] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        setError("");
                      }}
                      placeholder="+91 98765 43210"
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#FAF6F0] border border-[#E8D5B5] focus:border-[#C84B11] focus:bg-white focus:outline-none text-sm text-[#24140E]"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Email / Mobile Input */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A1212] mb-1.5">
                {mode === "login" ? "Email or Mobile Number" : "Email Address"}
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-[#C84B11] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type={mode === "register" ? "email" : "text"}
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setError("");
                  }}
                  placeholder="ramesh.devotee@gmail.com"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#FAF6F0] border border-[#E8D5B5] focus:border-[#C84B11] focus:bg-white focus:outline-none text-sm text-[#24140E]"
                />
              </div>
            </div>

            {/* Password Input with Eye Toggle */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A1212] mb-1.5">
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-[#C84B11] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setError("");
                  }}
                  placeholder="Enter your password"
                  className="w-full pl-10 pr-11 py-2.5 rounded-xl bg-[#FAF6F0] border border-[#E8D5B5] focus:border-[#C84B11] focus:bg-white focus:outline-none text-sm text-[#24140E]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6B5B53] hover:text-[#4A1212] cursor-pointer"
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-full bg-[#C84B11] hover:bg-[#A83B0A] text-white text-sm sm:text-base font-semibold border border-[#D4AF37]/70 shadow-lg shadow-[#C84B11]/20 transition-all hover:-translate-y-0.5 cursor-pointer"
            >
              {mode === "login" ? "Login & Continue" : "Register & Continue"}
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-3 my-5">
            <div className="flex-1 h-px bg-[#E8D5B5]" />
            <span className="text-[11px] uppercase tracking-wider text-[#6B5B53]">
              Demo Access
            </span>
            <div className="flex-1 h-px bg-[#E8D5B5]" />
          </div>

          {/* 1-Click Quick Demo Login */}
          <button
            type="button"
            onClick={handleQuickDemoLogin}
            className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-full bg-[#FAF6F0] hover:bg-[#F1E6D6] text-[#4A1212] text-sm font-semibold border border-[#D4AF37] transition-colors cursor-pointer"
          >
            <UserCheck className="w-4 h-4 text-[#C84B11]" />
            Quick Demo Login (Ramesh Sharma)
          </button>

          <p className="text-center text-xs text-[#6B5B53] mt-5">
            Want to browse first?{" "}
            <Link
              to="/"
              className="text-[#C84B11] font-semibold hover:underline"
            >
              Back to Home
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}