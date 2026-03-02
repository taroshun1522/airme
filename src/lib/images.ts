import type { TransportMode } from "./types";

// Demo images from Unsplash (free, no API key needed)
// Using source.unsplash.com for direct image URLs

export const locationImages: Record<string, string> = {
  // Tokyo hotels
  "aoyama-grand":
    "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&q=80",
  "aman-tokyo":
    "https://images.unsplash.com/photo-1542051841857-5f90071e7989?w=800&q=80",
  "imperial-hotel":
    "https://images.unsplash.com/photo-1480796927426-f609979314bd?w=800&q=80",

  // Tokyo infrastructure
  "tokyo-heliport":
    "https://images.unsplash.com/photo-1474302770737-173ee21bab63?w=800&q=80",
  "shibaura-heliport":
    "https://images.unsplash.com/photo-1474302770737-173ee21bab63?w=800&q=80",
  haneda:
    "https://images.unsplash.com/photo-1436491865332-7a61a109db05?w=800&q=80",
  narita:
    "https://images.unsplash.com/photo-1436491865332-7a61a109db05?w=800&q=80",
  "tokyo-station":
    "https://images.unsplash.com/photo-1513407030348-c983a97b98d8?w=800&q=80",

  // Tokyo landmarks
  "meiji-shrine":
    "https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=800&q=80",
  "tokyo-skytree":
    "https://images.unsplash.com/photo-1536098561742-ca998e48cbcc?w=800&q=80",

  // Hakuba
  "hakuba-ski":
    "https://images.unsplash.com/photo-1551524559-8af4e6624178?w=800&q=80",
  "hakuba-heliport":
    "https://images.unsplash.com/photo-1486870591958-9b9d0d1dda99?w=800&q=80",

  // Kyoto
  "ritz-kyoto":
    "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800&q=80",
  "four-seasons-kyoto":
    "https://images.unsplash.com/photo-1545569341-9eb8b30979d9?w=800&q=80",
  kinkakuji:
    "https://images.unsplash.com/photo-1478436127897-769e1b3f0f36?w=800&q=80",
  "kyoto-heliport":
    "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800&q=80",
  "kansai-airport":
    "https://images.unsplash.com/photo-1436491865332-7a61a109db05?w=800&q=80",
  "kyoto-station":
    "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800&q=80",

  // Osaka
  "st-regis-osaka":
    "https://images.unsplash.com/photo-1590559899731-a382839e5549?w=800&q=80",
  "osaka-station":
    "https://images.unsplash.com/photo-1590559899731-a382839e5549?w=800&q=80",
  "itami-airport":
    "https://images.unsplash.com/photo-1436491865332-7a61a109db05?w=800&q=80",
  "osaka-heliport":
    "https://images.unsplash.com/photo-1590559899731-a382839e5549?w=800&q=80",
  "osaka-castle":
    "https://images.unsplash.com/photo-1589452271712-64b8a66c3929?w=800&q=80",
};

export const transportImages: Record<TransportMode, string> = {
  hired_car:
    "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=600&q=80",
  helicopter:
    "https://images.unsplash.com/photo-1534790566855-4cb788d389ec?w=600&q=80",
  private_jet:
    "https://images.unsplash.com/photo-1540962351504-03099e0a754b?w=600&q=80",
};

// Journey highlight images for the concierge view
export const journeyHighlights: Record<
  string,
  { image: string; title: string; description: string }[]
> = {
  "hakuba-ski": [
    {
      image:
        "https://images.unsplash.com/photo-1551524559-8af4e6624178?w=600&q=80",
      title: "World-Class Powder",
      description: "Fresh powder awaits in the Japanese Alps",
    },
    {
      image:
        "https://images.unsplash.com/photo-1486870591958-9b9d0d1dda99?w=600&q=80",
      title: "Aerial Views",
      description: "Breathtaking mountain scenery from your helicopter",
    },
    {
      image:
        "https://images.unsplash.com/photo-1520443240718-fce21bb4bc0b?w=600&q=80",
      title: "Alpine Luxury",
      description: "Premium lodge experience after a day on the slopes",
    },
  ],
  kinkakuji: [
    {
      image:
        "https://images.unsplash.com/photo-1478436127897-769e1b3f0f36?w=600&q=80",
      title: "Golden Pavilion",
      description: "UNESCO World Heritage zen temple in gold",
    },
    {
      image:
        "https://images.unsplash.com/photo-1545569341-9eb8b30979d9?w=600&q=80",
      title: "Ancient Kyoto",
      description: "1,200 years of history and culture await",
    },
    {
      image:
        "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=600&q=80",
      title: "Traditional Beauty",
      description: "Bamboo groves, tea houses, and serene gardens",
    },
  ],
};

export function getLocationImage(id: string): string | undefined {
  return locationImages[id];
}

export function getTransportImage(mode: TransportMode): string {
  return transportImages[mode];
}

export function getJourneyHighlights(
  destinationId: string
): { image: string; title: string; description: string }[] {
  return (
    journeyHighlights[destinationId] ?? [
      {
        image:
          locationImages[destinationId] ??
          "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=600&q=80",
        title: "Your Destination",
        description: "An unforgettable experience awaits",
      },
    ]
  );
}
