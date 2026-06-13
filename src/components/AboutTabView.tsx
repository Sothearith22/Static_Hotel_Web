import React, { useState } from "react";
import { TEAM_MEMBERS } from "../data";
import { TeamMember } from "../types";
import { 
  BedDouble, 
  ShieldCheck, 
  Dumbbell, 
  Waves, 
  Compass, 
  Sparkles, 
  Quote, 
  X, 
  MessageSquareHeart 
} from "lucide-react";

export default function AboutTabView() {
  const [selectedCurator, setSelectedCurator] = useState<TeamMember | null>(null);

  const facilities = [
    {
      title: "Rooms and Suites",
      icon: <BedDouble className="w-6 h-6 text-accent-gold" />,
      text: "Varied types of rooms, from standard to luxury suites, blending modern amenities with timeless elegance."
    },
    {
      title: "24-Hour Security",
      icon: <ShieldCheck className="w-6 h-6 text-accent-gold" />,
      text: "On-site security personnel and best surveillance. Secure storage for valuables ensures absolute peace of mind."
    },
    {
      title: "Fitness Center",
      icon: <Dumbbell className="w-6 h-6 text-accent-gold" />,
      text: "Equipped with state-of-the-art exercise machines and weights. Offering personalized wellness sessions upon request."
    },
    {
      title: "Swimming Pool",
      icon: <Waves className="w-6 h-6 text-accent-gold" />,
      text: "Indoor or outdoor pools for leisure or exercise. Experience serene relaxation by our climate-controlled waters."
    }
  ];

  return (
    <div className="space-y-0">
      
      {/* Heritage of Elegance Hero Banner Section */}
      <section className="relative h-[65vh] min-h-[480px] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center" 
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1542718610-a1d656d1884c?q=80&w=1200&auto=format&fit=crop')" }}
        >
          <div className="absolute inset-0 bg-black/55" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 md:px-8 text-center text-white space-y-4">
          <h1 className="font-serif text-3xl md:text-5xl font-bold tracking-normal animate-fade-in-up font-medium">
            Our Heritage of Elegance
          </h1>
          <div className="w-16 h-[1.5px] bg-accent-gold mx-auto my-6" />
          <p className="font-sans text-xs md:text-sm font-light uppercase tracking-[0.25em] text-accent-gold">
            Est. 1999
          </p>
          <p className="font-sans text-sm md:text-base max-w-2xl mx-auto text-white/80 leading-relaxed font-light">
            Rith's journey began in 1999 with a single vision: to redefine luxury through quiet sophistication and unparalleled personal service.
          </p>
        </div>
      </section>

      {/* World Class Amenities Section */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            
            {/* Left Col: Scenic Tall Hiker Matterhorn Image */}
            <div className="lg:col-span-5 relative">
              <div className="absolute -bottom-6 -left-6 w-36 h-36 border-b-2 border-l-2 border-accent-gold/25 hidden sm:block" />
              <img 
                src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=600&auto=format&fit=crop" 
                alt="Canadian mountains trail views" 
                className="w-full h-auto max-h-[550px] object-cover rounded shadow-2xl relative z-10"
              />
              <div className="absolute top-4 left-4 bg-white/95 px-5 py-3 rounded border border-surface-taupe shadow-md z-20">
                <p className="font-serif italic text-sm text-primary-brown">"A haven of tranquility"</p>
              </div>
            </div>

            {/* Right Col: Facilities Details */}
            <div className="lg:col-span-7 space-y-12 text-left">
              <div className="space-y-3">
                <span className="text-accent-gold font-sans text-xs uppercase tracking-[0.25em] font-semibold">
                  World Class Amenities
                </span>
                <h2 className="font-serif text-3xl md:text-4xl text-neutral-dark font-medium leading-tight">
                  Unrivaled Hotel Facilities
                </h2>
              </div>

              {/* Grid block */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                {facilities.map((fac, i) => (
                  <div key={i} className="space-y-3.5 p-1">
                    <div className="w-12 h-12 bg-white rounded flex items-center justify-center shadow-sm border border-surface-taupe flex-shrink-0">
                      {fac.icon}
                    </div>
                    <div className="space-y-1">
                      <h3 className="font-serif text-lg font-bold text-neutral-dark">
                        {fac.title}
                      </h3>
                      <p className="font-sans text-xs md:text-sm text-neutral-muted leading-relaxed">
                        {fac.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* Meet the Curators section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          
          <div className="text-center max-w-xl mx-auto mb-16 space-y-3">
            <span className="text-accent-gold font-sans text-xs uppercase tracking-[0.25em] font-semibold">
              The Curators
            </span>
            <h2 className="font-serif text-3xl md:text-4xl text-neutral-dark font-medium">
              Meet The Team
            </h2>
            <p className="font-sans text-sm text-neutral-muted font-light leading-relaxed">
              Our hospitality artisans coordinate every rhythm of your stay to assure flawless, customized serenity. Click on a curator to learn more.
            </p>
          </div>

          {/* Curators team cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {TEAM_MEMBERS.map((member) => (
              <div 
                key={member.id}
                onClick={() => setSelectedCurator(member)}
                className="group cursor-pointer bg-background rounded overflow-hidden border border-surface-taupe hover:shadow-xl transition-all duration-300 flex flex-col h-full text-left"
              >
                <div className="relative aspect-square overflow-hidden bg-surface-taupe">
                  <img 
                    src={member.image} 
                    alt={member.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {/* Subtle hover icon */}
                  <div className="absolute inset-0 bg-primary-brown/20 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-all">
                    <span className="bg-white/90 text-primary-brown text-xs uppercase tracking-widest font-bold px-4 py-2 shadow-md rounded">
                      View Philosophy
                    </span>
                  </div>
                </div>

                <div className="p-5 space-y-1 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-serif text-lg font-semibold text-neutral-dark group-hover:text-accent-gold transition-colors">
                      {member.name}
                    </h3>
                    <p className="text-xs uppercase tracking-wider text-accent-gold font-sans font-semibold">
                      {member.role}
                    </p>
                  </div>
                  <p className="text-xs text-neutral-muted leading-relaxed font-sans line-clamp-2 mt-2">
                    {member.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Curator Bio Popover dialog */}
      {selectedCurator && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-2xl max-w-xl w-full overflow-hidden animate-fade-in-up border border-surface-taupe text-left">
            
            {/* Image top header with avatar */}
            <div className="relative h-44 bg-surface-taupe overflow-hidden">
              <div className="absolute inset-0 bg-primary-brown/30" />
              <div className="absolute bottom-4 left-6 flex items-end gap-4 z-10 text-white">
                <img 
                  src={selectedCurator.image} 
                  alt={selectedCurator.name} 
                  className="w-20 h-20 rounded-full border-2 border-white object-cover shadow-md"
                />
                <div className="pb-1 bg-black/25 p-2 rounded backdrop-blur-xs">
                  <h4 className="font-serif text-lg font-bold text-white mb-0.5">{selectedCurator.name}</h4>
                  <p className="text-[10px] uppercase font-bold tracking-widest text-accent-gold">{selectedCurator.role}</p>
                </div>
              </div>
              <button 
                onClick={() => setSelectedCurator(null)}
                className="absolute top-4 right-4 bg-white/75 hover:bg-white text-neutral-muted hover:text-neutral-dark p-1.5 rounded-full transition-colors focus:outline-none"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Curator Philosophy & bio */}
            <div className="p-6 md:p-8 space-y-6">
              <div className="space-y-2">
                <h5 className="font-serif text-sm font-bold uppercase tracking-wider text-neutral-dark flex items-center gap-1.5">
                  <Compass className="w-4 h-4 text-accent-gold" /> Biography & Domain
                </h5>
                <p className="font-sans text-xs md:text-sm text-neutral-muted leading-relaxed">
                  {selectedCurator.bio}
                </p>
              </div>

              <div className="bg-background border border-surface-taupe rounded p-5 relative">
                <Quote className="absolute top-3 left-3 w-8 h-8 text-accent-gold/15" />
                <div className="pl-6 space-y-2.5">
                  <span className="text-[9px] uppercase tracking-widest text-accent-gold font-bold block">
                    Curator Philosophy
                  </span>
                  <p className="font-serif italic text-sm md:text-base text-neutral-dark leading-relaxed">
                    {selectedCurator.philosophy}
                  </p>
                </div>
              </div>

              <div className="pt-2">
                <button 
                  onClick={() => setSelectedCurator(null)}
                  className="w-full bg-accent-gold text-white font-sans text-xs uppercase tracking-widest font-bold py-3.5 rounded hover:bg-primary-brown transition-colors focus:outline-none text-center"
                >
                  Close Inquiry
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
