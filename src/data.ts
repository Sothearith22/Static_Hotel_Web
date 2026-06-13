import { Room, BlogPost, TeamMember, SpecialOffer, FAQItem } from "./types";

export const CUSTOM_THEME = {
  accentGold: "#A68A64",
  onyx: "#222222",
  surfaceTaupe: "#F1EFED",
  background: "#fbf9f7",
  primaryBrown: "#705836",
};

export const INSTAGRAM_IMAGES = [
  {
    url: "https://lh3.googleusercontent.com/aida/AP1WRLs5SyBtx4gweyx_jUeSur35S6k-_RTkckea6ohBTQ-vggqSxmFHNe5dy9h-g_hVaU6I6mQcat8mPL22WxjeKaRsyTKVqsab3v3A8Pr7tVloug7YzTGNeFPl9O-PhuJXQyvBvIim4xvMbaw0eviMNF2-dl4fkfNZJSS5xRSbQgJ5sHHFtoCy5-PMYIP4nvF4UZGEPpNp-ZcFkfkuKsFlrG-Ziua1eOVzbmL0M6QBfSgHy1x9rE1xKiCSMTQ",
    handle: "@Rith",
    label: "Aesthetic Morning Workspace",
  },
  {
    url: "https://lh3.googleusercontent.com/aida/AP1WRLuriLGa1V9atv-dRrBpfqBiQTJDiSEXeBjHLve_gIqgwcdkHGRnqZx-jNexza6Bmn6KUXZuH9rY04U64omp6U4qqDcUsFYGZ47rqUQGSt3jlTSqOWN4Yh1OwiOVSfnaX1dJTJ0CxX_Lo-r3KIVQGx2zaWEF3wTQsk8uEcRMpL6oDvLUk9fErzSEGkzK15zXkHhekN7J7W6S-Oo0aUGSBq-3Dqxjgbj3X0jgy_XC_xyqhDWvRl5OpapmRgU",
    handle: "@Rith",
    label: "Resort Exterior Twilight Landscape",
  },
  {
    url: "https://lh3.googleusercontent.com/aida/AP1WRLsSkaYVG1Djm4CbVcaOEjy0-7dGJaU6suwVlV0-kTxrQsvTxURP41i5z2jf3kMnGRbN80LHoQk1ch84dsIOopu1j4wWmFxgXH2vgetpnu-wqsptwJpbLVvxQryStrLxAfmZOoAgugD7ZGkMhXXWBnc6UjMmCaLYkYSmhgciGPxAf-XHeEuaOgBh4xmICvbi53U6tnAZnIGdNvO5YK9UtbeXJEA8qKFzDgFI3Bqdk7LdFHIBExIwdODvwA",
    handle: "@Rith",
    label: "Artisanal Fine Gastronomy Plating",
  },
  {
    url: "https://lh3.googleusercontent.com/aida/AP1WRLsmz9IBK3c7iMll2cs4Y6JDIHlfKpRe8RXhedlmUZPoVHQw8xkq_liLaZi4chi3NOj7CSIucY3yi2CbnYbxQQvJM65pEU9cRa1nUIIAGFQlYz_cpR-a8Q2lfivHM001_fmCNJ5fVDz9IPH3mbrP5C6R2yhhise_2yVkNahq0LxK7kHsXKrDrGJ8dLZ3SCFL09HUdITwQPibGAAOmSpupeVQ6dQBG5usrKLINaBwOwuOPM24RzRg3tsWbQ",
    handle: "@Rith",
    label: "Infinite Mirror Deck Pool View",
  }
];

export const HERO_BG_IMAGE = "https://lh3.googleusercontent.com/aida/AP1WRLtlKW2qLUsHE4m5eGxNt37QO9Ep_xujbEARVXhYvyF8JU0fUtyw26IZ5Lu8AMl3qgL136AIq3k6CUg7t_Tbf7pO4aOly4IRM2xDSq0sFiPNnv4aQY_-MB7P2fwrWvG4LxuTtJmzLLcnboWvrQ-o2ynZKoF_QiqQWbO-dF0Z8IbN5zJrVyi8Dltl9eICc_4Ioy1CZ4ujSIpF2MAu_jNjIoNbHfsLPvXEY-hULCsJPjzu5n4LN4NoctC8AAk";

