// ─── Ticket Requisition mock data ─────────────────────────────────────────────

// Ticket types available for requisition
export type TicketTypeOption = { value: string; label: string }

export const TICKET_TYPE_OPTIONS: TicketTypeOption[] = [
  { value: "R1100",    label: "R1 100%" },
  { value: "R2100",    label: "R2 100%" },
  { value: "ZLR1",     label: "ZLR1" },
  { value: "ZLR1C",    label: "ZLR1C" },
  { value: "ZLR2",     label: "ZLR2" },
  { value: "ZHR2",     label: "ZHR2" },
]

// Payment types — M1-M4 salary deduct แสดงเฉพาะ E-Staff ที่ผ่านทดลองงาน
export type PaymentTypeOption = { value: string; label: string }

export const PAYMENT_TYPES_BASE: PaymentTypeOption[] = [
  { value: "CA", label: "Cash" },
  { value: "CC", label: "Debit/Credit Card" },
]

export const PAYMENT_TYPES_SALARY: PaymentTypeOption[] = [
  { value: "M1", label: "Salary deduct 1 Month" },
  { value: "M2", label: "Salary deduct 2 Months" },
  { value: "M3", label: "Salary deduct 3 Months" },
  { value: "M4", label: "Salary deduct 4 Months" },
]

// Airport / City
export type AirportOption = { code: string; cityName: string }

export const mockAirportList: AirportOption[] = [
  { code: "BKK", cityName: "Bangkok Suvarnabhumi" },
  { code: "DMK", cityName: "Bangkok Don Mueang" },
  { code: "CNX", cityName: "Chiang Mai" },
  { code: "HKT", cityName: "Phuket" },
  { code: "KBV", cityName: "Krabi" },
  { code: "USM", cityName: "Koh Samui" },
  { code: "NRT", cityName: "Tokyo Narita" },
  { code: "HND", cityName: "Tokyo Haneda" },
  { code: "SIN", cityName: "Singapore Changi" },
  { code: "HKG", cityName: "Hong Kong" },
  { code: "ICN", cityName: "Seoul Incheon" },
  { code: "LHR", cityName: "London Heathrow" },
  { code: "CDG", cityName: "Paris Charles de Gaulle" },
  { code: "FRA", cityName: "Frankfurt" },
  { code: "SYD", cityName: "Sydney" },
]

// Passenger type from PassengerCard (reuse PassengerModel structure)
export type RequisitionPassenger = {
  identification_number: string
  salutation_desc_global: string
  first_name_global: string
  middle_name_global: string
  last_name_global: string
  family_code: string
  family_sequence: string
  birthdate: string  // "dd/mm/yyyy"
  remark?: string
}

export type FamilyCodeItem = { code: string; desc: string }

export const mockFamilyCodes: FamilyCodeItem[] = [
  { code: "EMP",       desc: "Employee" },
  { code: "SPOUSE",    desc: "Spouse" },
  { code: "C",         desc: "Child" },
  { code: "CD",        desc: "Daughter" },
  { code: "FE",        desc: "Father" },
  { code: "ME",        desc: "Mother" },
  { code: "EX-SPOUSE", desc: "Ex-Spouse" },
]

// Passengers per perno (mock)
export const mockPassengersByPerno: Record<string, RequisitionPassenger[]> = {
  "10001": [
    { identification_number: "1100100001001", salutation_desc_global: "Mr.", first_name_global: "SOMCHAI", middle_name_global: "", last_name_global: "JAIDEE", family_code: "EMP", family_sequence: "0", birthdate: "15/06/1980" },
    { identification_number: "1100100001002", salutation_desc_global: "Mrs.", first_name_global: "SOMYING", middle_name_global: "", last_name_global: "JAIDEE", family_code: "SPOUSE", family_sequence: "1", birthdate: "20/09/1982" },
    { identification_number: "1100100001003", salutation_desc_global: "Mr.", first_name_global: "SOMLEK", middle_name_global: "", last_name_global: "JAIDEE", family_code: "C", family_sequence: "1", birthdate: "05/01/2010" },
  ],
  "10002": [
    { identification_number: "1100100002001", salutation_desc_global: "Mrs.", first_name_global: "MALEE", middle_name_global: "", last_name_global: "SUKJAI", family_code: "EMP", family_sequence: "0", birthdate: "10/03/1975" },
    { identification_number: "1100100002002", salutation_desc_global: "Mr.", first_name_global: "MANOP", middle_name_global: "", last_name_global: "SUKJAI", family_code: "SPOUSE", family_sequence: "1", birthdate: "22/07/1973" },
  ],
}

export function getPassengersByPerno(perno: string): RequisitionPassenger[] {
  return mockPassengersByPerno[perno] ?? []
}

// Mock flight search result
export type FlightResult = {
  flightNo: string
  from: string
  to: string
  depTime: string
  arrTime: string
  date: string
  class: string
  status: string
  seqNo: number
}

export function mockSearchFlights(from: string, to: string, date: string): FlightResult[] {
  if (!from || !to || !date) return []
  return [
    { flightNo: "TG101", from, to, depTime: "07:00", arrTime: "08:30", date, class: "Y", status: "OK", seqNo: 1 },
    { flightNo: "TG103", from, to, depTime: "10:00", arrTime: "11:30", date, class: "Y", status: "OK", seqNo: 2 },
    { flightNo: "TG105", from, to, depTime: "14:00", arrTime: "15:30", date, class: "Y", status: "HL", seqNo: 3 },
  ]
}

// Success result mock
export type RequisitionResult = {
  pnr: string
  strNo: string
  perNo: string
  ticketNumbers: string[]
}

export function mockSubmitRequisition(): RequisitionResult {
  return {
    pnr: "MOCK01",
    strNo: "STR" + Date.now().toString().slice(-6),
    perNo: "10001",
    ticketNumbers: ["2170000099901", "2170000099902"],
  }
}

// Rights of years (mock — ใช้สำหรับ R2100 / ZED year selector)
export const RIGHTS_OF_YEARS = ["2025", "2024"]