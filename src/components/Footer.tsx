import React, { useState } from "react";
import { Mail, Phone, MapPin, Check, Instagram, Send, Sparkles } from "lucide-react";
import { INSTAGRAM_IMAGES } from "../data";

interface FooterProps {
  setActiveTab: (tab: string) => void;
}

export default function Footer({ setActiveTab }: FooterProps) {
  const [emailInput, setEmailInput] = useState("");
  const [newsFeedback, setNewsFeedback] = useState("");

  const handleSubscribeNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailInput) return;

    setNewsFeedback("Exquisite! You have been subscribed successfully to Rith retreats notifications.");
    setEmailInput("");
    setTimeout(() => {
      setNewsFeedback("");
    }, 5000);
  };

  const quickLinks = [
    { label: "Rooms & Suites", tab: "rooms" },
    { label: "Dining Selection", tab: "rooms" },
    { label: "Spa & Wellness", tab: "about" },
    { label: "Special Offers", tab: "rooms" },
  ];

  const guestServices = [
    { label: "24/7 Front Desk", tab: "about" },
    { label: "Room Service Direct", tab: "rooms" },
    { label: "Free Wi-Fi access", tab: "about" },
    { label: "Concierge Assistance", tab: "contact" },
  ];

  const handleTabChange = (tabId: string) => {
    setActiveTab(tabId);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="w-full bg-surface-taupe text-neutral-dark pt-20 pb-8 mt-auto border-t border-surface-taupe">
      <div className="max-w-7xl mx-auto px-4 md:px-8 space-y-16">
        
        {/* Instagram Row from Screenshot 3 */}
        <div className="space-y-6">
          <div className="text-center space-y-2">
            <span className="text-accent-gold font-sans text-xs uppercase tracking-[0.2em] font-semibold">Community Journey</span>
            <h4 className="font-serif text-2xl font-medium tracking-tight">Follow Our Journey</h4>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {INSTAGRAM_IMAGES.map((img, idx) => (
              <div key={idx} className="relative group aspect-square overflow-hidden rounded shadow-sm bg-neutral-dark">
                <img 
                  src={img.url} 
                  alt={img.label}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-90 group-hover:opacity-85"
                />
                {/* Overlay hand */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex flex-col items-center justify-center transition-opacity text-white p-3 text-center space-y-1">
                  <Instagram className="w-6 h-6 text-accent-gold" />
                  <span className="font-serif font-bold text-sm tracking-wide">{img.handle}</span>
                  <span className="text-[10px] uppercase font-bold tracking-widest opacity-80">{img.label}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Newsletter signup area */}
        <div className="bg-white p-8 md:p-12 rounded border border-surface-taupe shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center text-left">
          
          <div className="lg:col-span-6 space-y-2">
            <h3 className="font-serif text-2xl text-neutral-dark font-medium">Join Our Newsletter</h3>
            <p className="font-sans text-xs md:text-sm text-neutral-muted font-light leading-relaxed">
              Subscribe to receive exclusive offers, local Toronto guides, and seasonal retreats directly in your inbox.
            </p>
          </div>

          <div className="lg:col-span-6 space-y-4">
            <form onSubmit={handleSubscribeNewsletter} className="flex flex-col sm:flex-row gap-2">
              <input 
                type="email"
                required
                placeholder="Your Email Address"
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                className="flex-1 border border-surface-taupe rounded xxs:px-3 px-4 py-3.5 outline-none focus:ring-1 focus:ring-accent-gold text-sm text-neutral-dark font-sans bg-background/50"
              />
              <button 
                type="submit"
                className="bg-accent-gold hover:bg-primary-brown text-white font-sans text-xs uppercase tracking-widest font-bold px-8 py-3.5 rounded shadow-sm transition-colors cursor-pointer focus:outline-none flex items-center justify-center gap-1.5 shrink-0"
              >
                <Send className="w-3.5 h-3.5" />
                Subscribe
              </button>
            </form>

            {newsFeedback && (
              <div className="text-emerald-700 text-xs font-sans font-semibold flex items-center gap-1.5 animate-fade-in-up">
                <Check className="w-4 h-4 text-emerald-600" />
                <span>{newsFeedback}</span>
              </div>
            )}
          </div>

        </div>

        {/* Links matrix navigation and direct data */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 text-left pt-6">
          
          {/* Brand Info */}
          <div className="lg:col-span-4 space-y-6">
            <span className="font-serif text-2xl font-bold text-primary-brown block">Rith</span>
            <p className="font-sans text-xs md:text-sm text-neutral-muted leading-relaxed font-light">
              Each room features plush bedding, high-quality linens, and a selection of curated elements ensuring a restful night's sleep in our silent sanctuaries.
            </p>
            <div className="flex items-center gap-4 text-neutral-muted">
              <a href="#" className="w-10 h-10 bg-white rounded-full flex items-center justify-center border border-surface-taupe hover:text-accent-gold hover:border-accent-gold transition-colors focus:outline-none">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 bg-white rounded-full flex items-center justify-center border border-surface-taupe hover:text-accent-gold hover:border-accent-gold transition-colors focus:outline-none">
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links Column */}
          <div className="lg:col-span-2 space-y-4">
            <h5 className="font-sans text-xs uppercase tracking-widest font-bold text-neutral-dark">Quick Links</h5>
            <div className="flex flex-col gap-2.5">
              {quickLinks.map((ql, idx) => (
                <button
                  key={idx}
                  onClick={() => handleTabChange(ql.tab)}
                  className="w-fit text-left font-sans text-xs md:text-sm text-neutral-muted hover:text-accent-gold transition-colors focus:outline-none"
                >
                  {ql.label}
                </button>
              ))}
            </div>
          </div>

          {/* Guest Services Column */}
          <div className="lg:col-span-2 space-y-4">
            <h5 className="font-sans text-xs uppercase tracking-widest font-bold text-neutral-dark">Guest Service</h5>
            <div className="flex flex-col gap-2.5">
              {guestServices.map((gs, idx) => (
                <button
                  key={idx}
                  onClick={() => handleTabChange(gs.tab)}
                  className="w-fit text-left font-sans text-xs md:text-sm text-neutral-muted hover:text-accent-gold transition-colors focus:outline-none"
                >
                  {gs.label}
                </button>
              ))}
            </div>
          </div>

          {/* Contact Details Column */}
          <div className="lg:col-span-4 space-y-4">
            <h5 className="font-sans text-xs uppercase tracking-widest font-bold text-neutral-dark">Contact Us</h5>
            <div className="space-y-3.5 font-sans text-xs md:text-sm text-neutral-muted">
              
              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-accent-gold mt-0.5 shrink-0" />
                <span>+1 250 555 0199</span>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-accent-gold mt-1 shrink-0" />
                <span className="truncate">moonlit@gmail.com</span>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-accent-gold mt-1 shrink-0" />
                <span>280 Augusta Avenue, Toronto, Canada</span>
              </div>

            </div>
          </div>

        </div>

        {/* Legal Policies Copyright Row */}
        <div className="border-t border-surface-taupe/65 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-neutral-muted font-sans text-[11px] md:text-xs">
          <span>
            © {new Date().getFullYear()} Rith Luxury Retreats. All rights reserved.
          </span>
          <div className="flex flex-wrap gap-6 uppercase font-bold tracking-wider">
            <a href="#" className="hover:text-accent-gold transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-accent-gold transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-accent-gold transition-colors">Accessibility</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
