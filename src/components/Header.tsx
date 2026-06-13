import React, { useState } from "react";
import { User, Sparkles, LogIn, CalendarDays, KeyRound } from "lucide-react";

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenBookingModal: () => void;
  bookingCount: number;
}

export default function Header({
  activeTab,
  setActiveTab,
  onOpenBookingModal,
  bookingCount,
}: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [userProfile, setUserProfile] = useState<{ name: string; email: string } | null>(null);
  const [showSignInModal, setShowSignInModal] = useState(false);
  const [emailInput, setEmailInput] = useState("");
  const [nameInput, setNameInput] = useState("");

  const menuItems = [
    { id: "rooms", label: "Rooms" },
    { id: "about", label: "About" },
    { id: "blog", label: "Blog" },
    { id: "contact", label: "Contact" },
  ];

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    if (emailInput && nameInput) {
      setUserProfile({ name: nameInput, email: emailInput });
      setShowSignInModal(false);
    }
  };

  const handleSignOut = () => {
    setUserProfile(null);
    setIsUserMenuOpen(false);
  };

  return (
    <>
      <header id="top-navbar" className="fixed top-0 left-0 w-full z-50 bg-white/90 backdrop-blur-md border-b border-surface-taupe transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex justify-between items-center h-20">
          {/* Logo */}
          <button
            onClick={() => {
              setActiveTab("rooms");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="flex items-center gap-2 group text-left focus:outline-none"
          >
            <span className="font-serif text-2xl md:text-3xl font-bold text-primary-brown tracking-tight group-hover:text-accent-gold transition-colors">
              Rith
            </span>
            <div className="hidden sm:flex flex-col text-[10px] tracking-[0.2em] uppercase font-medium text-neutral-muted">
              <span>Luxury</span>
              <span>Retreats</span>
            </div>
          </button>

          {/* Desktop Links */}
          <nav className="hidden md:flex items-center gap-8">
            {menuItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className={`font-sans text-sm font-semibold tracking-wider uppercase transition-all duration-200 relative pb-1 pt-2 cursor-pointer focus:outline-none ${
                    isActive
                      ? "text-accent-gold"
                      : "text-neutral-muted hover:text-accent-gold"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 w-full h-[2px] bg-accent-gold rounded-full" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-4">
            {/* Active Bookings Quick Check */}
            {bookingCount > 0 && (
              <button
                onClick={onOpenBookingModal}
                className="relative p-2 text-primary-brown hover:text-accent-gold transition-colors flex items-center justify-center cursor-pointer focus:outline-none"
                title="View your bookings"
              >
                <CalendarDays className="w-5 h-5" />
                <span className="absolute -top-1 -right-1 bg-accent-gold text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold font-sans">
                  {bookingCount}
                </span>
              </button>
            )}

            {/* Profile Action */}
            <div className="relative">
              {userProfile ? (
                <button
                  onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-surface-taupe hover:bg-background transition-all text-sm font-medium text-neutral-dark focus:outline-none"
                >
                  <div className="w-6 h-6 rounded-full bg-accent-gold text-white flex items-center justify-center text-xs font-semibold">
                    {userProfile.name.charAt(0).toUpperCase()}
                  </div>
                  <span className="hidden sm:inline max-w-[80px] truncate">{userProfile.name}</span>
                </button>
              ) : (
                <button
                  onClick={() => setShowSignInModal(true)}
                  className="hidden lg:flex items-center gap-1.5 text-sm font-semibold tracking-wider text-neutral-dark hover:text-accent-gold transition-all pb-1 focus:outline-none"
                >
                  <LogIn className="w-4 h-4" />
                  Sign In
                </button>
              )}

              {/* User Dropdown */}
              {isUserMenuOpen && userProfile && (
                <div className="absolute right-0 mt-2 w-56 bg-white border border-surface-taupe shadow-xl rounded-md py-2 text-neutral-dark z-50">
                  <div className="px-4 py-2 border-b border-surface-taupe">
                    <p className="text-xs text-neutral-muted">Logged in as</p>
                    <p className="font-semibold text-sm truncate">{userProfile.name}</p>
                    <p className="text-xs text-neutral-muted truncate">{userProfile.email}</p>
                  </div>
                  <button
                    onClick={() => {
                      setIsUserMenuOpen(false);
                      onOpenBookingModal();
                    }}
                    className="w-full text-left px-4 py-2.5 text-sm hover:bg-background transition-colors flex items-center gap-2 text-neutral-dark"
                  >
                    <CalendarDays className="w-4 h-4 text-accent-gold" />
                    My Reservations
                  </button>
                  <button
                    onClick={handleSignOut}
                    className="w-full text-left px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors border-t border-surface-taupe"
                  >
                    Sign Out
                  </button>
                </div>
              )}
            </div>

            {/* Book Now Button */}
            <button
              onClick={() => {
                setActiveTab("rooms");
                setTimeout(() => {
                  const bookingBar = document.getElementById("booking-bar-anchor");
                  if (bookingBar) {
                    bookingBar.scrollIntoView({ behavior: "smooth", block: "center" });
                  } else {
                    window.scrollTo({ top: 300, behavior: "smooth" });
                  }
                }, 100);
              }}
              className="bg-accent-gold text-white font-sans text-xs md:text-sm font-bold tracking-widest uppercase px-5 md:px-7 py-3 rounded shadow-sm hover:bg-primary-brown transition-all duration-300 active:scale-95 cursor-pointer focus:outline-none"
            >
              Book Now
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden flex flex-col justify-between w-6 h-4 text-neutral-dark hover:text-accent-gold transition-colors focus:outline-none"
            >
              <span className={`h-[2px] bg-current transition-all duration-300 rounded ${isMobileMenuOpen ? "transform rotate-45 translate-y-[7px] w-6" : "w-6"}`} />
              <span className={`h-[2px] bg-current transition-all duration-300 rounded ${isMobileMenuOpen ? "opacity-0" : "w-6"}`} />
              <span className={`h-[2px] bg-current transition-all duration-300 rounded ${isMobileMenuOpen ? "transform -rotate-45 translate-y-[-7px] w-6" : "w-6"}`} />
            </button>
          </div>
        </div>

        {/* Mobile Navigation Panel */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-surface-taupe px-6 py-4 space-y-3 shadow-lg absolute w-full left-0 animate-fade-in-up">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setIsMobileMenuOpen(false);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className={`block w-full text-left font-sans text-sm font-bold uppercase tracking-widest py-2.5 transition-all focus:outline-none ${
                  activeTab === item.id
                    ? "text-accent-gold border-l-2 border-accent-gold pl-3"
                    : "text-neutral-muted hover:text-accent-gold"
                }`}
              >
                {item.label}
              </button>
            ))}
            {!userProfile && (
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  setShowSignInModal(true);
                }}
                className="w-full text-left py-2.5 text-sm font-bold uppercase tracking-widest text-neutral-dark border-t border-surface-taupe flex items-center gap-2 focus:outline-none"
              >
                <LogIn className="w-4 h-4 text-accent-gold" />
                Sign In
              </button>
            )}
          </div>
        )}
      </header>

      {/* Interactive Sign-In Modal */}
      {showSignInModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-2xl max-w-md w-full overflow-hidden animate-fade-in-up border border-surface-taupe">
            <div className="p-6 md:p-8 space-y-6">
              <div className="text-center space-y-2">
                <div className="w-12 h-12 bg-surface-taupe rounded-full flex items-center justify-center mx-auto text-accent-gold mb-1">
                  <KeyRound className="w-5 h-5" />
                </div>
                <h3 className="font-serif text-2xl font-bold text-neutral-dark">Welcome Back</h3>
                <p className="text-sm text-neutral-muted">Sign in to track your premium bookings and view custom dining options.</p>
              </div>

              <form onSubmit={handleSignIn} className="space-y-4">
                <div className="space-y-1">
                  <label className="text-xs uppercase tracking-widest font-semibold text-neutral-muted">Your Name</label>
                  <input
                    type="text"
                    required
                    placeholder="E.g., Charlotte Dupont"
                    value={nameInput}
                    onChange={(e) => setNameInput(e.target.value)}
                    className="w-full border border-surface-taupe rounded px-4 py-3 focus:ring-1 focus:ring-accent-gold focus:border-accent-gold outline-none font-sans text-sm text-neutral-dark"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs uppercase tracking-widest font-semibold text-neutral-muted">Email Address</label>
                  <input
                    type="email"
                    required
                    placeholder="charlotte@example.com"
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    className="w-full border border-surface-taupe rounded px-4 py-3 focus:ring-1 focus:ring-accent-gold focus:border-accent-gold outline-none font-sans text-sm text-neutral-dark"
                  />
                </div>

                <div className="pt-2 flex gap-3">
                  <button
                    type="button"
                    onClick={() => setShowSignInModal(false)}
                    className="flex-1 bg-white border border-surface-taupe text-neutral-muted px-4 py-3 text-xs uppercase tracking-widest font-bold rounded hover:bg-background transition-colors focus:outline-none"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 bg-accent-gold text-white px-4 py-3 text-xs uppercase tracking-widest font-bold rounded hover:bg-primary-brown transition-colors flex items-center justify-center gap-1.5 focus:outline-none"
                  >
                    <Sparkles className="w-4 h-4" />
                    Enter Sanctuary
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
