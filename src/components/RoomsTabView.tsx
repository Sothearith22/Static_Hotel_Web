import React, { useState } from "react";
import { Room, SpecialOffer, Booking } from "../types";
import { ROOMS_DATA, SPECIAL_OFFERS, HERO_BG_IMAGE, LOBBY_WELCOME_IMAGE } from "../data";
import { 
  Square, 
  Users, 
  Sparkles, 
  CalendarDays, 
  Check, 
  ArrowRight, 
  X, 
  FileCheck, 
  Coffee, 
  ShieldCheck, 
  PlaneTakeoff, 
  Dumbbell 
} from "lucide-react";

interface RoomsTabViewProps {
  onAddBooking: (booking: Booking) => void;
  onNavigateToAbout: () => void;
}

export default function RoomsTabView({ onAddBooking, onNavigateToAbout }: RoomsTabViewProps) {
  // Booking Form State
  const [checkIn, setCheckIn] = useState("2026-07-12");
  const [checkOut, setCheckOut] = useState("2026-07-16");
  const [guests, setGuests] = useState("2 Adults");
  
  // Interactive UI State
  const [feedbackMsg, setFeedbackMsg] = useState("");
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);
  const [selectedOffer, setSelectedOffer] = useState<SpecialOffer | null>(null);

  // Reservation details state
  const [guestName, setGuestName] = useState("");
  const [guestEmail, setGuestEmail] = useState("");
  const [addBreakfast, setAddBreakfast] = useState(false);
  const [addSpa, setAddSpa] = useState(false);
  const [addAirport, setAddAirport] = useState(false);
  const [notes, setNotes] = useState("");
  const [confirmedBooking, setConfirmedBooking] = useState<Booking | null>(null);

  // Calculate duration in nights
  const calculateNights = () => {
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    const diff = end.getTime() - start.getTime();
    const nights = Math.ceil(diff / (1000 * 3600 * 24));
    return nights > 0 ? nights : 1;
  };

  const nightsCount = calculateNights();

  // Handle Search Submission
  const handleSearchCheck = (e: React.FormEvent) => {
    e.preventDefault();
    if (new Date(checkIn) >= new Date(checkOut)) {
      setFeedbackMsg("Check-out date must be after check-in date.");
      setTimeout(() => setFeedbackMsg(""), 4000);
      return;
    }
    setFeedbackMsg(`Sanctuaries Verified! 3 Premium units available for ${nightsCount} nights (${guests}). See options below.`);
    setTimeout(() => {
      setFeedbackMsg("");
      const container = document.getElementById("featured-rooms-selection");
      if (container) {
        container.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 2800);
  };

  // Open Reservation Modal
  const openReservation = (room: Room) => {
    setSelectedRoom(room);
    setConfirmedBooking(null);
  };

  // Calculate total price
  const calculateTotal = (roomPrice: number) => {
    let base = roomPrice * nightsCount;
    if (addBreakfast) base += 25 * nightsCount;
    if (addSpa) base += 120;
    if (addAirport) base += 85;
    return base;
  };

  // Finalize Reservation
  const handleFinalizeBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName || !guestEmail) return;

    if (selectedRoom) {
      const code = "MNLT-" + Math.floor(100000 + Math.random() * 900000);
      const totalCost = calculateTotal(selectedRoom.price);

      const newBooking: Booking = {
        id: Math.random().toString(),
        roomName: selectedRoom.name,
        price: selectedRoom.price,
        checkIn,
        checkOut,
        guestsCount: guests,
        addBreakfast,
        addSpa,
        addAirportTransfer: addAirport,
        notes,
        totalCost,
        guestName,
        guestEmail,
        bookingCode: code,
        timestamp: new Date().toLocaleDateString(),
      };

      onAddBooking(newBooking);
      setConfirmedBooking(newBooking);
      // Reset details fields for next
      setGuestName("");
      setGuestEmail("");
      setAddBreakfast(false);
      setAddSpa(false);
      setAddAirport(false);
      setNotes("");
    }
  };

  // Claim Special Offer
  const handleClaimOffer = (offer: SpecialOffer) => {
    setSelectedOffer(offer);
  };

  return (
    <div className="space-y-0">
      {/* Immersive Hero Section with Booking Bar */}
      <section className="relative h-[90vh] min-h-[650px] flex items-center justify-center overflow-hidden">
        {/* Background Cover */}
        <div 
          className="absolute inset-0 bg-cover bg-center transition-transform duration-10000 hover:scale-105" 
          style={{ backgroundImage: `url('${HERO_BG_IMAGE}')` }}
        >
          <div className="absolute inset-0 bg-black/45" />
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 text-center text-white space-y-8">
          <p className="font-sans text-xs md:text-sm uppercase tracking-[0.3em] font-semibold text-accent-gold selection:bg-accent-gold/40">
            Welcome to Rith
          </p>
          <h1 className="font-serif text-4xl md:text-6xl max-w-4xl mx-auto leading-tight md:leading-[1.15] text-white font-medium">
            Luxury Stay Hotel Experience Comfort & Elegance
          </h1>
          <p className="font-sans text-sm md:text-lg max-w-xl mx-auto text-white/80 leading-relaxed font-light">
            Experience the perfect blend of modern luxury and timeless comfort in the heart of Canada.
          </p>

          {/* Booking Utility Panel */}
          <div id="booking-bar-anchor" className="w-full max-w-5xl mx-auto pt-4">
            <form onSubmit={handleSearchCheck} className="bg-white p-3 md:p-2 rounded-lg shadow-2xl text-neutral-dark flex flex-col lg:flex-row gap-2 items-stretch">
              <div className="flex-1 grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-surface-taupe">
                
                {/* Check In Date */}
                <div className="p-3 text-left">
                  <label className="block text-[10px] uppercase tracking-wider text-neutral-muted font-bold mb-1.5">
                    Check-In Date
                  </label>
                  <div className="flex items-center gap-2">
                    <CalendarDays className="w-4 h-4 text-accent-gold" />
                    <input 
                      type="date"
                      required
                      value={checkIn}
                      onChange={(e) => setCheckIn(e.target.value)}
                      className="w-full border-none p-0 focus:ring-0 text-sm font-semibold text-primary-brown focus:outline-none"
                    />
                  </div>
                </div>

                {/* Check Out Date */}
                <div className="p-3 text-left">
                  <label className="block text-[10px] uppercase tracking-wider text-neutral-muted font-bold mb-1.5">
                    Check-Out Date
                  </label>
                  <div className="flex items-center gap-2">
                    <CalendarDays className="w-4 h-4 text-accent-gold" />
                    <input 
                      type="date"
                      required
                      value={checkOut}
                      onChange={(e) => setCheckOut(e.target.value)}
                      className="w-full border-none p-0 focus:ring-0 text-sm font-semibold text-primary-brown focus:outline-none"
                    />
                  </div>
                </div>

                {/* Guests Selector */}
                <div className="p-3 text-left">
                  <label className="block text-[10px] uppercase tracking-wider text-neutral-muted font-bold mb-1.5">
                    Guests Configuration
                  </label>
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-accent-gold" />
                    <select 
                      value={guests}
                      onChange={(e) => setGuests(e.target.value)}
                      className="w-full border-none p-0 focus:ring-0 text-sm font-semibold text-primary-brown focus:outline-none bg-transparent"
                    >
                      <option value="1 Adult">1 Adult</option>
                      <option value="2 Adults">2 Adults</option>
                      <option value="2 Adults, 1 Child">2 Adults, 1 Child</option>
                      <option value="4 Adults, 2 Children">4 Adults, 2 Children</option>
                    </select>
                  </div>
                </div>

              </div>

              {/* Submit CTA */}
              <button 
                type="submit"
                className="bg-accent-gold hover:bg-primary-brown text-white font-sans text-xs md:text-sm font-bold tracking-widest uppercase px-8 py-4 lg:py-0 rounded shadow-md transition-all active:scale-95 flex items-center justify-center gap-2 cursor-pointer focus:outline-none"
              >
                <Sparkles className="w-4 h-4" />
                Check Now
              </button>
            </form>

            {/* Validation Feedback Toast */}
            {feedbackMsg && (
              <div className="mt-4 p-3 bg-white/95 text-primary-brown font-semibold text-xs md:text-sm rounded border border-accent-gold/40 inline-flex items-center gap-2 shadow-lg animate-fade-in-up">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                {feedbackMsg}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Corporate Philosophy / Welcome Section of Rith */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left: Custom Stacked Images with years overlay */}
          <div className="relative">
            <div className="absolute -top-6 -left-6 w-32 h-32 border-t-2 border-l-2 border-accent-gold/30 hidden sm:block" />
            <img 
              alt="Rith exquisite luxury lobby" 
              className="w-full h-auto rounded shadow-2xl relative z-10 sm:max-h-[500px] object-cover" 
              src={LOBBY_WELCOME_IMAGE}
            />
            {/* Overlay badge */}
            <div className="absolute -bottom-8 -right-4 bg-white p-6 rounded shadow-xl border border-surface-taupe z-20 hidden md:block">
              <div className="text-accent-gold font-serif text-5xl font-bold tracking-tight mb-1">25+</div>
              <div className="font-sans text-[10px] uppercase font-bold tracking-widest text-neutral-muted leading-tight">
                Years of Premium<br />Hospitality
              </div>
            </div>
          </div>

          {/* Right: Pitch & Copy */}
          <div className="space-y-8 lg:pl-6 text-left">
            <div className="space-y-3">
              <span className="text-accent-gold font-sans text-xs uppercase tracking-[0.25em] font-semibold">
                Est. 1999
              </span>
              <h2 className="font-serif text-3xl md:text-4xl text-neutral-dark leading-tight font-medium">
                Welcome To Our Rith Hotel & Resort
              </h2>
            </div>
            
            <p className="font-sans text-sm md:text-base text-neutral-muted leading-relaxed">
              Welcome to Rith, where luxury meets comfort in the heart of Canada. Since 1999, we have been dedicated to providing an exceptional stay for our guests, blending modern amenities with timeless elegance.
            </p>
            
            <p className="font-sans text-sm md:text-base text-neutral-muted leading-relaxed">
              Our beautifully designed rooms and suites offer stunning views and plush accommodations, ensuring a restful retreat whether you're here for business or leisure. Every detail, from the thread count of our linens to the curation of our art, is handled with meticulous care.
            </p>

            <div className="pt-2">
              <button 
                onClick={onNavigateToAbout}
                className="inline-flex items-center gap-3 text-neutral-dark font-sans text-xs uppercase tracking-widest font-bold group focus:outline-none border-b border-accent-gold pb-1.5 hover:text-accent-gold transition-colors"
              >
                Explore Our Philosophy
                <ArrowRight className="w-4 h-4 text-accent-gold group-hover:translate-x-2 transition-transform" />
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* Handpicked Premium Accommodations cards section */}
      <section id="featured-rooms-selection" className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-4">
            <div className="max-w-xl text-left">
              <span className="text-accent-gold font-sans text-xs uppercase tracking-[0.25em] font-semibold">
                Our Sanctuaries
              </span>
              <h2 className="font-serif text-3xl md:text-4xl text-neutral-dark leading-tight font-medium mt-3">
                Handpicked Premium Accommodations
              </h2>
            </div>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {ROOMS_DATA.map((room) => (
              <div 
                key={room.id}
                onClick={() => openReservation(room)}
                className="group bg-white rounded overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col justify-between border border-surface-taupe/65 text-left h-full"
              >
                <div>
                  {/* Image Div */}
                  <div className="relative overflow-hidden aspect-[4/5] bg-surface-taupe">
                    <img 
                      src={room.image}
                      alt={room.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute top-4 right-4 bg-white/90 px-3.5 py-1.5 rounded shadow-sm text-xs md:text-sm font-semibold text-neutral-dark font-sans tracking-wide">
                      ${room.price} <span className="text-[10px] text-neutral-muted uppercase">/ Night</span>
                    </div>
                  </div>

                  {/* Info Div */}
                  <div className="p-6 space-y-3">
                    <h3 className="font-serif text-xl md:text-2xl text-neutral-dark group-hover:text-accent-gold transition-colors">
                      {room.name}
                    </h3>
                    <p className="font-sans text-xs md:text-sm text-neutral-muted leading-relaxed line-clamp-3">
                      {room.shortDescription}
                    </p>
                  </div>
                </div>

                {/* Footer specs */}
                <div className="px-6 pb-6 pt-3 border-t border-surface-taupe flex items-center justify-between text-neutral-muted font-sans text-xs uppercase tracking-wider font-semibold">
                  <span className="flex items-center gap-1.5">
                    <Square className="w-4 h-4 text-accent-gold" />
                    {room.size} sqm
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Users className="w-4 h-4 text-accent-gold" />
                    {room.capacity} Person
                  </span>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Special Curated Experiences section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          
          <div className="text-center max-w-xl mx-auto mb-16 space-y-3">
            <span className="text-accent-gold font-sans text-xs uppercase tracking-[0.25em] font-semibold">
              Exclusives
            </span>
            <h2 className="font-serif text-3xl md:text-4xl text-neutral-dark font-medium">
              Specially Curated Experiences
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {SPECIAL_OFFERS.map((offer) => (
              <div 
                key={offer.id}
                className="flex flex-col md:flex-row bg-background hover:shadow-xl transition-all duration-300 rounded overflow-hidden border border-surface-taupe text-left"
              >
                <div className="md:w-2/5 aspect-[4/3] md:aspect-auto overflow-hidden bg-surface-taupe">
                  <img 
                    src={offer.image}
                    alt={offer.title}
                    className="h-full w-full object-cover hover:scale-102 transition-transform duration-500"
                  />
                </div>

                <div className="md:w-3/5 p-8 flex flex-col justify-between">
                  <div className="space-y-5">
                    <span className="text-[10px] uppercase font-bold tracking-[0.15em] text-accent-gold">
                      {offer.category}
                    </span>
                    <h3 className="font-serif text-xl md:text-2xl text-neutral-dark">
                      {offer.title}
                    </h3>
                    <ul className="space-y-2.5">
                      {offer.benefits.map((benefit, i) => (
                        <li key={i} className="flex items-start gap-2 text-xs md:text-sm text-neutral-muted leading-relaxed font-sans font-light">
                          <Check className="w-3.5 h-3.5 text-accent-gold mt-1 shrink-0" />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 flex items-center justify-between border-t border-surface-taupe pt-6">
                    <div>
                      <div className="text-xl md:text-2xl font-serif text-neutral-dark">${offer.price}.00</div>
                      <span className="text-[10px] uppercase tracking-widest text-neutral-muted font-bold block mt-0.5">
                        {offer.startingLabel} Rate
                      </span>
                    </div>
                    <button 
                      onClick={() => handleClaimOffer(offer)}
                      className="text-accent-gold font-sans text-xs uppercase tracking-widest font-bold border-b border-accent-gold pb-1 hover:text-primary-brown hover:border-primary-brown transition-colors cursor-pointer focus:outline-none"
                    >
                      Claim Offer
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Interactive Reservation modal on selecting Room */}
      {selectedRoom && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto animate-fade-in-up border border-surface-taupe">
            
            {/* Modal Header */}
            <div className="sticky top-0 bg-white border-b border-surface-taupe px-6 py-4 flex justify-between items-center z-20">
              <div className="text-left">
                <span className="text-[10px] uppercase tracking-widest text-accent-gold font-bold">Suite Reservation</span>
                <h3 className="font-serif text-xl md:text-2xl text-neutral-dark font-medium mt-0.5">{selectedRoom.name}</h3>
              </div>
              <button 
                onClick={() => {
                  setSelectedRoom(null);
                  setConfirmedBooking(null);
                }}
                className="p-1.5 hover:bg-background rounded-full transition-colors text-neutral-muted hover:text-neutral-dark focus:outline-none"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {confirmedBooking ? (
              /* Confirmation Screen success layout */
              <div className="p-8 text-center space-y-6 max-w-lg mx-auto">
                <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center mx-auto text-emerald-600 mb-2">
                  <FileCheck className="w-8 h-8" />
                </div>
                <h4 className="font-serif text-2xl text-neutral-dark font-semibold">Reservation Confirmed</h4>
                <p className="text-sm text-neutral-muted leading-relaxed">
                  Greetings, <span className="font-semibold text-neutral-dark">{confirmedBooking.guestName}</span>. Your luxury stay has been registered successfully. A detailed concierge guide has been dispatched to <span className="font-semibold text-neutral-dark">{confirmedBooking.guestEmail}</span>.
                </p>

                <div className="bg-background border border-surface-taupe p-5 rounded space-y-3.5 text-left text-sm font-sans">
                  <div className="flex justify-between border-b border-surface-taupe pb-2">
                    <span className="text-neutral-muted font-normal">Confirmation Code:</span>
                    <span className="font-bold text-accent-gold font-mono tracking-wider">{confirmedBooking.bookingCode}</span>
                  </div>
                  <div className="flex justify-between border-b border-surface-taupe pb-2">
                    <span className="text-neutral-muted font-normal">Duration of Stay:</span>
                    <span className="font-semibold text-neutral-dark">{nightsCount} Nights ({checkIn} to {checkOut})</span>
                  </div>
                  <div className="flex justify-between border-b border-surface-taupe pb-2">
                    <span className="text-neutral-muted font-normal">Guests:</span>
                    <span className="font-semibold text-neutral-dark">{guests}</span>
                  </div>
                  <div className="flex justify-between border-b border-surface-taupe pb-2">
                    <span className="text-neutral-muted font-normal">Selected Inclusions:</span>
                    <span className="font-semibold text-neutral-dark text-xs text-right">
                      {[
                        addBreakfast && "Daily Breakfast",
                        addSpa && "Spa Day Wellness",
                        addAirport && "Airport Limo Pickup"
                      ].filter(Boolean).join(", ") || "Suites Only"}
                    </span>
                  </div>
                  <div className="flex justify-between pt-1 font-bold text-base text-neutral-dark">
                    <span>Total Cost Charged:</span>
                    <span>${confirmedBooking.totalCost}.00</span>
                  </div>
                </div>

                <div className="pt-4">
                  <button 
                    onClick={() => {
                      setSelectedRoom(null);
                      setConfirmedBooking(null);
                    }}
                    className="w-full bg-accent-gold text-white font-sans text-xs uppercase tracking-widest font-bold py-3.5 rounded hover:bg-primary-brown transition-colors focus:outline-none"
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              /* Active Reservation Form */
              <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-surface-taupe">
                
                {/* Left col: Image and specs */}
                <div className="lg:col-span-5 p-6 space-y-6 text-left">
                  <img 
                    src={selectedRoom.image} 
                    alt={selectedRoom.name} 
                    className="w-full h-56 object-cover rounded shadow-md"
                  />
                  <div className="space-y-2">
                    <h4 className="font-serif text-lg font-bold text-neutral-dark">Sanctuary Overview</h4>
                    <p className="text-xs text-neutral-muted leading-relaxed font-sans">{selectedRoom.longDescription}</p>
                  </div>

                  <div className="space-y-3 pt-2">
                    <h4 className="font-serif text-sm font-bold text-neutral-dark uppercase tracking-wider">Premium Inclusions</h4>
                    <div className="grid grid-cols-1 gap-2">
                      {selectedRoom.amenities.map((amenity, i) => (
                        <div key={i} className="flex items-center gap-2 text-xs font-sans text-neutral-muted">
                          <Check className="w-3.5 h-3.5 text-accent-gold" />
                          <span>{amenity}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right col: Form inputs & calculations */}
                <div className="lg:col-span-7 p-6 text-left">
                  <form onSubmit={handleFinalizeBooking} className="space-y-5">
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Dates Display Only */}
                      <div className="bg-background p-3.5 rounded border border-surface-taupe">
                        <label className="block text-[9px] uppercase tracking-widest font-bold text-neutral-muted mb-1">Check-in Date</label>
                        <span className="text-xs md:text-sm font-semibold text-neutral-dark">{checkIn}</span>
                      </div>
                      <div className="bg-background p-3.5 rounded border border-surface-taupe">
                        <label className="block text-[9px] uppercase tracking-widest font-bold text-neutral-muted mb-1">Check-out Date</label>
                        <span className="text-xs md:text-sm font-semibold text-neutral-dark">{checkOut} ({nightsCount} nights)</span>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h4 className="font-serif text-sm font-bold uppercase tracking-wider text-neutral-dark">Bespoke Options</h4>
                      
                      {/* Option: Breakfast */}
                      <label className="flex items-start gap-3 p-3 rounded border border-surface-taupe hover:bg-background transition-colors cursor-pointer">
                        <input 
                          type="checkbox"
                          checked={addBreakfast}
                          onChange={(e) => setAddBreakfast(e.target.checked)}
                          className="mt-1.5 text-accent-gold rounded border-surface-taupe focus:ring-accent-gold"
                        />
                        <div className="text-xs md:text-sm">
                          <span className="font-bold text-neutral-dark flex items-center gap-1">
                            <Coffee className="w-3.5 h-3.5 text-accent-gold" /> Daily Gourmet Breakfast (Forced Terroir Menu)
                          </span>
                          <p className="text-[11px] text-neutral-muted mt-0.5">Chef Marcus's curated, seasonal morning harvests. +$25.00 per night.</p>
                        </div>
                      </label>

                      {/* Option: Spa Package */}
                      <label className="flex items-start gap-3 p-3 rounded border border-surface-taupe hover:bg-background transition-colors cursor-pointer">
                        <input 
                          type="checkbox"
                          checked={addSpa}
                          onChange={(e) => setAddSpa(e.target.checked)}
                          className="mt-1.5 text-accent-gold rounded border-surface-taupe focus:ring-accent-gold"
                        />
                        <div className="text-xs md:text-sm">
                          <span className="font-bold text-neutral-dark flex items-center gap-1">
                            <ShieldCheck className="w-3.5 h-3.5 text-accent-gold" /> Signature Spa Wellness Day
                          </span>
                          <p className="text-[11px] text-neutral-muted mt-0.5">One 60-minutes deep tissue massage with native botanicals. +$120.00 flat fee.</p>
                        </div>
                      </label>

                      {/* Option: Airport pickup */}
                      <label className="flex items-start gap-3 p-3 rounded border border-surface-taupe hover:bg-background transition-colors cursor-pointer">
                        <input 
                          type="checkbox"
                          checked={addAirport}
                          onChange={(e) => setAddAirport(e.target.checked)}
                          className="mt-1.5 text-accent-gold rounded border-surface-taupe focus:ring-accent-gold"
                        />
                        <div className="text-xs md:text-sm">
                          <span className="font-bold text-neutral-dark flex items-center gap-1">
                            <PlaneTakeoff className="w-3.5 h-3.5 text-accent-gold" /> Private Airport Limo Carriage
                          </span>
                          <p className="text-[11px] text-neutral-muted mt-0.5">Bespoke greeting inside arrivals with direct chauffeured transfer. +$85.00 flat fee.</p>
                        </div>
                      </label>
                    </div>

                    <div className="space-y-3 pt-1">
                      <h4 className="font-serif text-sm font-bold uppercase tracking-wider text-neutral-dark">Guest Details</h4>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-1">
                          <label className="text-[10px] uppercase font-bold tracking-widest text-neutral-muted">Full Name</label>
                          <input 
                            type="text"
                            required
                            placeholder="Charlotte Dupont"
                            value={guestName}
                            onChange={(e) => setGuestName(e.target.value)}
                            className="w-full border border-surface-taupe rounded px-3 py-2.5 outline-none focus:ring-1 focus:ring-accent-gold text-sm text-neutral-dark font-sans"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[10px] uppercase font-bold tracking-widest text-neutral-muted">Email Address</label>
                          <input 
                            type="email"
                            required
                            placeholder="charlotte@mailbox.com"
                            value={guestEmail}
                            onChange={(e) => setGuestEmail(e.target.value)}
                            className="w-full border border-surface-taupe rounded px-3 py-2.5 outline-none focus:ring-1 focus:ring-accent-gold text-sm text-neutral-dark font-sans"
                          />
                        </div>
                      </div>

                      <div className="space-y-1">
                        <label className="text-[10px] uppercase font-bold tracking-widest text-neutral-muted">Special Requests / Notes</label>
                        <textarea 
                          rows={2}
                          placeholder="Allergies, high floors preference, or dynamic pillow selections..."
                          value={notes}
                          onChange={(e) => setNotes(e.target.value)}
                          className="w-full border border-surface-taupe rounded px-3 py-2.5 outline-none focus:ring-1 focus:ring-accent-gold text-sm text-neutral-dark font-sans resize-none"
                        />
                      </div>
                    </div>

                    {/* Cost breakdown summary bar */}
                    <div className="border-t border-surface-taupe pt-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-background p-4 rounded">
                      <div className="space-y-0.5 text-left">
                        <span className="text-[9px] uppercase tracking-widest text-neutral-muted font-bold block">Cost Breakdown Summary</span>
                        <div className="text-xl md:text-2xl font-serif text-neutral-dark font-bold">
                          ${calculateTotal(selectedRoom.price)}.00
                        </div>
                        <span className="text-[10px] text-neutral-muted font-sans font-light">
                          (${selectedRoom.price}/N x {nightsCount} Nights) 
                          {addBreakfast && ` + Breakfast $${25 * nightsCount}`}
                          {addSpa && " + Spa $120"}
                          {addAirport && " + Limo $85"}
                        </span>
                      </div>

                      <button 
                        type="submit"
                        className="w-full md:w-auto bg-accent-gold text-white font-sans text-xs uppercase tracking-widest font-bold px-8 py-3.5 rounded hover:bg-primary-brown transition-colors cursor-pointer focus:outline-none text-center block"
                      >
                        Finalize Carriage
                      </button>
                    </div>

                  </form>
                </div>

              </div>
            )}

          </div>
        </div>
      )}

      {/* Claim Special Offer Modal */}
      {selectedOffer && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-2xl max-w-md w-full overflow-hidden animate-fade-in-up border border-surface-taupe">
            <div className="p-6 md:p-8 space-y-6 text-center">
              <div className="w-12 h-12 bg-surface-taupe rounded-full flex items-center justify-center mx-auto text-accent-gold mb-1">
                <Sparkles className="w-5 h-5" />
              </div>
              
              <div className="space-y-2">
                <span className="text-[10px] uppercase font-bold tracking-[0.15em] text-accent-gold">{selectedOffer.category}</span>
                <h3 className="font-serif text-2xl font-semibold text-neutral-dark">{selectedOffer.title}</h3>
                <p className="text-xs md:text-sm text-neutral-muted font-sans font-light">
                  This exclusive package starting at <span className="font-bold text-neutral-dark">${selectedOffer.price}.00</span> is successfully locked to your email.
                </p>
              </div>

              <div className="border border-dashed border-accent-gold/45 bg-background p-4 rounded text-left space-y-2 text-xs md:text-sm font-sans font-light">
                <span className="text-[10px] uppercase font-bold text-accent-gold tracking-widest block">Claiming Benefits:</span>
                {selectedOffer.benefits.map((b, i) => (
                  <div key={i} className="flex items-center gap-1.5 text-neutral-dark">
                    <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                    <span>{b}</span>
                  </div>
                ))}
              </div>

              <div className="flex gap-3">
                <button 
                  onClick={() => setSelectedOffer(null)}
                  className="flex-1 bg-white border border-surface-taupe text-neutral-muted px-4 py-3 text-xs uppercase tracking-widest font-bold rounded hover:bg-background transition-colors focus:outline-none"
                >
                  Cancel
                </button>
                <button 
                  onClick={() => {
                    setSelectedOffer(null);
                    // Open suite selection block
                    const element = document.getElementById("featured-rooms-selection");
                    if (element) {
                      element.scrollIntoView({ behavior: "smooth" });
                    }
                  }}
                  className="flex-1 bg-accent-gold text-white px-4 py-3 text-xs uppercase tracking-widest font-bold rounded hover:bg-primary-brown transition-colors focus:outline-none"
                >
                  Select Room
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
