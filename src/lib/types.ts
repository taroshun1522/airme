export type LocationCategory =
  | "hotel"
  | "heliport"
  | "airport"
  | "landmark"
  | "ski_resort"
  | "station";

export type Region = "tokyo" | "kyoto" | "hakuba" | "osaka";

export interface Location {
  id: string;
  name: string;
  nameJa: string;
  category: LocationCategory;
  region: Region;
  lat: number;
  lng: number;
  description: string;
}

export type TransportMode = "hired_car" | "helicopter" | "private_jet";

export interface Route {
  id: string;
  fromId: string;
  toId: string;
  mode: TransportMode;
  durationMinutes: number;
  priceJpy: number;
  distanceKm: number;
  available: boolean;
}

export interface RouteSegment {
  route: Route;
  from: Location;
  to: Location;
}

export interface MultiModalRoute {
  id: string;
  segments: RouteSegment[];
  totalDurationMinutes: number;
  totalPriceJpy: number;
  score: number;
  tag: "fastest" | "cheapest" | "recommended";
}

export interface BookingState {
  origin: Location | null;
  destination: Location | null;
  date: string | null;
  selectedRoute: MultiModalRoute | null;
  passengerCount: number;
}

export type BookingAction =
  | { type: "SET_ORIGIN"; payload: Location }
  | { type: "SET_DESTINATION"; payload: Location }
  | { type: "SET_DATE"; payload: string }
  | { type: "SET_ROUTE"; payload: MultiModalRoute }
  | { type: "SET_PASSENGERS"; payload: number }
  | { type: "RESET" };