export const LOBBY_WELCOME_IMAGE = "https://lh3.googleusercontent.com/aida/AP1WRLtsj3Togc2lOizvykDI_X8_7h2reOi07PGGlPXBKXcDyf4my7f4V7OeqFlRQwhmQp1HmUscu79Rmvf8Xnvs2EndozyAbxtFctjBM8THGBhHj4cotmpOBgjl67Pl7ZolzNb1ywqgTZTq3kjVXHgOnEWTJPp2n9Kc8uQk2UpzPSFHhcYBIh6CYPGEm0oN4YVqHuleM-d7y7rPLz39z0G-pOYr7y4B1sLKpqlHjvfs45QYXFMoUOlGZ1uhSg";

export const ROOMS_DATA: Room[] = [
  {
    id: "ritz-carlton",
    name: "The Ritz-Carlton Suite",
    price: 100,
    size: 35,
    capacity: 2,
    image: "https://lh3.googleusercontent.com/aida/AP1WRLuxLO8hl6mljqjjCTgzpXPFlCbMnWbZgZj8eSvdSn6TqrALxVjM9VFSHB06h2PAYlOLA9E8LJWy-fDJ0tnIFylii1SVty3cFcXpKyM3DJWAEIykeHpq_yPUdECt1jXpY2nDHDhN23ExegADqJVTutIozyx9Hdi3PN1U_DrjWzhXB4RDvU1QVz9rY9VH8BhBTfoV51agpGapw58TMdKSW75BBZu7BjmtaHdak2kXN10pkI6anKLezu3STQ",
    shortDescription: "Our beautifully custom-designed guest suites offer gorgeous courtyard views, premium local toiletries, and handcrafted accents.",
    longDescription: "Escape to absolute tranquility in The Ritz-Carlton Suite. Every detail of this sanctuary has been meticulously crafted to induce relaxation. Bathed in gentle natural light, the space is grounded by soft cream drapes, natural timber flooring, and custom-styled high-thread-count cotton linens. Guests will enjoy personalized turn-down service, premium wellness kits, and an open terrace overview.",
    amenities: ["Signature Pillow Menu", "Bespoke Wellness Vanity Set", "Nespresso Zen Coffee System", "Rain Shower with Steam", "Ultra High-Speed Wi-Fi", "In-Room Safe Cabinet", "24/7 Butler Access"]
  },
  {
    id: "four-seasons",
    name: "Four Seasons Premium Room",
    price: 130,
    size: 42,
    capacity: 2,
    image: "https://lh3.googleusercontent.com/aida/AP1WRLsBwWENOhMsigIimZfeRp173tITLP2p_ScMmtKqiT2o9RNjlgmrW8s8jqWrZEimiNRfTKwRiAY39MV-F_cW-NeOFx47lJyNB95QV0ccZ5J1CgtNjXazydS2JpBC-o-EG7tRJrXCs4hr-4AJDHx3BESG0qN0Bb8M49Fjgl9Qy-Cd2qhrkg1a1sAjH3K3ujsqP8MoBBSW2G7C2SEaisEQxETZpCSndwsv-x17hz4AUvzHGZLSAjHI33g6Fw",
    shortDescription: "Designed for complete mental peace, pairing warm accents with premium thread-count linens and deep soaking marble tubs.",
    longDescription: "Breathe, disconnect, and indulge in our Four Seasons Premium Room. Styled with a classic organic color palette consisting of warm taupe, clay white, and soft gold. Features a king-sized premium mattress, dimmable architectural ambient panels, a fully interactive wellness concierge display, and standard multi-room temperature control.",
    amenities: ["Deep Marble Soaking Tub", "Intelligent Climate Controls", "Personal Yoga Mat & Mat Bag", "Artisanal Tea Selection", "Fresh Botanical Accents", "Bose Surround Sound System", "Premium Fleece Robes"]
  },
  {
    id: "waldorf-astoria",
    name: "Waldorf Astoria Executive",
    price: 120,
    size: 48,
    capacity: 3,
    image: "https://lh3.googleusercontent.com/aida/AP1WRLvUbF1tEQM6HPUmOHxWUAoqgCwQDT3pnmQ7Nh-8PjEJf6UMSoIdtAeiWBthTUAXyTSsN2-Jk-SsUvuwOdmwautKIG-hz9hRJ7_18EMllpNEwU5G_9fgfN5JiAJPkCFf5nkZD5NuHUvuvxL8OQiTIN3rF6QUyz17dSlxkDd_MU_HdKF67QmzdswV3e6hPIfLMqVv2ywEhxqPEjDRJ8tnnH2lsAVS0FR4RbfIFHrIgL9VmmJS9wjeNsg1g5s",
    shortDescription: "Elegant separated executive living and dining spaces, with bespoke designer furnishings and original contemporary art.",
    longDescription: "The absolute zenith of residential grandeur. The Waldorf Astoria Executive features separate, expertly balanced bedroom, living, and breakfast spaces. Featuring curated original artworks from local Canadian artists, deep hand-carved leather chairs, an antique cocktail cabinet, and scenic forest-side panoramic mountain windows.",
    amenities: ["Bespoke Dining and Living Area", "Premium Canadian Artwork", "Bose Smart Audio Bar", "In-Room Cocktail Lounge Setup", "Curated Library Shelf", "Dual-Sink Vanity Bathroom", "Private Valet Wardrobe"]
  }
];

