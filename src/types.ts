export type Role = "Photographer" | "Videographer";

export interface Review {
  id: string;
  author: string;
  avatar: string;
  rating: number;
  event: string;
  text: string;
  date: string;
}

export interface Package {
  id: string;
  name: string;
  price: number;
  duration: string;
  includes: string[];
}

export interface Creator {
  id: string;
  name: string;
  handle: string;
  role: Role;
  location: string;
  distanceKm: number;
  avatar: string;
  cover: string;
  bio: string;
  styles: string[];
  rating: number;
  reviewCount: number;
  startingPrice: number;
  verified: boolean;
  supports4K: boolean;
  followers: number;
  portfolio: PortfolioItem[];
  equipment: Equipment[];
  reviews: Review[];
  packages: Package[];
}

export interface PortfolioItem {
  id: string;
  src: string;
  type: "photo" | "video";
  likes: number;
  caption: string;
}

export interface Equipment {
  category: string;
  name: string;
  spec: string;
}

export interface Filters {
  role: Role | "All";
  min4K: boolean;
  minRating: number;
  style: string | "All";
  location: string | "All";
  maxPrice: number;
}
