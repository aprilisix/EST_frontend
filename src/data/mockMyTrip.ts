// ─── Types ────────────────────────────────────────────────────────────────────
export interface AirportModel {
  airPortCode: string
  cityName: string
}

export interface Step1Flags {
  embargo:       boolean
  isShowR1100:   boolean
  isShowR2100:   boolean
  isShowR2100MSP: boolean
  isShowZLR1:    boolean
  isShowZLR2:    boolean
  isShowZHR2:    boolean
}

// ─── Mock ─────────────────────────────────────────────────────────────────────
export const MOCK_STEP1_FLAGS: Step1Flags = {
  embargo:        false,
  isShowR1100:    true,
  isShowR2100:    true,
  isShowR2100MSP: false,
  isShowZLR1:     true,
  isShowZLR2:     true,
  isShowZHR2:     true,
}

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
  { airPortCode: "SYD", cityName: "Sydney" },
]