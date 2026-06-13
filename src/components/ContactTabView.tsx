import React, { useState } from "react";
import { FREQUENT_QUESTIONS } from "../data";
import { FAQItem } from "../types";
import { 
  Phone, 
  Mail, 
  MapPin, 
  Send, 
  CheckCircle2, 
  ChevronDown, 
  ChevronUp, 
  Clock, 
  Compass 
} from "lucide-react";

export default function ContactTabView() {
  // Form State
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("Room Availability");
  const [message, setMessage] = useState("");
  const [formFeedback, setFormFeedback] = useState("");

  // FAQ Accordion Active Node state
  const [activeFaqId, setActiveFaqId] = useState<string | null>("q1");

  const contactCards = [
    {
      title: "Phone",
      val: "+1 250 555 0199",
      sub: "AVAILABLE 24/7",
      icon: <Phone className="w-5 h-5 text-accent-gold" />
    },
    {
      title: "Email",
      val: "moonlit@gmail.com",
      sub: "DIRECT RESERVATIONS",
      icon: <Mail className="w-5 h-5 text-accent-gold" />
    },
    {
      title: "Location",
      val: "280 Augusta Avenue",
      sub: "TORONTO, CANADA",
      icon: <MapPin className="w-5 h-5 text-accent-gold" />
    }
  ];

  // Submit Inquiry form
  const handleSubmitInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;

    setFormFeedback("Your inquiry has been relayed to our Master Concierge. A confirmation has been routed to " + email);
    
    // Clear inputs
    setName("");
    setEmail("");
    setSubject("Room Availability");
    setMessage("");

    setTimeout(() => {
      setFormFeedback("");
    }, 6000);
  };

  const toggleFaq = (id: string) => {
    if (activeFaqId === id) {
      setActiveFaqId(null);
    } else {
      setActiveFaqId(id);
    }
  };

  return (
    <div className="space-y-0">
      
      {/* Contact Hero Banner section */}
      <section className="relative h-[65vh] min-h-[450px] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center" 
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=1200&auto=format&fit=crop')" }}
        >
          <div className="absolute inset-0 bg-black/60" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 md:px-8 text-center text-white space-y-4">
          <h1 className="font-serif text-3xl md:text-5xl font-bold tracking-normal animate-fade-in-up font-medium">
            Get in Touch
          </h1>
          <div className="w-16 h-[1.5px] bg-accent-gold mx-auto my-6" />
          <p className="font-sans text-sm md:text-base max-w-2xl mx-auto text-white/80 leading-relaxed font-light">
            From bespoke requests to travel arrangements, our dedicated concierge team is here to ensure your retreat is nothing short of extraordinary.
          </p>
        </div>
      </section>

      {/* Core Contact Info Cards (Floating layout over contact area) */}
      <section className="bg-background py-16">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {contactCards.map((card, i) => (
              <div 
                key={i}
                className="bg-white p-8 rounded border border-surface-taupe shadow-sm flex flex-col items-center text-center space-y-4 hover:shadow-md transition-shadow"
              >
                <div className="w-10 h-10 bg-background rounded-full flex items-center justify-center border border-accent-gold/20">
                  {card.icon}
                </div>
                <div className="space-y-1">
                  <h3 className="font-serif font-semibold text-lg text-neutral-dark">{card.title}</h3>
                  <p className="font-sans text-sm md:text-base text-primary-brown font-semibold">{card.val}</p>
                </div>
                <span className="text-[10px] uppercase font-bold tracking-widest text-neutral-muted">
                  {card.sub}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Inquiry Form & Toronto map District landscape side card section */}
      <section className="py-20 bg-background text-left">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
            
            {/* Left Col: inquiry form (7 columns) */}
            <div className="lg:col-span-7 bg-white p-8 md:p-10 rounded shadow-sm border border-surface-taupe space-y-6">
              <div className="space-y-2">
                <h2 className="font-serif text-2xl md:text-3xl text-neutral-dark font-medium">
                  Send an Inquiry
                </h2>
                <p className="font-sans text-xs md:text-sm text-neutral-muted font-light leading-relaxed">
                  We aim to respond to all personal inquiries within two business hours.
                </p>
              </div>

              {/* Success Banner */}
              {formFeedback && (
                <div className="bg-emerald-50 border border-emerald-300 text-emerald-800 p-4 rounded text-xs md:text-sm font-sans flex items-start gap-2.5 animate-fade-in-up">
                  <CheckCircle2 className="w-5 h-5 shrink-0 text-emerald-600 mt-0.5" />
                  <span>{formFeedback}</span>
                </div>
              )}

              <form onSubmit={handleSubmitInquiry} className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase font-bold tracking-widest text-neutral-muted">Your Name</label>
                    <input 
                      type="text"
                      required
                      placeholder="Your full name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full border border-surface-taupe rounded px-3.5 py-3 text-sm text-neutral-dark focus:ring-1 focus:ring-accent-gold outline-none font-sans"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase font-bold tracking-widest text-neutral-muted">Email Address</label>
                    <input 
                      type="email"
                      required
                      placeholder="email@address.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full border border-surface-taupe rounded px-3.5 py-3 text-sm text-neutral-dark focus:ring-1 focus:ring-accent-gold outline-none font-sans"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase font-bold tracking-widest text-neutral-muted">Subject</label>
                  <select 
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full border border-surface-taupe rounded px-3.5 py-3 text-sm text-neutral-dark focus:ring-1 focus:ring-accent-gold outline-none font-sans bg-transparent"
                  >
                    <option value="Room Availability">Room Availability & Choices</option>
                    <option value="Spa Treatment">Spa Treatment & Massages</option>
                    <option value="Chef Table">Chef Marcus Table Reserve</option>
                    <option value="Corporate Retreat">Corporate Nature Retreat</option>
                    <option value="Feedback">Generous Personal Feedback</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase font-bold tracking-widest text-neutral-muted">Message</label>
                  <textarea 
                    rows={4}
                    required
                    placeholder="How can we elevate your experience?"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full border border-surface-taupe rounded px-3.5 py-3 text-sm text-neutral-dark focus:ring-1 focus:ring-accent-gold outline-none font-sans resize-none"
                  />
                </div>

                <button 
                  type="submit"
                  className="w-full bg-accent-gold text-white font-sans text-xs uppercase tracking-widest font-bold py-4 rounded hover:bg-primary-brown transition-colors flex items-center justify-center gap-2 cursor-pointer focus:outline-none"
                >
                  <Send className="w-4 h-4" />
                  Send Inquiry
                </button>
              </form>
            </div>

            {/* Right Col: Toronto landscape scenery card (5 columns) */}
            <div className="lg:col-span-12 xl:col-span-5 relative group overflow-hidden rounded shadow-xl aspect-[4/3] lg:aspect-auto lg:h-[500px]">
              <img 
                src="https://images.unsplash.com/photo-1542718610-a1d656d1884c?q=80&w=800&auto=format&fit=crop" 
                alt="Rith Canada wilderness cabin location" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-102"
              />
              <div className="absolute inset-0 bg-black/35" />
              
              {/* Box Info overlay matching screen 5 */}
              <div className="absolute bottom-6 left-6 right-6 bg-white/95 p-6 rounded shadow-md flex items-center justify-between border border-surface-taupe">
                <div className="text-left space-y-1">
                  <span className="text-[10px] uppercase font-bold tracking-widest text-accent-gold">Our Location</span>
                  <h4 className="font-serif text-lg font-bold text-neutral-dark">Toronto District</h4>
                </div>
                <a 
                  href="https://maps.google.com/?q=280+Augusta+Avenue+Toronto+Canada"
                  target="_blank"
                  rel="noreferrer"
                  className="w-10 h-10 bg-neutral-dark text-white rounded-full flex items-center justify-center hover:bg-accent-gold transition-colors focus:outline-none"
                  title="View Map Location"
                >
                  <Compass className="w-5 h-5" />
                </a>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* Accordion list FAQ General Information Section */}
      <section className="py-24 bg-white text-left">
        <div className="max-w-4xl mx-auto px-4 md:px-8 space-y-16">
          
          <div className="text-center space-y-3">
            <span className="text-accent-gold font-sans text-xs uppercase tracking-[0.25em] font-semibold">
              Commonly Asked
            </span>
            <h2 className="font-serif text-3xl md:text-4xl text-neutral-dark font-medium">
              General Information
            </h2>
          </div>

          {/* Accordion panel cards stack */}
          <div className="space-y-4">
            {FREQUENT_QUESTIONS.map((faq) => {
              const isOpen = activeFaqId === faq.id;
              return (
                <div 
                  key={faq.id}
                  className="border border-surface-taupe rounded bg-background/30 overflow-hidden transition-all"
                >
                  <button
                    onClick={() => toggleFaq(faq.id)}
                    className="w-full px-6 py-5 flex justify-between items-center text-left hover:bg-background transition-colors focus:outline-none"
                  >
                    <span className="font-serif font-bold text-neutral-dark text-sm md:text-base leading-snug">
                      {faq.question}
                    </span>
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 text-accent-gold shrink-0 ml-4" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-accent-gold shrink-0 ml-4" />
                    )}
                  </button>

                  {/* Reply text anim */}
                  {isOpen && (
                    <div className="px-6 pb-6 pt-1 text-xs md:text-sm text-neutral-muted leading-relaxed font-sans font-light animate-fade-in-up">
                      <div className="w-full h-[1px] bg-surface-taupe mb-4" />
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

        </div>
      </section>

    </div>
  );
}
