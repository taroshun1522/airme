import { Location } from "./types";

export const locations: Location[] = [
  // === TOKYO ===
  {
    id: "aman-tokyo",
    name: "Aman Tokyo",
    nameJa: "アマン東京",
    category: "hotel",
    region: "tokyo",
    lat: 35.6852,
    lng: 139.7632,
    description: "Ultra-luxury hotel in Otemachi with panoramic city views",
  },
  {
    id: "imperial-hotel",
    name: "Imperial Hotel Tokyo",
    nameJa: "帝国ホテル東京",
    category: "hotel",
    region: "tokyo",
    lat: 35.6722,
    lng: 139.7583,
    description: "Iconic luxury hotel facing Hibiya Park since 1890",
  },
  {
    id: "aoyama-grand",
    name: "Aoyama Grand Hotel",
    nameJa: "青山グランドホテル",
    category: "hotel",
    region: "tokyo",
    lat: 35.6654,
    lng: 139.7107,
    description: "Stylish boutique hotel in the heart of Aoyama",
  },
  {
    id: "tokyo-heliport",
    name: "Tokyo Heliport",
    nameJa: "東京ヘリポート",
    category: "heliport",
    region: "tokyo",
    lat: 35.629,
    lng: 139.819,
    description: "Shin-Kiba heliport for private helicopter departures",
  },
  {
    id: "shibaura-heliport",
    name: "Shibaura Heliport",
    nameJa: "芝浦ヘリポート",
    category: "heliport",
    region: "tokyo",
    lat: 35.6398,
    lng: 139.7525,
    description: "Central Tokyo heliport near the waterfront",
  },
  {
    id: "haneda",
    name: "Haneda Airport",
    nameJa: "羽田空港",
    category: "airport",
    region: "tokyo",
    lat: 35.5494,
    lng: 139.7798,
    description: "Tokyo International Airport - Private jet terminal",
  },
  {
    id: "narita",
    name: "Narita Airport",
    nameJa: "成田空港",
    category: "airport",
    region: "tokyo",
    lat: 35.7647,
    lng: 140.3864,
    description: "International gateway with private aviation facilities",
  },
  {
    id: "tokyo-station",
    name: "Tokyo Station",
    nameJa: "東京駅",
    category: "station",
    region: "tokyo",
    lat: 35.6812,
    lng: 139.7671,
    description: "Central Tokyo railway hub with Shinkansen access",
  },
  {
    id: "meiji-shrine",
    name: "Meiji Shrine",
    nameJa: "明治神宮",
    category: "landmark",
    region: "tokyo",
    lat: 35.6764,
    lng: 139.6993,
    description: "Iconic Shinto shrine in a forested sanctuary",
  },
  {
    id: "tokyo-skytree",
    name: "Tokyo Skytree",
    nameJa: "東京スカイツリー",
    category: "landmark",
    region: "tokyo",
    lat: 35.7101,
    lng: 139.8107,
    description: "Iconic broadcasting tower with observation decks",
  },

  // === KYOTO ===
  {
    id: "ritz-kyoto",
    name: "The Ritz-Carlton Kyoto",
    nameJa: "ザ・リッツ・カールトン京都",
    category: "hotel",
    region: "kyoto",
    lat: 35.0116,
    lng: 135.7711,
    description: "Luxury riverside hotel blending tradition and modern elegance",
  },
  {
    id: "four-seasons-kyoto",
    name: "Four Seasons Hotel Kyoto",
    nameJa: "フォーシーズンズホテル京都",
    category: "hotel",
    region: "kyoto",
    lat: 34.9876,
    lng: 135.7726,
    description: "Exquisite hotel with an 800-year-old pond garden",
  },
  {
    id: "kinkakuji",
    name: "Kinkaku-ji (Golden Pavilion)",
    nameJa: "金閣寺",
    category: "landmark",
    region: "kyoto",
    lat: 35.0394,
    lng: 135.7292,
    description: "UNESCO World Heritage zen temple covered in gold leaf",
  },
  {
    id: "kyoto-heliport",
    name: "Kyoto Heliport",
    nameJa: "京都ヘリポート",
    category: "heliport",
    region: "kyoto",
    lat: 34.971,
    lng: 135.747,
    description: "Private helicopter landing facility near central Kyoto",
  },
  {
    id: "kansai-airport",
    name: "Kansai International Airport",
    nameJa: "関西国際空港",
    category: "airport",
    region: "kyoto",
    lat: 34.4347,
    lng: 135.244,
    description: "International airport serving Kyoto-Osaka-Kobe region",
  },
  {
    id: "kyoto-station",
    name: "Kyoto Station",
    nameJa: "京都駅",
    category: "station",
    region: "kyoto",
    lat: 34.9858,
    lng: 135.7588,
    description: "Major railway hub with Shinkansen to Tokyo in 2h15m",
  },

  // === HAKUBA ===
  {
    id: "hakuba-ski",
    name: "Hakuba Valley Ski Resort",
    nameJa: "白馬バレースキー場",
    category: "ski_resort",
    region: "hakuba",
    lat: 36.6983,
    lng: 137.8318,
    description: "World-class ski resort in the Japanese Alps",
  },
  {
    id: "hakuba-heliport",
    name: "Hakuba Heliport",
    nameJa: "白馬ヘリポート",
    category: "heliport",
    region: "hakuba",
    lat: 36.6925,
    lng: 137.8601,
    description: "Private heliport serving Hakuba Valley area",
  },

  // === OSAKA ===
  {
    id: "st-regis-osaka",
    name: "The St. Regis Osaka",
    nameJa: "セントレジスホテル大阪",
    category: "hotel",
    region: "osaka",
    lat: 34.6937,
    lng: 135.5006,
    description: "Ultra-luxury hotel in Midosuji with world-class dining",
  },
  {
    id: "osaka-station",
    name: "Osaka Station",
    nameJa: "大阪駅",
    category: "station",
    region: "osaka",
    lat: 34.7024,
    lng: 135.4959,
    description: "Central Osaka railway hub",
  },
  {
    id: "itami-airport",
    name: "Itami Airport",
    nameJa: "伊丹空港",
    category: "airport",
    region: "osaka",
    lat: 34.7855,
    lng: 135.4385,
    description: "Osaka International Airport for domestic and private flights",
  },
  {
    id: "osaka-heliport",
    name: "Osaka Heliport",
    nameJa: "大阪ヘリポート",
    category: "heliport",
    region: "osaka",
    lat: 34.6579,
    lng: 135.4321,
    description: "Private heliport in Osaka bay area",
  },
  {
    id: "osaka-castle",
    name: "Osaka Castle",
    nameJa: "大阪城",
    category: "landmark",
    region: "osaka",
    lat: 34.6873,
    lng: 135.5262,
    description: "Historic castle and one of Japan's most famous landmarks",
  },
];

export function getLocation(id: string): Location | undefined {
  return locations.find((l) => l.id === id);
}

export function searchLocations(query: string): Location[] {
  const q = query.toLowerCase().trim();
  if (!q) return [];
  return locations.filter(
    (l) =>
      l.name.toLowerCase().includes(q) ||
      l.nameJa.includes(q) ||
      l.region.includes(q) ||
      l.category.includes(q)
  );
}

export const popularDestinations = locations.filter((l) =>
  [
    "hakuba-ski",
    "kinkakuji",
    "ritz-kyoto",
    "aman-tokyo",
    "osaka-castle",
    "meiji-shrine",
  ].includes(l.id)
);
