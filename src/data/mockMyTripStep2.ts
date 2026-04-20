// data/mockMyTripStep2.ts

export interface PassengerModel {
  identification_number:  string
  family_code:            string
  salutation_desc_global: string
  first_name_global:      string
  middle_name_global:     string
  last_name_global:       string
  birthdate:              string // "d/m/yyyy"
}

export interface FamilyCodeModel {
  code: string
  desc: string
}

export interface TicketRightsModel {
  familyName:     string
  familyCode?:    string
  interGrant:     string   // e.g. "4.0" — kept as string to match JSP output
  interUsed:      string
  interRemaining: string
  domGrant?:      string
  domUsed?:       string
  domRemaining?:  string
  expireDate?:    string   // "YYYY-MM-DD"
}

export interface CityAirport {
  airPortCode: string
  cityName:    string
}

export interface Step2UserProfile {
  contactName:           string
  phone:                 string
  functionDesc:          string
  email:                 string
  system:                string   // "ESTAFF" | "EXSTAFF" | "EXSQUARE"
  jobStatusCode:         string
  terminateDate:         string
  retirementDate:        string
  joinDate:              string
  canSalaryDeduct:       boolean
  isHiddenBusinessClass: boolean
}

/** R-type (Step2R): ticket rights grouped by year */
export interface Step2RData {
  formAction:    string
  partZone:      string
  ticketType:    string
  passengerList: PassengerModel[]
  familyCodes:   FamilyCodeModel[]
  cityAirports:  CityAirport[]
  rightsOfYears: string[]
  userProfile:   Step2UserProfile
  years:         string[]
  groupedData:   Record<string, {
    R1100:    TicketRightsModel[]
    R2100:    TicketRightsModel[]
    R2100MSP: TicketRightsModel[]
    ZED:      TicketRightsModel[]
  }>
}

/** Z-type (Step2Z): flat ticket rights */
export interface Step2ZData {
  formAction:    string
  partZone:      string
  ticketType:    string
  passengerList: PassengerModel[]
  familyCodes:   FamilyCodeModel[]
  cityAirports:  CityAirport[]
  rightsOfYears: string[]
  userProfile:   Step2UserProfile
  R1100:    TicketRightsModel[]
  R2100:    TicketRightsModel[]
  R2100MSP: TicketRightsModel[]
  ZED:      TicketRightsModel[]
}

export interface FlightResult {
  marketingCompany:     string
  flightIdentification: string
  departureLocation:    string
  arrivalLocation:      string
  departureDate:        string
  departureTime:        string
  arrivalDate:          string
  arrivalTime:          string
  flightDetails: {
    legDuration:    string
    typeOfAircraft: string
  }
  productClassDetail: {
    serviceClass:       string
    availabilityStatus: string
  }[]
}

// ─── Mock ─────────────────────────────────────────────────────────────────────

export const MOCK_FAMILY_CODES: FamilyCodeModel[] = [
  { code: "EMP",    desc: "Employee" },
  { code: "SPOUSE", desc: "Spouse" },
  { code: "C",      desc: "Child" },
  { code: "CD",     desc: "Child" },
  { code: "COM",    desc: "Companion" },
  { code: "FE",     desc: "Father" },
  { code: "ME",     desc: "Mother" },
]

export const MOCK_PASSENGERS: PassengerModel[] = [
  { identification_number: "1234567890001", family_code: "EMP",    salutation_desc_global: "MR",   first_name_global: "Natthakit", middle_name_global: "", last_name_global: "Romayasuwaroj", birthdate: "15/03/1990" },
  { identification_number: "1234567890002", family_code: "SPOUSE", salutation_desc_global: "MRS",  first_name_global: "Natnaree",  middle_name_global: "", last_name_global: "Vanaphuti",     birthdate: "20/06/1992" },
  { identification_number: "1234567890003", family_code: "C",      salutation_desc_global: "MSTR", first_name_global: "Nong",      middle_name_global: "", last_name_global: "Romayasuwaroj", birthdate: "10/01/2022" },
]

// ─── Airports — แยกตาม partZone ──────────────────────────────────────────────