export const SPECIAL_OFFERS: SpecialOffer[] = [
  {
    id: "family-fun",
    title: "Family Fun Package",
    image: "https://lh3.googleusercontent.com/aida/AP1WRLuN9VneMdlGynIdcIzA1ESGVvz8Ig84aNd2IMpEMMHmp2Mro47A1r0WbjkQp6Dzq0gx_FTSVE4skgO4cMmJY9BZQ5g_Xw5SPRoKeEmOkORuR6_ldetLT61BRuJGGRGaHSkzdwIedWnbWWySRX1dMArB1tES8Y8TCmdYqW7el6Bv9vJ2gjcxfMgy_9mx9idoWDz0zihZHx505K9nmOfLsPEsaAfXwsU2vASLkOjWiru_i17QG7FjQqF2jw",
    benefits: [
      "15% off on premium multi-room family suites",
      "Complimentary gourmet breakfast & meals for kids under 12",
      "All-access private park passes & guided nature hikes"
    ],
    price: 39,
    startingLabel: "Starting",
    category: "Family Experiences"
  },
  {
    id: "spa-retreat",
    title: "Spa & Wellness Retreat",
    image: "https://lh3.googleusercontent.com/aida/AP1WRLvzOPTgtSCn8nZg7C5dxXDakCKr0_v7ldVLFTpqkkZevQZTcHxX1WLTB-QFehmC2hpErOG8G6giEFMSormNLY35BpzH0XsbSGMu4D2GbF2p8oSI8rGNAbagte-GT83fubqJ5KMxZpxlubr1YVcpbbzYgt9MK_itR-RnnO4C2Cvs6v1MHg_XqYNUieyE8njU95oNCLaCQ-65kqjJLN0-RiFE0IbYH-NKY_7ivT9PdofiYwDiWGKw5KMediw",
    benefits: [
      "A minimum two-night stay in our signature premium room",
      "Daily 60-min personalized deep-tissue massage or facial",
      "Complimentary organic cold-pressed juices and healing bowls"
    ],
    price: 49,
    startingLabel: "Starting",
    category: "Wellness & Rejuvenation"
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "urban-oasis",
    title: "Urban Oasis Living",
    category: "Adventure Stays",
    snippet: "Live Elegantly in Our Contemporary Suite for Apartment. In today's ever-evolving business landscape, staying inspired and grounded requires spaces that are both sanctuary and workspace...",
    image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=600&auto=format&fit=crop",
    author: "Amin",
    readTime: "10 Min Read",
    date: "June 05, 2026",
    tags: ["Hotel Stay", "Guest Experience", "Travel Blog", "Luxury Resort"],
    content: `Live Elegantly in Our Contemporary Suite. In today's ever-evolving landscape, where travel, creation, and remote productivity merge, designing space is about establishing visual, tactile, and spiritual alignment.

At Rith, our architectural philosophy centers on creating a seamless dialogue between the expansive Canadian wilderness outside and the quiet, structured interiors inside. When you step into our suites, the immediate change in acoustic density and soft diffuse lighting prepares your cognitive state for immediate decompression.

Features include custom furniture with clean, ergonomic support, a curated array of local botanicals that naturally purify the air, and a minimalist writing desk crafted from reclaimed Canadian oak. Every morning brings a pristine mountain landscape, perfect to contemplate over pour-over local coffee before beginning a productive day or a deep nature exploration.`,
    comments: [
      { id: "c1", name: "Sarah Jenkins", text: "This place looks absolutely breathtaking! Definitely booking my next remote work week here.", date: "June 06, 2026" },
      { id: "c2", name: "Richard Miller", text: "The reclaimed Canadian oak desk looks so beautiful. Love the dedication to local sourcing.", date: "June 07, 2026" }
    ]
  },
  {
    id: "cozy-corner",
    title: "The Cozy Corner Suite",
    category: "Wellness & Relaxation",
    snippet: "Spacious One-Bedroom in Prime Location. Whether you're a seasoned entrepreneur or just starting out, the layout allows for peaceful reflection, healing rituals, and mindful decompression...",
    image: "https://lh3.googleusercontent.com/aida/AP1WRLsBwWENOhMsigIimZfeRp173tITLP2p_ScMmtKqiT2o9RNjlgmrW8s8jqWrZEimiNRfTKwRiAY39MV-F_cW-NeOFx47lJyNB95QV0ccZ5J1CgtNjXazydS2JpBC-o-EG7tRJrXCs4hr-4AJDHx3BESG0qN0Bb8M49Fjgl9Qy-Cd2qhrkg1a1sAjH3K3ujsqP8MoBBSW2G7C2SEaisEQxETZpCSndwsv-x17hz4AUvzHGZLSAjHI33g6Fw",
    author: "Mack",
    readTime: "12 Min Read",
    date: "May 28, 2026",
    tags: ["Wellness & Relaxation", "Hotel Review", "Hotel Guide", "Guest Experience"],
    content: `Wellness starts with deep rest. The Cozy Corner Suite is specifically designed for travelers looking to slow down their pace, find tranquility, and restore their biological rhythms.

Our custom mattress utilizes specialized memory-foam cooling technology designed in Scandinavia, encapsulated in organic bamboo fabrics that reduce skin friction. Next to the bed sits an acoustic sound shield and a custom aromatherapy vaporizer pre-stocked with native pine, cedarwood, and lavender oil.

The reading corner is framed with high-back merino chairs that cocoon your posture while you explore our physical curations of nature, architecture, and mindfulness literature. It is not just about sleeping—it's about waking up with clear eyes, balanced breathing, and unburdened intent.`,
    comments: [
      { id: "c3", name: "Yuki Tanaka", text: "The pine and cedarwood scent vaporizers are such a soothing touch! I had the deepest sleep.", date: "May 29, 2026" }
    ]
  },
  {
    id: "urban-chic",
    title: "Urban Chic Bedroom",
    category: "Cultural Stays",
    snippet: "Comfortable Room with En-Suite Bathroom. Discover how our rooms are designed to provide a restful retreat. Features include curated artwork, custom-made ceramic vanity dishes, and tactile organic wool...",
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=600&auto=format&fit=crop",
    author: "Rubel",
    readTime: "9 Min Read",
    date: "April 14, 2026",
    tags: ["Hotel Stay", "Hotel Guide", "Hotel Review"],
    content: `Art is the soul of human spaces. The Urban Chic Bedroom acts as an interactive canvas celebrating the vibrant craftsmanship of local artisan partners.

The suite integrates several tactile experiences: from custom clay vanity trays hand-spun by master ceramicists in Toronto, to thick organic wool throws woven on traditional loom machines in Prince Edward Island. The walls host curated canvas paintings showcasing mountain abstraction.

Through such partnerships, our rooms do not feel like clinical corporate chambers. They harbor a genuine residential pulse—a cozy warmth that welcomes curious minds who appreciate physical design, history, and craftsmanship.`,
    comments: []
  },
  {
    id: "stylish-city",
    title: "Stylish City Homes",
    category: "Historic Hotels",
    snippet: "Elegant Apartment with Private Terrace. Modern living meets timeless elegance in our latest collection of historical retreats. Experience spectacular high ceilings and custom vintage iron stoves...",
    image: "https://lh3.googleusercontent.com/aida/AP1WRLuxLO8hl6mljqjjCTgzpXPFlCbMnWbZgZj8eSvdSn6TqrALxVjM9VFSHB06h2PAYlOLA9E8LJWy-fDJ0tnIFylii1SVty3cFcXpKyM3DJWAEIykeHpq_yPUdECt1jXpY2nDHDhN23ExegADqJVTutIozyx9Hdi3PN1U_DrjWzhXB4RDvU1QVz9rY9VH8BhBTfoV51agpGapw58TMdKSW75BBZu7BjmtaHdak2kXN10pkI6anKLezu3STQ",
    author: "Ashiq",
    readTime: "11 Min Read",
    date: "March 19, 2026",
    tags: ["Guest Experience", "Hotel Guide", "Travel Blog"],
    content: `Bridging the heritage of previous eras with the ultimate updates of modern luxury has always been our core architectural passion.

The Stylish City Homes series focuses on our historic guest units. With soaring high ceilings, authentic exposed masonry walls, and fully renovated vintage soapstone stoves, these spaces embody the elegance of early 1900s craftsmanship. 

We pair these historic details with cutting-edge intelligent conveniences: subtle radiant floor heating systems, high-definition recessed projection panels, and smart curtains that adjust themselves automatically based on solar progression. It is a dialogue between legacy and tomorrow.`,
    comments: [
      { id: "c4", name: "David Vance", text: "Stunning mix of modern clean lines and cozy historic brick walls!", date: "March 20, 2026" }
    ]
  },
  {
    id: "pet-friendly",
    title: "Pet-Friendly Luxury",
    category: "Pet-Friendly Hotels",
    snippet: "Exploring without limits. Our pet-friendly hotels are equipped with customized luxury memory foam pet beds, organic nutrient-rich meals, and specialized forest walking routes...",
    image: "https://images.unsplash.com/photo-1541599540903-216a46ca1ad0?q=80&w=600&auto=format&fit=crop",
    author: "Elena",
    readTime: "8 Min Read",
    date: "February 12, 2026",
    tags: ["Guest Experience", "Hotel Stay", "Travel Blog"],
    content: `Luxury should involve all members of your family. At Rith, your animal companion receives the same rigorous standard of elegant hospitality as you do.

Our pet-friendly accommodations feature premium orthotic pet beds stuffed with organic shredded wool to protect their joints after trail hikes. A specialized canine culinary room service menu is available, prepared by our master in-house chefs using locally sourced Canadian salmon, sweet potatoes, and organic bone broths.

Additionally, our master concierge has drawn a collection of specialized forest and meadow trails designed specifically to provide sensory discovery and healthy runs for your loyal companions.`,
    comments: []
  }
];

