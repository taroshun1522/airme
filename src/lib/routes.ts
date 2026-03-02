import type { Route, MultiModalRoute, RouteSegment } from "./types";
import { getLocation } from "./locations";

// ─── Seed Route Data ───────────────────────────────────────────
// Pre-defined route segments between key locations.
// In production these would come from a database.

export const seedRoutes: Route[] = [
  // ── Tokyo: Hotel → Heliport (hired car) ──
  {
    id: "r-aman-shibaura-car",
    fromId: "aman-tokyo",
    toId: "shibaura-heliport",
    mode: "hired_car",
    durationMinutes: 20,
    priceJpy: 18000,
    distanceKm: 8,
    available: true,
  },
  {
    id: "r-imperial-shibaura-car",
    fromId: "imperial-hotel",
    toId: "shibaura-heliport",
    mode: "hired_car",
    durationMinutes: 15,
    priceJpy: 15000,
    distanceKm: 5,
    available: true,
  },
  {
    id: "r-aoyama-shibaura-car",
    fromId: "aoyama-grand",
    toId: "shibaura-heliport",
    mode: "hired_car",
    durationMinutes: 25,
    priceJpy: 20000,
    distanceKm: 10,
    available: true,
  },
  {
    id: "r-aman-tokyo-heli-car",
    fromId: "aman-tokyo",
    toId: "tokyo-heliport",
    mode: "hired_car",
    durationMinutes: 25,
    priceJpy: 20000,
    distanceKm: 10,
    available: true,
  },
  {
    id: "r-imperial-tokyo-heli-car",
    fromId: "imperial-hotel",
    toId: "tokyo-heliport",
    mode: "hired_car",
    durationMinutes: 20,
    priceJpy: 18000,
    distanceKm: 8,
    available: true,
  },
  {
    id: "r-aoyama-tokyo-heli-car",
    fromId: "aoyama-grand",
    toId: "tokyo-heliport",
    mode: "hired_car",
    durationMinutes: 30,
    priceJpy: 22000,
    distanceKm: 12,
    available: true,
  },
  // Hotel → Haneda (hired car)
  {
    id: "r-aman-haneda-car",
    fromId: "aman-tokyo",
    toId: "haneda",
    mode: "hired_car",
    durationMinutes: 40,
    priceJpy: 35000,
    distanceKm: 20,
    available: true,
  },
  {
    id: "r-imperial-haneda-car",
    fromId: "imperial-hotel",
    toId: "haneda",
    mode: "hired_car",
    durationMinutes: 35,
    priceJpy: 30000,
    distanceKm: 18,
    available: true,
  },
  {
    id: "r-aoyama-haneda-car",
    fromId: "aoyama-grand",
    toId: "haneda",
    mode: "hired_car",
    durationMinutes: 45,
    priceJpy: 38000,
    distanceKm: 22,
    available: true,
  },

  // ── Helicopter: Tokyo → Hakuba ──
  {
    id: "r-shibaura-hakuba-heli",
    fromId: "shibaura-heliport",
    toId: "hakuba-heliport",
    mode: "helicopter",
    durationMinutes: 65,
    priceJpy: 780000,
    distanceKm: 220,
    available: true,
  },
  {
    id: "r-tokyo-heli-hakuba-heli",
    fromId: "tokyo-heliport",
    toId: "hakuba-heliport",
    mode: "helicopter",
    durationMinutes: 60,
    priceJpy: 750000,
    distanceKm: 215,
    available: true,
  },

  // ── Helicopter: Tokyo → Kyoto ──
  {
    id: "r-shibaura-kyoto-heli",
    fromId: "shibaura-heliport",
    toId: "kyoto-heliport",
    mode: "helicopter",
    durationMinutes: 120,
    priceJpy: 1800000,
    distanceKm: 380,
    available: true,
  },
  {
    id: "r-tokyo-heli-kyoto-heli",
    fromId: "tokyo-heliport",
    toId: "kyoto-heliport",
    mode: "helicopter",
    durationMinutes: 115,
    priceJpy: 1750000,
    distanceKm: 375,
    available: true,
  },

  // ── Helicopter: Tokyo → Osaka ──
  {
    id: "r-shibaura-osaka-heli",
    fromId: "shibaura-heliport",
    toId: "osaka-heliport",
    mode: "helicopter",
    durationMinutes: 130,
    priceJpy: 1900000,
    distanceKm: 400,
    available: true,
  },

  // ── Private Jet: Haneda → Kansai ──
  {
    id: "r-haneda-kansai-jet",
    fromId: "haneda",
    toId: "kansai-airport",
    mode: "private_jet",
    durationMinutes: 70,
    priceJpy: 2500000,
    distanceKm: 500,
    available: true,
  },
  // ── Private Jet: Haneda → Itami ──
  {
    id: "r-haneda-itami-jet",
    fromId: "haneda",
    toId: "itami-airport",
    mode: "private_jet",
    durationMinutes: 65,
    priceJpy: 2300000,
    distanceKm: 450,
    available: true,
  },

  // ── Hakuba: Heliport → Ski Resort (hired car) ──
  {
    id: "r-hakuba-heli-ski-car",
    fromId: "hakuba-heliport",
    toId: "hakuba-ski",
    mode: "hired_car",
    durationMinutes: 10,
    priceJpy: 8000,
    distanceKm: 4,
    available: true,
  },

  // ── Kyoto: Heliport → Hotels/Landmarks (hired car) ──
  {
    id: "r-kyoto-heli-ritz-car",
    fromId: "kyoto-heliport",
    toId: "ritz-kyoto",
    mode: "hired_car",
    durationMinutes: 15,
    priceJpy: 12000,
    distanceKm: 5,
    available: true,
  },
  {
    id: "r-kyoto-heli-four-seasons-car",
    fromId: "kyoto-heliport",
    toId: "four-seasons-kyoto",
    mode: "hired_car",
    durationMinutes: 20,
    priceJpy: 15000,
    distanceKm: 7,
    available: true,
  },
  {
    id: "r-kyoto-heli-kinkakuji-car",
    fromId: "kyoto-heliport",
    toId: "kinkakuji",
    mode: "hired_car",
    durationMinutes: 25,
    priceJpy: 18000,
    distanceKm: 10,
    available: true,
  },
  // Kansai Airport → Kyoto destinations (hired car)
  {
    id: "r-kansai-ritz-car",
    fromId: "kansai-airport",
    toId: "ritz-kyoto",
    mode: "hired_car",
    durationMinutes: 90,
    priceJpy: 55000,
    distanceKm: 80,
    available: true,
  },
  {
    id: "r-kansai-kinkakuji-car",
    fromId: "kansai-airport",
    toId: "kinkakuji",
    mode: "hired_car",
    durationMinutes: 100,
    priceJpy: 60000,
    distanceKm: 90,
    available: true,
  },

  // ── Osaka: Heliport/Airport → Hotels/Landmarks (hired car) ──
  {
    id: "r-osaka-heli-stregis-car",
    fromId: "osaka-heliport",
    toId: "st-regis-osaka",
    mode: "hired_car",
    durationMinutes: 20,
    priceJpy: 15000,
    distanceKm: 8,
    available: true,
  },
  {
    id: "r-osaka-heli-castle-car",
    fromId: "osaka-heliport",
    toId: "osaka-castle",
    mode: "hired_car",
    durationMinutes: 25,
    priceJpy: 18000,
    distanceKm: 10,
    available: true,
  },
  {
    id: "r-itami-stregis-car",
    fromId: "itami-airport",
    toId: "st-regis-osaka",
    mode: "hired_car",
    durationMinutes: 35,
    priceJpy: 25000,
    distanceKm: 15,
    available: true,
  },
  {
    id: "r-itami-castle-car",
    fromId: "itami-airport",
    toId: "osaka-castle",
    mode: "hired_car",
    durationMinutes: 40,
    priceJpy: 28000,
    distanceKm: 18,
    available: true,
  },

  // ── Long-distance hired car (direct drives) ──
  {
    id: "r-aman-hakuba-car",
    fromId: "aman-tokyo",
    toId: "hakuba-ski",
    mode: "hired_car",
    durationMinutes: 260,
    priceJpy: 120000,
    distanceKm: 280,
    available: true,
  },
  {
    id: "r-imperial-hakuba-car",
    fromId: "imperial-hotel",
    toId: "hakuba-ski",
    mode: "hired_car",
    durationMinutes: 260,
    priceJpy: 120000,
    distanceKm: 280,
    available: true,
  },
  {
    id: "r-aoyama-hakuba-car",
    fromId: "aoyama-grand",
    toId: "hakuba-ski",
    mode: "hired_car",
    durationMinutes: 270,
    priceJpy: 125000,
    distanceKm: 285,
    available: true,
  },
  {
    id: "r-aman-ritz-kyoto-car",
    fromId: "aman-tokyo",
    toId: "ritz-kyoto",
    mode: "hired_car",
    durationMinutes: 330,
    priceJpy: 180000,
    distanceKm: 470,
    available: true,
  },
  {
    id: "r-aman-kinkakuji-car",
    fromId: "aman-tokyo",
    toId: "kinkakuji",
    mode: "hired_car",
    durationMinutes: 340,
    priceJpy: 185000,
    distanceKm: 480,
    available: true,
  },

  // ── Tokyo intra-city: Hotel → Landmarks (hired car) ──
  {
    id: "r-aman-meiji-car",
    fromId: "aman-tokyo",
    toId: "meiji-shrine",
    mode: "hired_car",
    durationMinutes: 15,
    priceJpy: 12000,
    distanceKm: 5,
    available: true,
  },
  {
    id: "r-aman-skytree-car",
    fromId: "aman-tokyo",
    toId: "tokyo-skytree",
    mode: "hired_car",
    durationMinutes: 25,
    priceJpy: 18000,
    distanceKm: 8,
    available: true,
  },
  {
    id: "r-imperial-meiji-car",
    fromId: "imperial-hotel",
    toId: "meiji-shrine",
    mode: "hired_car",
    durationMinutes: 15,
    priceJpy: 12000,
    distanceKm: 4,
    available: true,
  },
  {
    id: "r-imperial-skytree-car",
    fromId: "imperial-hotel",
    toId: "tokyo-skytree",
    mode: "hired_car",
    durationMinutes: 20,
    priceJpy: 15000,
    distanceKm: 7,
    available: true,
  },
  {
    id: "r-aoyama-meiji-car",
    fromId: "aoyama-grand",
    toId: "meiji-shrine",
    mode: "hired_car",
    durationMinutes: 10,
    priceJpy: 8000,
    distanceKm: 2,
    available: true,
  },
];

