export interface PlannerInput {
  prompt: string;
  origin: string;
  destination: string;
  startDate: string;
  endDate: string;
  travelers: number;
  budgetUSD?: number;
  preferences: string[];
}

export interface PlannerOutput {
  origin: string;
  destination: string;
  startDate: string;
  endDate: string;
  travelers: number;
  budgetUSD?: number;
  preferences: string[];
}

export interface FlightOption {
  id: string;
  airline: string;
  flightNumber: string;
  priceUSD: number;
  priceDisplay: string;
  departureCode: string;
  departureTime: string;
  departureDisplay: string;
  arrivalCode: string;
  arrivalTime: string;
  arrivalDisplay: string;
  totalDurationMinutes: number;
  totalDurationDisplay: string;
  stopsCount: number;
  layovers: string[];
  bookingToken?: string;
  oftenDelayed: boolean;
  score: number;
  tags: string[];
}

export interface FlightOutput {
  status: 'ok' | 'error';
  route: {
    originQuery: string;
    destinationQuery: string;
    originAirportCode: string;
    destinationAirportCode: string;
    travelDate: string;
  };
  recommendation: string;
  priceContext: {
    currentLevel: string;
    typicalRange: string;
  };
  options: FlightOption[];
  errors: string[];
}

export interface HotelOption {
  id: string;
  name: string;
  pricePerNightUSD: number;
  pricePerNightDisplay: string;
  totalPriceUSD: number;
  totalPriceDisplay: string;
  rating: number;
  reviewCount: number;
  hotelClass: string;
  amenities: string[];
  description: string;
  imageUrl: string;
  bookingLink: string;
  checkInDate: string;
  checkOutDate: string;
  score: number;
  tags: string[];
}

export interface HotelOutput {
  status: 'ok' | 'error';
  location: {
    query: string;
    resolvedCity: string;
    checkInDate: string;
    checkOutDate: string;
    travelers: number;
  };
  recommendation: string;
  options: HotelOption[];
  errors: string[];
}

export interface Activity {
  time: string;
  name: string;
  category: string;
  description: string;
  durationHours: number;
  estimatedCostUSD: number;
  tags: string[];
}

export interface ItineraryDay {
  day: number;
  date: string;
  theme: string;
  activities: Activity[];
  note?: string;
}

export interface ItineraryOutput {
  destination: string;
  totalDays: number;
  days: ItineraryDay[];
  generalTips: string[];
}

export interface TripPlanResponse {
  planner: PlannerOutput;
  flight: FlightOutput;
  hotel: HotelOutput;
  itinerary: ItineraryOutput;
}