export const CATEGORIES = [
  "All",
  "Adventure Stays",
  "Wellness & Relaxation",
  "Cultural Stays",
  "Historic Hotels",
  "Pet-Friendly Hotels"
];

export const ALL_TAGS = [
  "Hotel Stay",
  "Travel Blog",
  "Guest Experience",
  "Hotel Guide",
  "Hotel Review",
  "Wellness & Relaxation"
];

export const LATEST_POSTS_WIDGET = [
  {
    id: "urban-oasis",
    title: "Top 10 Reasons Guests Love Rith...",
    readTime: "10 Min Read",
    image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=150&auto=format&fit=crop"
  },
  {
    id: "cozy-corner",
    title: "The Future of Sustainable Luxury",
    readTime: "15 Min Read",
    image: "https://lh3.googleusercontent.com/aida/AP1WRLsBwWENOhMsigIimZfeRp173tITLP2p_ScMmtKqiT2o9RNjlgmrW8s8jqWrZEimiNRfTKwRiAY39MV-F_cW-NeOFx47lJyNB95QV0ccZ5J1CgtNjXazydS2JpBC-o-EG7tRJrXCs4hr-4AJDHx3BESG0qN0Bb8M49Fjgl9Qy-Cd2qhrkg1a1sAjH3K3ujsqP8MoBBSW2G7C2SEaisEQxETZpCSndwsv-x17hz4AUvzHGZLSAjHI33g6Fw"
  },
  {
    id: "stylish-city",
    title: "Hidden Gems in Modern Toronto",
    readTime: "8 Min Read",
    image: "https://lh3.googleusercontent.com/aida/AP1WRLuxLO8hl6mljqjjCTgzpXPFlCbMnWbZgZj8eSvdSn6TqrALxVjM9VFSHB06h2PAYlOLA9E8LJWy-fDJ0tnIFylii1SVty3cFcXpKyM3DJWAEIykeHpq_yPUdECt1jXpY2nDHDhN23ExegADqJVTutIozyx9Hdi3PN1U_DrjWzhXB4RDvU1QVz9rY9VH8BhBTfoV51agpGapw58TMdKSW75BBZu7BjmtaHdak2kXN10pkI6anKLezu3STQ"
  }
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "olivia",
    name: "Olivia Laurent",
    role: "Chief Interior Architect",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=400&auto=format&fit=crop",
    bio: "With over two decades spent detailing top retreats in France, Switzerland, and Canada, Olivia curates the physical space of Rith. She carefully balances the harsh beauty of cold elements with warm lighting structures.",
    philosophy: "\"True luxury resides in the details that you do not see, but immediately feel.\""
  },
  {
    id: "marcus",
    name: "Chef Marcus Vance",
    role: "Culinary Director & Executive Chef",
    image: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?q=80&w=400&auto=format&fit=crop",
    bio: "Marcus combines classic European French gastronomy methods with indigenous Canadian forest ingredients, creating custom farm-and-forage meals that nourish your spirit and senses.",
    philosophy: "\"Cuisine is an act of geographic celebration. Every dish should be a map of our terroir.\""
  },
  {
    id: "sophia",
    name: "Sophia Mercer",
    role: "Director of Wellness & Decompression",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400&auto=format&fit=crop",
    bio: "Sophia has a background in physiological health and cognitive science. She details our signature room sleep layouts, organic herbal blends, and custom hot-bath wellness therapy guides.",
    philosophy: "\"The quietest spaces in our external environment allow us to hear the softest voices in ourselves.\""
  },
  {
    id: "ethan",
    name: "Ethan Bennett",
    role: "Master Concierge & Cultural Curator",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop",
    bio: "Ethan provides the human pulse of Rith. He coordinates custom activities ranging from historical tours around Toronto's classic streets to helicopter transfers over pristine national forests.",
    philosophy: "\"Hospitality is not a job description; it is the art of predicting dreams and giving them shape.\""
  }
];

