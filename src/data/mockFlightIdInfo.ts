// ─── Types ────────────────────────────────────────────────────────────────────

export interface PassengerModel {
  number:            string
  lastName:          string
  lastNameFormatted: string
  sector:            string
  cabin:             string   // "C" | "U" | "Y"
  ticketType:        string
  creationDate:      string   // DDMMYY → convert to YYMMDD
  yos:               string
  priority:          string
  status:            string   // "HK" | "HL" | "SA" | ...
  depDate:           string
  arrDate:           string
  depTime:           string   // "0725"
  arrTime:           string   // "0935"
}

export interface CabinModel {
  cabinCode:        string   // "C" | "U" | "Y" | "F"
  cabinCapacity:    string
  netAvailability:  string
}

export interface InvDataModel {
  route:                    string   // "BKKNRT"
  aircraftType:             string   // "B789"
  cap:                      string
  cabins:                   CabinModel[]
  scheduledDepartureDate:   string
  scheduledArrivalDate:     string
  scheduledDepartureTime:   string   // "2355"
  scheduledArrivalTime:     string   // "0745"
}

export interface FlightDataModel {
  carrier:          string
  flightNumber:     string
  departureDate:    string   // "15JAN26"
  totalPassengers:  string
  cabinCode:        string
  passengers:       PassengerModel[]
  lessThanHR:       PassengerModel[]   // booked < 12hr
  classCounts:      Record<string, number>
  totalAdults:      number
  totalInfants:     number
}

// ─── Helpers ──────────────────────────────────────────────────────────────────
export function formatCreationDate(creationDate: string): string {
  if (creationDate.length !== 6) return creationDate
  return creationDate.substring(4) + creationDate.substring(2, 4) + creationDate.substring(0, 2)
}

export function formatTime4(t: string): string {
  if (!t || t.length < 4) return t
  return `${t.substring(0, 2)}:${t.substring(2, 4)}`
}

export function getFlightTimeDisplay(
  passengers: PassengerModel[],
  invData: InvDataModel
): string {
  if (passengers.length > 0) {
    const p         = passengers[0]
    const depTime   = formatTime4(p.depTime)
    const arrTime   = formatTime4(p.arrTime)
    const isSameDay = p.depDate === p.arrDate
    const signal    = isSameDay ? "" : " +1"
    if (depTime && arrTime) return `${depTime} / ${arrTime}${signal}`
  }
  return `${invData.scheduledDepartureTime} / ${invData.scheduledArrivalTime}`
}

// ─── Mock Data ────────────────────────────────────────────────────────────────
export const MOCK_FLIGHT_DATA_1: FlightDataModel = {
  carrier: "TG", flightNumber: "TG676",
  departureDate: "15JAN26",
  totalPassengers: "4", cabinCode: "Y",
  passengers: [
    {
      number: "1", lastName: "ROMAYASUWAROJ", lastNameFormatted: "ROMAYASUWAROJ/N MR",
      sector: "BKKNRT", cabin: "C", ticketType: "R2100",
      creationDate: "150126", yos: "260115", priority: "1",
      status: "HK", depDate: "2026-01-15", arrDate: "2026-01-16",
      depTime: "2355", arrTime: "0745",
    },
    {
      number: "2", lastName: "VANAPHUTI", lastNameFormatted: "VANAPHUTI/N MRS",
      sector: "BKKNRT", cabin: "U", ticketType: "R2100",
      creationDate: "150126", yos: "260115", priority: "2",
      status: "HK", depDate: "2026-01-15", arrDate: "2026-01-16",
      depTime: "2355", arrTime: "0745",
    },
    {
      number: "3", lastName: "ROMAYASUWAROJ", lastNameFormatted: "ROMAYASUWAROJ/S MSTR",
      sector: "BKKNRT", cabin: "Y", ticketType: "R2100",
      creationDate: "150126", yos: "260115", priority: "3",
      status: "HL", depDate: "2026-01-15", arrDate: "2026-01-16",
      depTime: "2355", arrTime: "0745",
    },
  ],
  lessThanHR: [
    {
      number: "4", lastName: "TESTPAX", lastNameFormatted: "TESTPAX/A MR",
      sector: "BKKNRT", cabin: "Y", ticketType: "ZLR1",
      creationDate: "150126", yos: "260115", priority: "4",
      status: "SA", depDate: "2026-01-15", arrDate: "2026-01-16",
      depTime: "2355", arrTime: "0745",
    },
  ],
  classCounts: { C: 1, U: 1, Y: 1 },
  totalAdults: 3, totalInfants: 0,
}

export const MOCK_INV_DATA_1: InvDataModel = {
  route: "BKKNRT", aircraftType: "B789", cap: "301",
  cabins: [
    { cabinCode: "C", cabinCapacity: "30",  netAvailability: "5"  },
    { cabinCode: "U", cabinCapacity: "24",  netAvailability: "12" },
    { cabinCode: "Y", cabinCapacity: "247", netAvailability: "89" },
  ],
  scheduledDepartureDate: "2026-01-15",
  scheduledArrivalDate:   "2026-01-16",
  scheduledDepartureTime: "2355",
  scheduledArrivalTime:   "0745",
}

// Roundtrip mock (flight 2)
export const MOCK_FLIGHT_DATA_2: FlightDataModel = {
  carrier: "TG", flightNumber: "TG677",
  departureDate: "22JAN26",
  totalPassengers: "2", cabinCode: "Y",
  passengers: [
    {
      number: "1", lastName: "ROMAYASUWAROJ", lastNameFormatted: "ROMAYASUWAROJ/N MR",
      sector: "NRTBKK", cabin: "Y", ticketType: "R2100",
      creationDate: "220126", yos: "260122", priority: "1",
      status: "HK", depDate: "2026-01-22", arrDate: "2026-01-22",
      depTime: "1105", arrTime: "1545",
    },
  ],
  lessThanHR: [],
  classCounts: { Y: 1 },
  totalAdults: 1, totalInfants: 0,
}

export const MOCK_INV_DATA_2: InvDataModel = {
  route: "NRTBKK", aircraftType: "B789", cap: "301",
  cabins: [
    { cabinCode: "C", cabinCapacity: "30",  netAvailability: "8"  },
    { cabinCode: "Y", cabinCapacity: "247", netAvailability: "120" },
  ],
  scheduledDepartureDate: "2026-01-22",
  scheduledArrivalDate:   "2026-01-22",
  scheduledDepartureTime: "1105",
  scheduledArrivalTime:   "1545",
}