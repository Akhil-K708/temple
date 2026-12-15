import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  User,
  Mail,
  Phone,
  HeartHandshake,
  ReceiptText,
  Sparkles,
  CheckCircle2,
  LogOut,
  X,
  IndianRupee,
  Calendar,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { loadDonationHistory } from "./DonatePage";

export default function ProfilePage() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [donations, setDonations] = useState([]);
  const [selectedReceipt, setSelectedReceipt] = useState(null);
  const [confirmLogout, setConfirmLogout] = useState(false);

  useEffect(() => {
    setDonations(loadDonationHistory());
  }, []);

  if (!user) return null;

  const totalContributed = donations.reduce(
    (sum, item) => sum + (Number(item.amount) || 0),
    0
  );

  const handleLogout = () => {
    logout();
    setConfirmLogout(false);
    navigate("/");
  };

  return (
    <main className="bg-[#FAF6F0] min-h-screen">
      {/* Hero Header */}
      <section className="relative pt-32 pb-16 bg-gradient-to-br from-[#240707] via-[#3B0D0D] to-[#1A0606] text-[#FFFBF5] border-b border-[#D4AF37]/40 overflow-hidden">
        <div className="absolute -top-24 right-1/4 w-96 h-96 bg-[#C84B11]/20 rounded-full blur-[120px] pointer-events-none" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4 text-center md:text-left flex-col md:flex-row">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#C84B11] to-[#7A1C0A] border-2 border-[#D4AF37] flex items-center justify-center shadow-lg shrink-0">
              <User className="w-8 h-8 text-[#F7E7C6]" />
            </div>
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#E5B84B]">
                <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>Verified Devotee Account</span>
              </div>
              <h1 className="font-royal text-2xl sm:text-4xl font-bold mt-1">
                {user.name}
              </h1>
              <div className="mt-1.5 flex flex-wrap items-center justify-center md:justify-start gap-4 text-xs sm:text-sm text-[#E8D5B5]">
                <span className="inline-flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-[#E5B84B]" />
                  {user.email}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-[#E5B84B]" />
                  {user.phone}
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/donate"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#C84B11] hover:bg-[#E05A1E] text-white text-sm font-semibold border border-[#D4AF37]/70 shadow-md transition-all"
            >
              <HeartHandshake className="w-4 h-4" />
              Donate E-Hundi
            </Link>
            <button
              type="button"
              onClick={() => setConfirmLogout(true)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-[#FFFBF5] text-sm font-semibold border border-[#D4AF37]/50 transition-colors cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          </div>
        </div>
      </section>

      {/* Stats + Donation History */}
      <section className="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          <div className="bg-white rounded-2xl p-6 border border-[#E8D5B5] shadow-sm">
            <p className="text-xs font-bold uppercase tracking-wider text-[#6B5B53]">
              Total Offerings Made
            </p>
            <p className="font-royal text-3xl font-bold text-[#C84B11] mt-1.5 inline-flex items-center">
              <IndianRupee className="w-6 h-6" />
              {totalContributed.toLocaleString("en-IN")}
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-[#E8D5B5] shadow-sm">
            <p className="text-xs font-bold uppercase tracking-wider text-[#6B5B53]">
              Total Receipts
            </p>
            <p className="font-royal text-3xl font-bold text-[#4A1212] mt-1.5">
              {donations.length}
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-[#E8D5B5] shadow-sm">
            <p className="text-xs font-bold uppercase tracking-wider text-[#6B5B53]">
              Devotee Status
            </p>
            <p className="font-royal text-xl font-bold text-green-700 mt-2 inline-flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5" />
              Active &amp; Verified
            </p>
          </div>
        </div>

        {/* Donation History Table / Cards */}
        <div className="bg-white rounded-3xl border border-[#E8D5B5] shadow-md overflow-hidden">
          <div className="p-6 sm:p-8 border-b border-[#F1E6D6] flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#C84B11]">
                <ReceiptText className="w-4 h-4 text-[#D4AF37]" />
                <span>E-Hundi Records</span>
              </div>
              <h2 className="font-royal text-2xl font-bold text-[#4A1212] mt-1">
                Donation History &amp; Receipts
              </h2>
            </div>

            <Link
              to="/donate"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#FAF6F0] hover:bg-[#C84B11] text-[#4A1212] hover:text-white text-xs sm:text-sm font-semibold border border-[#D4AF37]/70 transition-colors"
            >
              + New Donation
            </Link>
          </div>

          {donations.length === 0 ? (
            <div className="p-12 text-center space-y-3">
              <p className="font-royal text-lg font-bold text-[#4A1212]">
                No Donations Yet
              </p>
              <p className="text-sm text-[#6B5B53]">
                Offer your first E-Hundi contribution towards Nitya Annadanam.
              </p>
              <Link
                to="/donate"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#C84B11] text-white text-sm font-semibold mt-2"
              >
                Donate Now
              </Link>
            </div>
          ) : (
            <div className="divide-y divide-[#F1E6D6]">
              {donations.map((item) => (
                <div
                  key={item.id}
                  className="p-5 sm:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-[#FAF6F0]/60 transition-colors"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="font-royal text-base sm:text-lg font-bold text-[#4A1212]">
                        {item.category}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-green-100 text-green-800 text-[11px] font-semibold">
                        {item.status}
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-4 text-xs text-[#6B5B53]">
                      <span>Receipt: #{item.id}</span>
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-[#C84B11]" />
                        {item.date}
                      </span>
                      <span>Mode: {item.mode}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-5">
                    <span className="font-royal text-xl font-bold text-[#C84B11]">
                      ₹{Number(item.amount).toLocaleString("en-IN")}
                    </span>

                    <button
                      type="button"
                      onClick={() => setSelectedReceipt(item)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#FAF6F0] hover:bg-[#4A1212] text-[#4A1212] hover:text-white text-xs font-semibold border border-[#D4AF37]/70 transition-colors cursor-pointer"
                    >
                      <ReceiptText className="w-3.5 h-3.5" />
                      Receipt
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Receipt Preview Modal */}
      {selectedReceipt && (
        <div
          onClick={() => setSelectedReceipt(null)}
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl border-2 border-[#D4AF37] max-w-md w-full p-6 sm:p-7 shadow-2xl relative space-y-4"
          >
            <button
              type="button"
              onClick={() => setSelectedReceipt(null)}
              aria-label="Close receipt"
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#FAF6F0] hover:bg-[#F1E6D6] text-[#4A1212] flex items-center justify-center cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="text-center border-b border-[#E8D5B5] pb-4">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#C84B11]">
                Sri Veeranjaneya Swamy Devasthanam
              </p>
              <h3 className="font-royal text-xl font-bold text-[#4A1212] mt-1">
                Official E-Hundi Receipt
              </h3>
            </div>

            <div className="space-y-2.5 text-xs sm:text-sm">
              <div className="flex justify-between">
                <span className="text-[#6B5B53]">Receipt No.</span>
                <span className="font-bold text-[#4A1212]">
                  {selectedReceipt.id}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#6B5B53]">Date</span>
                <span className="font-medium">{selectedReceipt.date}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#6B5B53]">Devotee</span>
                <span className="font-medium">
                  {selectedReceipt.devoteeName}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#6B5B53]">Purpose</span>
                <span className="font-semibold text-[#4A1212]">
                  {selectedReceipt.category}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#6B5B53]">Gotram</span>
                <span className="font-medium">
                  {selectedReceipt.gotram || "—"}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#6B5B53]">Payment Mode</span>
                <span className="font-medium">{selectedReceipt.mode}</span>
              </div>
              <div className="gold-divider my-2" />
              <div className="flex justify-between items-center pt-1">
                <span className="font-royal font-bold text-base text-[#4A1212]">
                  Amount Offered
                </span>
                <span className="font-royal text-xl font-bold text-[#C84B11]">
                  ₹{Number(selectedReceipt.amount).toLocaleString("en-IN")}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setSelectedReceipt(null)}
              className="w-full py-2.5 rounded-full bg-[#C84B11] hover:bg-[#A83B0A] text-white text-sm font-semibold cursor-pointer"
            >
              Close Receipt
            </button>
          </div>
        </div>
      )}

      {/* Logout Confirmation Modal */}
      {confirmLogout && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#FAF6F0] border border-[#D4AF37] rounded-2xl max-w-sm w-full p-6 shadow-2xl">
            <h3 className="font-royal text-xl font-bold text-[#4A1212]">
              Confirm Logout
            </h3>
            <p className="text-sm text-[#6B5B53] mt-2">
              Are you sure you want to log out of your devotee account?
            </p>
            <div className="mt-6 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setConfirmLogout(false)}
                className="px-4 py-2 rounded-lg border border-[#E8D5B5] text-sm font-medium text-[#24140E] hover:bg-white transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleLogout}
                className="px-4 py-2 rounded-lg bg-[#C84B11] hover:bg-[#A83B0A] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                Yes, Logout
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}