export const FREQUENT_QUESTIONS: FAQItem[] = [
  {
    id: "q1",
    question: "What are the standard check-in and check-out times?",
    answer: "Check-in begins at 3:00 PM, and checkout is by 11:00 AM. We offer flexible early arrivals and late departures based on availability. Please reach out to our Master Concierge team in advance to request adjusted hours.",
    category: "Arrival"
  },
  {
    id: "q2",
    question: "Is valet parking available on-site?",
    answer: "Yes, complimentary valet parking is provided for all residents and restaurant guests. Our valet team handles all vehicle types. EV charging stations (supporting both Tesla and standard ports) are also available on-site.",
    category: "Services"
  },
  {
    id: "q3",
    question: "Can you arrange custom airport transfers?",
    answer: "Certainly. Our private luxury chauffeur service can be coordinated at least 24 hours in advance to provide seamless transport to and from the international airport. Please select 'Airport Transfer' when completing your luxury booking.",
    category: "Services"
  },
  {
    id: "q4",
    question: "Do you accommodate dietary preferences in your dining rooms?",
    answer: "Absolutely. Chef Marcus and his culinary team specialize in customized gourmet meals. We offer complete menus for vegan, gluten-free, keto, and allergen-sensitive diets. Simply let your server know or add notes to your reservation.",
    category: "Dining"
  },
  {
    id: "q5",
    question: "What is your reservation cancellation policy?",
    answer: "For general suite reservations, cancellations can be made free of charge up to 72 hours before your scheduled arrival date. Inside the 72-hour window, standard room rates apply. Curated holiday experiences may hold specific policies.",
    category: "Booking"
  }
];
