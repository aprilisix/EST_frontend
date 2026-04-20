// ─── Types ────────────────────────────────────────────────────────────────────
export interface CityAirPortModel {
  airPortCode: string
  cityName:    string
}

export interface ProductClassDetail {
  serviceClass:        string
  availabilityStatus:  string
}

export interface FlightInfoModel {
  marketingCompany:    string
  flightIdentification: string
  departureLocation:   string
  arrivalLocation:     string
  departureDate:       string   // "2026-01-15"
  departureTime:       string   // "07:25:00"
  arrivalDate:         string
  arrivalTime:         string
  flightDetails: {
    legDuration:     string    // "0235" = 2hr 35min
    typeOfAircraft:  string
  }
  productClassDetail: ProductClassDetail[]
}

// ─── Helpers ──────────────────────────────────────────────────────────────────
export function formatSeatList(detail: ProductClassDetail[]): string {
  const excluded = ["O", "I", "G", "X", "F", "A", "P"]
  return detail
    .filter((d) => !excluded.includes(d.serviceClass.charAt(0)))
    .map((d) => `${d.serviceClass}${d.availabilityStatus}`)
    .join(", ")
}

export function formatDuration(legDuration: string): string {
  const hr  = parseInt(legDuration.substring(0, 2), 10)
  const min = parseInt(legDuration.substring(2, 4), 10)
  return `${hr} hrs ${min} mins`
}

export function formatTime(dateStr: string, timeStr: string): string {
  const dt = new Date(`${dateStr}T${timeStr}`)
  return dt.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hour12: false })
}

// ─── Mock Data ────────────────────────────────────────────────────────────────
export const MOCK_AIRPORTS: CityAirPortModel[] = [
  { airPortCode: "BKK", cityName: "Bangkok" },
  { airPortCode: "NRT", cityName: "Tokyo Narita" },
  { airPortCode: "HKG", cityName: "Hong Kong" },
  { airPortCode: "SIN", cityName: "Singapore" },
  { airPortCode: "LHR", cityName: "London Heathrow" },
  { airPortCode: "CDG", cityName: "Paris Charles de Gaulle" },
  { airPortCode: "CNX", cityName: "Chiang Mai" },
  { airPortCode: "HKT", cityName: "Phuket" },
]

export const MOCK_FLIGHTS: FlightInfoModel[] = [
  {
    marketingCompany: "TG", flightIdentification: "676",
    departureLocation: "BKK", arrivalLocation: "NRT",
    departureDate: "2026-01-15", departureTime: "23:55:00",
    arrivalDate: "2026-01-16",   arrivalTime: "07:45:00",
    flightDetails: { legDuration: "0650", typeOfAircraft: "B789" },
    productClassDetail: [
      { serviceClass: "C", availabilityStatus: "9" },
      { serviceClass: "R", availabilityStatus: "4" },
      { serviceClass: "Y", availabilityStatus: "9" },
      { serviceClass: "N", availabilityStatus: "2" },
    ],
  },
  {
    marketingCompany: "TG", flightIdentification: "678",
    departureLocation: "BKK", arrivalLocation: "NRT",
    departureDate: "2026-01-15", departureTime: "09:00:00",
    arrivalDate: "2026-01-15",   arrivalTime: "17:10:00",
    flightDetails: { legDuration: "0610", typeOfAircraft: "A380" },
    productClassDetail: [
      { serviceClass: "C", availabilityStatus: "RL" },
      { serviceClass: "R", availabilityStatus: "1" },
      { serviceClass: "Y", availabilityStatus: "9" },
      { serviceClass: "N", availabilityStatus: "9" },
    ],
  },
]