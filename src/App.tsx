import React, { useState } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import RoomsTabView from "./components/RoomsTabView";
import AboutTabView from "./components/AboutTabView";
import BlogTabView from "./components/BlogTabView";
import ContactTabView from "./components/ContactTabView";
import { Booking } from "./types";
import { CalendarDays, Trash2, X, ClipboardCheck, Sparkles } from "lucide-react";

export default function App() {
  const [activeTab, setActiveTab] = useState<string>("rooms");
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [showBookingsModal, setShowBookingsModal] = useState<boolean>(false);

  const handleAddBooking = (newBooking: Booking) => {
    setBookings((prev) => [newBooking, ...prev]);
  };

  const handleCancelBooking = (bookingId: string) => {
    setBookings((prev) => prev.filter((b) => b.id !== bookingId));
  };

  return (
    <div className="min-h-screen bg-background text-neutral-dark flex flex-col pt-20">
      
      {/* Sticky Premium Header */}
      <Header 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        onOpenBookingModal={() => setShowBookingsModal(true)}
        bookingCount={bookings.length}
      />

      {/* Dynamic Animated Tab Router */}
      <main className="flex-1">
        {activeTab === "rooms" && (
          <RoomsTabView 
            onAddBooking={handleAddBooking} 
            onNavigateToAbout={() => setActiveTab("about")}
          />
        )}
        
        {activeTab === "about" && (
          <AboutTabView />
        )}
        
        {activeTab === "blog" && (
          <BlogTabView />
        )}
        
        {activeTab === "contact" && (
          <ContactTabView />
        )}
      </main>

      {/* Styled Footer */}
      <Footer setActiveTab={setActiveTab} />

      {/* Active Bookings Drawer Modal */}
      {showBookingsModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-2xl max-w-2xl w-full overflow-hidden animate-fade-in-up border border-surface-taupe">
            
            <div className="sticky top-0 bg-white border-b border-surface-taupe px-6 py-4 flex justify-between items-center z-10">
              <div className="text-left">
                <span className="text-[10px] uppercase tracking-widest text-accent-gold font-bold">Your Sanctuary Pass</span>
                <h3 className="font-serif text-xl md:text-2xl text-neutral-dark font-medium mt-0.5">Active Reservations</h3>
              </div>
              <button 
                onClick={() => setShowBookingsModal(false)}
                className="p-1.5 hover:bg-background rounded-full transition-colors text-neutral-muted hover:text-neutral-dark focus:outline-none"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 max-h-[70vh] overflow-y-auto space-y-6">
              {bookings.length === 0 ? (
                <div className="text-center py-12 space-y-4">
                  <CalendarDays className="w-12 h-12 text-accent-gold/40 mx-auto" />
                  <h4 className="font-serif text-lg font-bold text-neutral-dark">No Active Passes</h4>
                  <p className="text-xs md:text-sm text-neutral-muted max-w-sm mx-auto font-light leading-relaxed">
                    You currently have no suites scheduled to be reserved under this browser session. Head back to our Rooms tab to plan your next retreat getaway!
                  </p>
                  <button 
                    onClick={() => {
                      setShowBookingsModal(false);
                      setActiveTab("rooms");
                    }}
                    className="bg-accent-gold text-white px-5 py-2.5 text-xs font-semibold tracking-wider uppercase rounded hover:bg-primary-brown transition-colors focus:outline-none"
                  >
                    Browse Sanctuaries
                  </button>
                </div>
              ) : (
                <div className="space-y-6">
                  <div className="bg-emerald-50 border border-emerald-300 text-emerald-800 p-4 rounded text-xs md:text-sm font-sans flex items-start gap-2.5">
                    <ClipboardCheck className="w-5 h-5 shrink-0 text-emerald-600 mt-0.5" />
                    <span>Greetings! You currently hold {bookings.length} active reservation passes. Simply present these codes upon physical check-in at the retreat desk.</span>
                  </div>

                  <div className="space-y-4">
                    {bookings.map((booking) => (
                      <div 
                        key={booking.id} 
                        className="border border-surface-taupe rounded bg-background p-5 text-left space-y-3.5 relative"
                      >
                        {/* Cancel/Trash button */}
                        <button
                          onClick={() => handleCancelBooking(booking.id)}
                          className="absolute top-4 right-4 text-neutral-muted hover:text-red-500 p-1.5 rounded transition-colors"
                          title="Cancel Reservation"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>

                        <div className="space-y-1">
                          <span className="text-[10px] uppercase font-bold text-accent-gold tracking-widest">{booking.guestsCount}</span>
                          <h4 className="font-serif text-lg font-bold text-neutral-dark pr-8">{booking.roomName}</h4>
                        </div>

                        {/* Specs grid */}
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-2.5 text-xs text-neutral-muted font-sans font-light">
                          <div>
                            <span className="block text-[9px] uppercase font-bold text-neutral-muted">Pass Code:</span>
                            <span className="font-bold text-neutral-dark font-mono bg-white px-2 py-0.5 rounded border border-surface-taupe">{booking.bookingCode}</span>
                          </div>
                          <div>
                            <span className="block text-[9px] uppercase font-bold text-neutral-muted">Stay Dates:</span>
                            <span className="font-semibold text-neutral-dark">{booking.checkIn} to {booking.checkOut}</span>
                          </div>
                          <div>
                            <span className="block text-[9px] uppercase font-bold text-neutral-muted">Guest:</span>
                            <span className="font-semibold text-neutral-dark truncate block max-w-[150px]">{booking.guestName}</span>
                          </div>
                        </div>

                        {/* Inclusions */}
                        <div className="text-[11px] text-neutral-muted font-sans border-t border-surface-taupe pt-2.5 flex justify-between items-center bg-white/40 px-2.5 py-1.5 rounded">
                          <span>
                            Selected Inclusions:{" "}
                            <span className="font-semibold text-neutral-dark">
                              {[
                                booking.addBreakfast && "Gourmet Breakfast",
                                booking.addSpa && "Spa Day",
                                booking.addAirportTransfer && "Airport Limo"
                              ].filter(Boolean).join(", ") || "Suites Only"}
                            </span>
                          </span>
                          <span className="font-bold text-neutral-dark text-xs">${booking.totalCost}.00</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Modal Bottom buttons */}
            <div className="border-t border-surface-taupe px-6 py-4 flex gap-3 text-sm">
              <button 
                onClick={() => setShowBookingsModal(false)}
                className="w-full bg-accent-gold text-white font-sans text-xs uppercase tracking-widest font-bold py-3.5 rounded hover:bg-primary-brown transition-colors focus:outline-none text-center"
              >
                Close Pass Drawer
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