// ─── Route Graph ────────────────────────────────────────────────

type AdjMap = Map<string, Route[]>;

function buildAdjacencyMap(routes: Route[]): AdjMap {
  const map: AdjMap = new Map();
  for (const route of routes) {
    if (!route.available) continue;
    const existing = map.get(route.fromId) ?? [];
    existing.push(route);
    map.set(route.fromId, existing);
  }
  return map;
}

const adjacency = buildAdjacencyMap(seedRoutes);

// ─── BFS-based Multi-Modal Route Finder ──────────────────────

interface PathState {
  locationId: string;
  segments: RouteSegment[];
  totalDuration: number;
  totalPrice: number;
  visited: Set<string>;
}

export function findRoutes(
  originId: string,
  destinationId: string,
  maxSegments = 4
): MultiModalRoute[] {
  const results: MultiModalRoute[] = [];
  const queue: PathState[] = [
    {
      locationId: originId,
      segments: [],
      totalDuration: 0,
      totalPrice: 0,
      visited: new Set([originId]),
    },
  ];

  while (queue.length > 0) {
    const current = queue.shift()!;

    if (current.locationId === destinationId && current.segments.length > 0) {
      results.push(buildMultiModalRoute(current, results.length));
      continue;
    }

    if (current.segments.length >= maxSegments) continue;

    const outgoing = adjacency.get(current.locationId) ?? [];
    for (const route of outgoing) {
      if (current.visited.has(route.toId)) continue;

      const from = getLocation(route.fromId);
      const to = getLocation(route.toId);
      if (!from || !to) continue;

      const segment: RouteSegment = { route, from, to };
      const newVisited = new Set(current.visited);
      newVisited.add(route.toId);

      queue.push({
        locationId: route.toId,
        segments: [...current.segments, segment],
        totalDuration: current.totalDuration + route.durationMinutes,
        totalPrice: current.totalPrice + route.priceJpy,
        visited: newVisited,
      });
    }
  }

  return rankRoutes(results).slice(0, 5);
}

