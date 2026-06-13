export interface Room {
  id: string;
  name: string;
  price: number;
  size: number;
  capacity: number;
  image: string;
  shortDescription: string;
  longDescription: string;
  amenities: string[];
}

export interface Comment {
  id: string;
  name: string;
  text: string;
  date: string;
  rating?: number;
}

export interface BlogPost {
  id: string;
  title: string;
  category: string;
  snippet: string;
  image: string;
  author: string;
  readTime: string;
  date: string;
  tags: string[];
  content: string;
  comments: Comment[];
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  image: string;
  bio: string;
  philosophy: string;
}

export interface SpecialOffer {
  id: string;
  title: string;
  image: string;
  benefits: string[];
  price: number;
  startingLabel: string;
  category: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface Booking {
  id: string;
  roomName: string;
  price: number;
  checkIn: string;
  checkOut: string;
  guestsCount: string;
  addBreakfast: boolean;
  addSpa: boolean;
  addAirportTransfer: boolean;
  notes: string;
  totalCost: number;
  guestName: string;
  guestEmail: string;
  bookingCode: string;
  timestamp: string;
}
