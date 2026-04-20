// ─── Types ────────────────────────────────────────────────────────────────────
export interface AirportModel {
  airPortCode: string
  cityName: string
}

// ─── Mock Data ────────────────────────────────────────────────────────────────
export const MOCK_AIRPORT_LIST: AirportModel[] = [
  { airPortCode: "BKK", cityName: "Bangkok" },
  { airPortCode: "CNX", cityName: "Chiang Mai" },
  { airPortCode: "HKT", cityName: "Phuket" },
  { airPortCode: "USM", cityName: "Koh Samui" },
  { airPortCode: "HDY", cityName: "Hat Yai" },
  { airPortCode: "NRT", cityName: "Tokyo Narita" },
  { airPortCode: "HND", cityName: "Tokyo Haneda" },
  { airPortCode: "SIN", cityName: "Singapore" },
  { airPortCode: "HKG", cityName: "Hong Kong" },
  { airPortCode: "LHR", cityName: "London Heathrow" },
  { airPortCode: "CDG", cityName: "Paris Charles de Gaulle" },
  { airPortCode: "FRA", cityName: "Frankfurt" },
  { airPortCode: "SYD", cityName: "Sydney" },
]