function buildMultiModalRoute(
  state: PathState,
  index: number
): MultiModalRoute {
  return {
    id: `route-${index}-${Date.now()}`,
    segments: state.segments,
    totalDurationMinutes: state.totalDuration,
    totalPriceJpy: state.totalPrice,
    score: 0,
    tag: "recommended",
  };
}

function rankRoutes(routes: MultiModalRoute[]): MultiModalRoute[] {
  if (routes.length === 0) return [];

  const minDuration = Math.min(...routes.map((r) => r.totalDurationMinutes));
  const maxDuration = Math.max(...routes.map((r) => r.totalDurationMinutes));
  const minPrice = Math.min(...routes.map((r) => r.totalPriceJpy));
  const maxPrice = Math.max(...routes.map((r) => r.totalPriceJpy));

  const durationRange = maxDuration - minDuration || 1;
  const priceRange = maxPrice - minPrice || 1;

  const scored = routes.map((route) => {
    const durationScore =
      1 - (route.totalDurationMinutes - minDuration) / durationRange;
    const priceScore = 1 - (route.totalPriceJpy - minPrice) / priceRange;
    const segmentPenalty = route.segments.length * 0.05;
    const score = durationScore * 0.4 + priceScore * 0.4 - segmentPenalty + 0.2;
    return { ...route, score };
  });

  scored.sort((a, b) => b.score - a.score);

  // Assign tags
  const fastest = scored.reduce((a, b) =>
    a.totalDurationMinutes < b.totalDurationMinutes ? a : b
  );
  const cheapest = scored.reduce((a, b) =>
    a.totalPriceJpy < b.totalPriceJpy ? a : b
  );

  return scored.map((route, i) => {
    let tag: MultiModalRoute["tag"] = "recommended";
    if (route.id === fastest.id) tag = "fastest";
    else if (route.id === cheapest.id) tag = "cheapest";
    if (i === 0 && tag !== "fastest" && tag !== "cheapest") tag = "recommended";
    return { ...route, tag };
  });
}
