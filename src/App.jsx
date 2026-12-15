import { useEffect } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useLocation,
  useNavigate,
} from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import AboutPage from "./pages/AboutPage";
import DarshanPage from "./pages/DarshanPage";
import SevasPage from "./pages/SevasPage";
import EventsPage from "./pages/EventsPage";
import GalleryPage from "./pages/GalleryPage";
import ContactPage from "./pages/ContactPage";
import LoginPage from "./pages/LoginPage";
import DonatePage from "./pages/DonatePage";
import ProfilePage from "./pages/ProfilePage";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);
  return null;
}

function AppContent() {
  const { user } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="w-full min-h-screen flex flex-col bg-[#FAF6F0] overflow-x-clip">
      <ScrollToTop />
      <Navbar onOpenLogin={() => navigate("/login")} />

      <div className="w-full flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/darshan" element={<DarshanPage />} />
          <Route path="/sevas" element={<SevasPage />} />
          <Route path="/events" element={<EventsPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route
            path="/login"
            element={user ? <Navigate to="/profile" replace /> : <LoginPage />}
          />
          <Route
            path="/donate"
            element={
              user ? (
                <DonatePage />
              ) : (
                <Navigate
                  to="/login"
                  replace
                  state={{
                    from: "/donate",
                    message:
                      "Please login to your devotee account to donate to E-Hundi.",
                  }}
                />
              )
            }
          />
          <Route
            path="/profile"
            element={
              user ? (
                <ProfilePage />
              ) : (
                <Navigate
                  to="/login"
                  replace
                  state={{
                    from: "/profile",
                    message:
                      "Please login to view your profile and donation history.",
                  }}
                />
              )
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>

      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </BrowserRouter>
  );
}