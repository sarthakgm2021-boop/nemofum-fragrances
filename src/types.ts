export interface Perfume {
  id: string;
  name: string;
  subtitle?: string;
  family: string;
  price: string;
  volume: string;
  description: string;
  image: string;
  topNotes: string[];
  heartNotes: string[];
  baseNotes: string[];
  rarity?: string;
  story?: string;
  aspects?: string[];
}

export interface Appointment {
  id: string;
  name: string;
  email: string;
  atelier: string;
  date: string;
  time: string;
  pax: number;
  notes?: string;
  createdAt: string;
}

export interface ScentProfile {
  name: string;
  family: string;
  description: string;
  notes: {
    top: string;
    heart: string;
    base: string;
  };
  pairing: string;
  quote: string;
  isFallback?: boolean;
}
