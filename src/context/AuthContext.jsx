import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext(null);

const INITIAL_DONATIONS = [
  {
    id: "REC-2026-1042",
    date: "12 Dec 2026",
    cause: "Nitya Annadanam",
    amount: 1116,
    paymentMode: "UPI",
    status: "Success",
  },
  {
    id: "REC-2026-0985",
    date: "24 Nov 2026",
    cause: "Tuesday Sindoor Archana & E-Hundi",
    amount: 501,
    paymentMode: "UPI",
    status: "Success",
  },
];

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("temple_user");
    return saved ? JSON.parse(saved) : null;
  });

  const [donations, setDonations] = useState(() => {
    const saved = localStorage.getItem("temple_donations");
    return saved ? JSON.parse(saved) : INITIAL_DONATIONS;
  });

  useEffect(() => {
    if (user) {
      localStorage.setItem("temple_user", JSON.stringify(user));
    } else {
      localStorage.removeItem("temple_user");
    }
  }, [user]);

  useEffect(() => {
    localStorage.setItem("temple_donations", JSON.stringify(donations));
  }, [donations]);

  const login = (userData) => setUser(userData);
  const logout = () => setUser(null);

  const addDonation = (newDonation) => {
    setDonations((prev) => [newDonation, ...prev]);
  };

  return (
    <AuthContext.Provider
      value={{ user, donations, login, logout, addDonation }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);