/** DOM — สนามบินในประเทศไทยเท่านั้น */
const MOCK_AIRPORTS_DOM: CityAirport[] = [
  { airPortCode: "BKK", cityName: "Bangkok (Suvarnabhumi)" },
  { airPortCode: "DMK", cityName: "Bangkok (Don Mueang)" },
  { airPortCode: "CNX", cityName: "Chiang Mai" },
  { airPortCode: "CEI", cityName: "Chiang Rai" },
  { airPortCode: "HKT", cityName: "Phuket" },
  { airPortCode: "HHQ", cityName: "Hua Hin" },
  { airPortCode: "KKC", cityName: "Khon Kaen" },
  { airPortCode: "UTP", cityName: "Rayong (U-Tapao)" },
  { airPortCode: "NST", cityName: "Nakhon Si Thammarat" },
  { airPortCode: "HDY", cityName: "Hat Yai" },
  { airPortCode: "USM", cityName: "Koh Samui" },
  { airPortCode: "KBV", cityName: "Krabi" },
]

/** INTER — สนามบินต่างประเทศ (ไม่มีของไทย) */
const MOCK_AIRPORTS_INTER: CityAirport[] = [
  { airPortCode: "NRT", cityName: "Tokyo Narita" },
  { airPortCode: "HND", cityName: "Tokyo Haneda" },
  { airPortCode: "OSA", cityName: "Osaka" },
  { airPortCode: "SIN", cityName: "Singapore" },
  { airPortCode: "HKG", cityName: "Hong Kong" },
  { airPortCode: "KUL", cityName: "Kuala Lumpur" },
  { airPortCode: "CGK", cityName: "Jakarta" },
  { airPortCode: "ICN", cityName: "Seoul Incheon" },
  { airPortCode: "PEK", cityName: "Beijing" },
  { airPortCode: "PVG", cityName: "Shanghai" },
  { airPortCode: "LHR", cityName: "London Heathrow" },
  { airPortCode: "CDG", cityName: "Paris Charles de Gaulle" },
  { airPortCode: "FRA", cityName: "Frankfurt" },
  { airPortCode: "SYD", cityName: "Sydney" },
  { airPortCode: "LAX", cityName: "Los Angeles" },
]

const MOCK_PROFILE: Step2UserProfile = {
  contactName: "Natthakit Romayasuwaroj", phone: "0812345678",
  functionDesc: "Digital Technology", email: "natthakit.r@thaiairways.com",
  system: "ESTAFF", jobStatusCode: "Active",
  terminateDate: "", retirementDate: "", joinDate: "01/01/2010",
  canSalaryDeduct: true, isHiddenBusinessClass: false,
}

const R1100_ITEMS: TicketRightsModel[] = [
  { familyName: "Natthakit Romayasuwaroj", interGrant: "4.0", interUsed: "1.0", interRemaining: "3.0", expireDate: "2026-12-31" },
  { familyName: "Natnaree Vanaphuti",      interGrant: "4.0", interUsed: "0.0", interRemaining: "4.0", expireDate: "2026-12-31" },
]
const R2100_ITEMS: TicketRightsModel[] = [
  { familyName: "Natthakit Romayasuwaroj", interGrant: "1.0", interUsed: "0.0", interRemaining: "1.0", domGrant: "1.0", domUsed: "0.0", domRemaining: "1.0", expireDate: "2026-12-31" },
]
const ZED_ITEMS: TicketRightsModel[] = [
  { familyName: "Natthakit Romayasuwaroj", familyCode: "EMP", interGrant: "6.0", interUsed: "0.0", interRemaining: "6.0", expireDate: "2026-12-31" },
]

export const MOCK_STEP2_R_DATA: Step2RData = {
  formAction: "/HREST/ESTAFF/MyTrip/New/step2", partZone: "D", ticketType: "R2100",
  passengerList: MOCK_PASSENGERS, familyCodes: MOCK_FAMILY_CODES,
  cityAirports: MOCK_AIRPORTS_DOM, rightsOfYears: ["2026", "2025"],
  userProfile: MOCK_PROFILE, years: ["2026", "2025"],
  groupedData: {
    "2026": { R1100: R1100_ITEMS, R2100: R2100_ITEMS, R2100MSP: [], ZED: ZED_ITEMS },
    "2025": { R1100: R1100_ITEMS, R2100: [],           R2100MSP: [], ZED: [] },
  },
}

export const MOCK_STEP2_Z_DATA: Step2ZData = {
  formAction: "/HREST/ESTAFF/MyTrip/New/step2", partZone: "I", ticketType: "ZLR1",
  passengerList: MOCK_PASSENGERS, familyCodes: MOCK_FAMILY_CODES,
  cityAirports: MOCK_AIRPORTS_INTER, rightsOfYears: ["2026"],
  userProfile: { ...MOCK_PROFILE, isHiddenBusinessClass: false },
  R1100: R1100_ITEMS, R2100: R2100_ITEMS, R2100MSP: [], ZED: ZED_ITEMS,
}