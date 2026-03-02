export const SPRING_CONFIG = {
  gentle: { type: "spring" as const, stiffness: 120, damping: 20 },
  snappy: { type: "spring" as const, stiffness: 300, damping: 30 },
  bouncy: { type: "spring" as const, stiffness: 400, damping: 25 },
};

export const FADE_IN = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: SPRING_CONFIG.gentle,
};

export const STAGGER_CHILDREN = {
  animate: { transition: { staggerChildren: 0.08 } },
};

export const MAP_CONFIG = {
  center: [35.6762, 139.6503] as [number, number],
  zoom: 11,
  tileUrl:
    "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png",
  attribution:
    '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/">CARTO</a>',
};

export const TRANSPORT_CONFIG = {
  hired_car: {
    label: "Private Car",
    icon: "Car" as const,
    color: "#A0A0B0",
    dashArray: "4 8",
  },
  helicopter: {
    label: "Helicopter",
    icon: "Ship" as const, // will use a helicopter-like icon
    color: "#C6A55C",
    dashArray: "10 5",
  },
  private_jet: {
    label: "Private Jet",
    icon: "Plane" as const,
    color: "#D4B96E",
    dashArray: undefined,
  },
} as const;
