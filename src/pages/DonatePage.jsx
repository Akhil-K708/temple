import { useState } from "react";
import { Link } from "react-router-dom";
import {
  HeartHandshake,
  Sparkles,
  CheckCircle2,
  ShieldCheck,
  ReceiptText,
  Smartphone,
  CreditCard,
  Building2,
  ArrowRight,
  User,
  Phone,
  BookOpen,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

const CATEGORIES = [
  {
    id: "nitya-annadanam",
    title: "Nitya Annadanam",
    subtitle: "Daily sacred food offering for visiting devotees",
    badge: "Most Auspicious",
  },
  {
    id: "temple-maintenance",
    title: "Temple & Gopuram Seva",
    subtitle: "Sanctum lighting, flower alankaram & kshetram upkeep",
    badge: "Daily Seva",
  },
  {
    id: "go-shala",
    title: "Go-Shala & Gau Seva",
    subtitle: "Fodder, shelter & care for sacred temple cows",
    badge: "Dharma Seva",
  },
];

const QUICK_AMOUNTS = [116, 251, 501, 1116, 2116, 5116];

const PAYMENT_MODES = [
  { id: "UPI", label: "UPI / QR", icon: Smartphone },
  { id: "Card", label: "Debit / Credit Card", icon: CreditCard },
  { id: "Net Banking", label: "Net Banking", icon: Building2 },
];

export const DONATION_STORAGE_KEY = "svsd_donation_history_v1";

export function loadDonationHistory() {
  try {
    const raw = localStorage.getItem(DONATION_STORAGE_KEY);
    if (!raw) {
      return [
        {
          id: "HND-849201",
          date: "12 Dec 2026",
          category: "Nitya Annadanam",
          amount: 1116,
          mode: "UPI",
          devoteeName: "Ramesh Sharma",
          gotram: "Bharadwaja",
          status: "Completed",
        },
        {
          id: "HND-793418",
          date: "05 Dec 2026",
          category: "Temple & Gopuram Seva",
          amount: 501,
          mode: "Card",
          devoteeName: "Ramesh Sharma",
          gotram: "Bharadwaja",
          status: "Completed",
        },
      ];
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveDonationRecord(record) {
  try {
    const existing = loadDonationHistory();
    const updated = [record, ...existing];
    localStorage.setItem(DONATION_STORAGE_KEY, JSON.stringify(updated));
    return updated;
  } catch {
    return [record];
  }
}

export default function DonatePage() {
  const { user } = useAuth();

  const [selectedCategory, setSelectedCategory] = useState(
    CATEGORIES[0].title
  );
  const [amount, setAmount] = useState(501);
  const [customAmount, setCustomAmount] = useState("");
  const [paymentMode, setPaymentMode] = useState("UPI");
  const [devoteeName, setDevoteeName] = useState(user?.name || "");
  const [phone, setPhone] = useState(user?.phone || "");
  const [gotram, setGotram] = useState("");
  const [nakshatram, setNakshatram] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [receipt, setReceipt] = useState(null);

  const finalAmount = customAmount
    ? Math.max(0, Number(customAmount) || 0)
    : Number(amount) || 0;

  const handleSelectQuickAmount = (val) => {
    setAmount(val);
    setCustomAmount("");
    setErrorMsg("");
  };

  const handleCustomAmountChange = (e) => {
    const digitsOnly = e.target.value.replace(/[^\d]/g, "");
    setCustomAmount(digitsOnly);
    setErrorMsg("");
  };

  const handleDonateSubmit = (e) => {
    e.preventDefault();

    if (!devoteeName.trim() || !phone.trim()) {
      setErrorMsg("Please enter Devotee Full Name and Mobile Number.");
      return;
    }

    if (finalAmount < 1) {
      setErrorMsg("Please select or enter a valid donation amount (minimum ₹1).");
      return;
    }

    const txnId = `HND-${Math.floor(100000 + Math.random() * 900000)}`;
    const todayFormatted = new Date().toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

    const newRecord = {
      id: txnId,
      date: todayFormatted,
      category: selectedCategory,
      amount: finalAmount,
      mode: paymentMode,
      devoteeName: devoteeName.trim(),
      phone: phone.trim(),
      gotram: gotram.trim() || "—",
      nakshatram: nakshatram.trim() || "—",
      status: "Completed",
    };

    saveDonationRecord(newRecord);
    setReceipt(newRecord);
    setErrorMsg("");
  };

  const handleResetDonation = () => {
    setReceipt(null);
    setCustomAmount("");
    setAmount(501);
    setGotram("");
    setNakshatram("");
  };

  return (
    <main className="bg-[#FAF6F0] min-h-screen">
      {/* 1. Hero Banner */}
      <section className="relative pt-32 pb-16 bg-gradient-to-br from-[#240707] via-[#3B0D0D] to-[#1A0606] text-[#FFFBF5] border-b border-[#D4AF37]/40 overflow-hidden">
        <div className="absolute -top-24 right-1/4 w-96 h-96 bg-[#C84B11]/20 rounded-full blur-[120px] pointer-events-none" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-[#E5B84B]">
            <Sparkles className="w-4 h-4 text-[#D4AF37]" />
            <span>Sacred Kanuka Offering</span>
          </div>
          <h1 className="font-royal text-3xl sm:text-5xl font-bold mt-2">
            Sri Veeranjaneya E-Hundi
          </h1>
          <div className="gold-divider max-w-[200px] mx-auto my-4" />
          <p className="text-sm sm:text-base text-[#E8D5B5] max-w-2xl mx-auto leading-relaxed">
            Offer your sacred E-Hundi contribution towards Nitya Annadanam,
            temple maintenance, and Go-Shala seva with an instant receipt.
          </p>
        </div>
      </section>

      {/* 2. Donation Form or Receipt View */}
      <section className="py-16 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {receipt ? (
          <div className="max-w-2xl mx-auto bg-white rounded-3xl border-2 border-[#D4AF37] p-7 sm:p-10 shadow-2xl space-y-6">
            <div className="text-center space-y-3">
              <div className="w-16 h-16 mx-auto rounded-full bg-green-100 text-green-700 flex items-center justify-center">
                <CheckCircle2 className="w-9 h-9" />
              </div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#C84B11]">
                Jai Bajrangbali • Offering Recorded
              </p>
              <h2 className="font-royal text-2xl sm:text-3xl font-bold text-[#4A1212]">
                E-Hundi Donation Receipt
              </h2>
              <p className="text-xs sm:text-sm text-[#6B5B53]">
                Your offering has been saved to your Devotee Profile history.
              </p>
            </div>

            <div className="bg-[#FAF6F0] rounded-2xl p-6 border border-[#E8D5B5] space-y-3 text-sm">
              <div className="flex items-center justify-between border-b border-[#E8D5B5] pb-2.5">
                <span className="text-[#6B5B53]">Receipt ID</span>
                <span className="font-bold text-[#4A1212]">{receipt.id}</span>
              </div>
              <div className="flex items-center justify-between border-b border-[#E8D5B5] pb-2.5">
                <span className="text-[#6B5B53]">Date</span>
                <span className="font-semibold text-[#24140E]">
                  {receipt.date}
                </span>
              </div>
              <div className="flex items-center justify-between border-b border-[#E8D5B5] pb-2.5">
                <span className="text-[#6B5B53]">Devotee Name</span>
                <span className="font-semibold text-[#24140E]">
                  {receipt.devoteeName}
                </span>
              </div>
              <div className="flex items-center justify-between border-b border-[#E8D5B5] pb-2.5">
                <span className="text-[#6B5B53]">Seva Fund</span>
                <span className="font-semibold text-[#4A1212]">
                  {receipt.category}
                </span>
              </div>
              <div className="flex items-center justify-between border-b border-[#E8D5B5] pb-2.5">
                <span className="text-[#6B5B53]">Gotram / Nakshatram</span>
                <span className="font-medium text-[#24140E]">
                  {receipt.gotram} • {receipt.nakshatram}
                </span>
              </div>
              <div className="flex items-center justify-between border-b border-[#E8D5B5] pb-2.5">
                <span className="text-[#6B5B53]">Payment Mode</span>
                <span className="font-semibold text-[#24140E]">
                  {receipt.mode}
                </span>
              </div>
              <div className="flex items-center justify-between pt-1">
                <span className="font-royal font-bold text-base text-[#4A1212]">
                  Total Amount Offered
                </span>
                <span className="font-royal text-2xl font-bold text-[#C84B11]">
                  ₹{receipt.amount.toLocaleString("en-IN")}
                </span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <Link
                to="/profile"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#4A1212] hover:bg-[#2E0A0A] text-white text-sm font-semibold border border-[#D4AF37]/60 transition-colors"
              >
                <ReceiptText className="w-4 h-4 text-[#E5B84B]" />
                View in Profile History
              </Link>
              <button
                type="button"
                onClick={handleResetDonation}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#C84B11] hover:bg-[#A83B0A] text-white text-sm font-semibold border border-[#D4AF37]/60 transition-colors cursor-pointer"
              >
                Make Another Offering
              </button>
            </div>
          </div>
        ) : (
          <form
            onSubmit={handleDonateSubmit}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
          >
            {/* Left 7 Cols: Seva Fund, Amount & Payment Mode */}
            <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-9 border border-[#E8D5B5] shadow-md space-y-7">
              {/* Step 1: Seva Category */}
              <div>
                <h2 className="font-royal text-lg sm:text-xl font-bold text-[#4A1212] mb-3.5">
                  1. Select Offering Purpose
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                  {CATEGORIES.map((cat) => {
                    const active = selectedCategory === cat.title;
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => setSelectedCategory(cat.title)}
                        className={`text-left p-4 rounded-2xl border transition-all cursor-pointer ${
                          active
                            ? "bg-[#FFF8EE] border-[#C84B11] ring-2 ring-[#C84B11]/20 shadow-sm"
                            : "bg-[#FAF6F0] border-[#E8D5B5] hover:border-[#D4AF37]"
                        }`}
                      >
                        <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-[#C84B11]">
                          {cat.badge}
                        </span>
                        <p className="font-royal text-sm font-bold text-[#4A1212] mt-1">
                          {cat.title}
                        </p>
                        <p className="text-[11px] text-[#6B5B53] mt-1 leading-snug">
                          {cat.subtitle}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 2: Amount */}
              <div>
                <h2 className="font-royal text-lg sm:text-xl font-bold text-[#4A1212] mb-3.5">
                  2. Choose or Enter Amount (₹)
                </h2>
                <div className="grid grid-cols-3 gap-3">
                  {QUICK_AMOUNTS.map((val) => {
                    const isSelected = !customAmount && amount === val;
                    return (
                      <button
                        key={val}
                        type="button"
                        onClick={() => handleSelectQuickAmount(val)}
                        className={`py-3 rounded-xl font-royal text-base font-bold border transition-all cursor-pointer ${
                          isSelected
                            ? "bg-[#C84B11] text-white border-[#D4AF37] shadow-sm"
                            : "bg-[#FAF6F0] text-[#4A1212] border-[#E8D5B5] hover:border-[#D4AF37]"
                        }`}
                      >
                        ₹{val.toLocaleString("en-IN")}
                      </button>
                    );
                  })}
                </div>

                <div className="mt-3.5">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A1212] mb-1.5">
                    Custom Amount (Optional)
                  </label>
                  <div className="relative">
                    <span className="font-royal font-bold text-base text-[#C84B11] absolute left-4 top-1/2 -translate-y-1/2">
                      ₹
                    </span>
                    <input
                      type="text"
                      inputMode="numeric"
                      value={customAmount}
                      onChange={handleCustomAmountChange}
                      placeholder="Enter custom amount in INR"
                      className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-[#FAF6F0] border border-[#E8D5B5] focus:border-[#C84B11] focus:bg-white focus:outline-none text-sm font-semibold text-[#24140E]"
                    />
                  </div>
                </div>
              </div>

              {/* Step 3: Payment Mode */}
              <div>
                <h2 className="font-royal text-lg sm:text-xl font-bold text-[#4A1212] mb-3.5">
                  3. Select Payment Method
                </h2>
                <div className="grid grid-cols-3 gap-3">
                  {PAYMENT_MODES.map((mode) => {
                    const Icon = mode.icon;
                    const active = paymentMode === mode.id;
                    return (
                      <button
                        key={mode.id}
                        type="button"
                        onClick={() => setPaymentMode(mode.id)}
                        className={`p-3 rounded-xl border flex flex-col items-center justify-center gap-1.5 text-center transition-all cursor-pointer ${
                          active
                            ? "bg-[#4A1212] text-[#FFFBF5] border-[#D4AF37] shadow-sm"
                            : "bg-[#FAF6F0] text-[#4A1212] border-[#E8D5B5] hover:border-[#D4AF37]"
                        }`}
                      >
                        <Icon
                          className={`w-4 h-4 ${
                            active ? "text-[#E5B84B]" : "text-[#C84B11]"
                          }`}
                        />
                        <span className="text-xs font-semibold">
                          {mode.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right 5 Cols: Devotee Sankalpam Details & Summary */}
            <div className="lg:col-span-5 bg-white rounded-3xl p-6 sm:p-8 border border-[#D4AF37]/70 shadow-xl space-y-5">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#C84B11]">
                  Devotee Details
                </p>
                <h2 className="font-royal text-2xl font-bold text-[#4A1212] mt-1">
                  Sankalpam &amp; Summary
                </h2>
              </div>

              {errorMsg && (
                <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 font-medium">
                  {errorMsg}
                </div>
              )}

              <div className="space-y-3.5">
                <div>
                  <label className="block text-xs font-semibold text-[#4A1212] mb-1">
                    Devotee Full Name *
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-[#C84B11] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={devoteeName}
                      onChange={(e) => {
                        setDevoteeName(e.target.value);
                        setErrorMsg("");
                      }}
                      placeholder="Full name"
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#FAF6F0] border border-[#E8D5B5] focus:border-[#C84B11] focus:bg-white focus:outline-none text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#4A1212] mb-1">
                    Mobile Number *
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-[#C84B11] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        setErrorMsg("");
                      }}
                      placeholder="+91 98765 43210"
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#FAF6F0] border border-[#E8D5B5] focus:border-[#C84B11] focus:bg-white focus:outline-none text-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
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
                      placeholder="e.g. Swathi"
                      className="w-full px-3 py-2 rounded-xl bg-[#FAF6F0] border border-[#E8D5B5] focus:border-[#C84B11] focus:bg-white focus:outline-none text-sm"
                    />
                  </div>
                </div>
              </div>

              {/* Summary Box */}
              <div className="bg-[#FAF6F0] rounded-2xl p-4 border border-[#E8D5B5] space-y-2 text-xs sm:text-sm">
                <div className="flex justify-between text-[#5C4B43]">
                  <span>Purpose</span>
                  <span className="font-semibold text-[#4A1212]">
                    {selectedCategory}
                  </span>
                </div>
                <div className="flex justify-between text-[#5C4B43]">
                  <span>Payment Mode</span>
                  <span className="font-semibold text-[#4A1212]">
                    {paymentMode}
                  </span>
                </div>
                <div className="gold-divider my-2" />
                <div className="flex justify-between items-center pt-1">
                  <span className="font-royal font-bold text-base text-[#4A1212]">
                    Offering Amount
                  </span>
                  <span className="font-royal text-2xl font-bold text-[#C84B11]">
                    ₹{finalAmount.toLocaleString("en-IN")}
                  </span>
                </div>
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-full bg-[#C84B11] hover:bg-[#A83B0A] text-white text-sm sm:text-base font-semibold border border-[#D4AF37]/70 shadow-lg shadow-[#C84B11]/25 transition-all hover:-translate-y-0.5 cursor-pointer"
              >
                <HeartHandshake className="w-4 h-4" />
                Proceed to Donate • ₹{finalAmount.toLocaleString("en-IN")}
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="flex items-center justify-center gap-2 text-[11px] text-[#6B5B53]">
                <ShieldCheck className="w-4 h-4 text-[#C84B11] shrink-0" />
                <span>
                  Instant receipt saved automatically to your Devotee Profile
                </span>
              </div>
            </div>
          </form>
        )}
      </section>
    </main>
  );
}