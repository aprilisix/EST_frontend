// ─── Types (shared ระหว่าง Cancel และ Change Flight) ─────────────────────────

export interface StrHistoryTravellerModel {
  ticketNumber: string
  firstname:    string
  middlename:   string
  lastname:     string
}

export interface StrHistorySegmentModel {
  txId:        string
  segmentNum:  string   // null = ไม่มี checkbox
  flightNo:    string
  flightDate:  string   // "15/01/2026"
  boardPoint:  string
  offPoint:    string
  rightOfYear: string
}

export interface StrHistoryListModel {
  strNo:          string
  perNo:          string
  pnr:            string
  requestedDate:  string
  flightNo:       string
  ticketType:     string
  entitlementClass: string
  strStatus:      string   // "Y" | "C" | "V" | "R"
  rv:             string
  txId:           string
  strHistoryTravellerModels: StrHistoryTravellerModel[]
  strHistorySegmentModels:   StrHistorySegmentModel[]
}

// ─── Helpers ──────────────────────────────────────────────────────────────────
export function getStrStatusLabel(code: string): string {
  const map: Record<string, string> = {
    Y: "Success", C: "Cancel", V: "Void", R: "Refund",
  }
  return map[code] ?? "-"
}

export function combineTicketType(ticketType: string, entitlementClass: string): string {
  const classMap: Record<string, string> = { N: "Economy", R: "Business", E: "Premium Economy" }
  const cls = classMap[entitlementClass] ?? entitlementClass
  return cls ? `${ticketType} (${cls})` : ticketType
}

export function mergeFlightSegments(segments: StrHistorySegmentModel[]): string {
  if (!segments.length) return ""
  const points = [segments[0].boardPoint]
  segments.forEach((s) => points.push(s.offPoint))
  return points.join("-")
}

export function isFlightPast(flightDate: string): boolean {
  // flightDate format "dd/mm/yyyy"
  const parts = flightDate.split("/")
  if (parts.length !== 3) return false
  const d = new Date(`${parts[2]}-${parts[1]}-${parts[0]}`)
  return d < new Date(new Date().setHours(0, 0, 0, 0))
}

// ─── Mock List Data ───────────────────────────────────────────────────────────
export const MOCK_FLIGHT_LIST: StrHistoryListModel[] = [
  {
    strNo: "STR947223", perNo: "PER34145", pnr: "6IEIZ4",
    requestedDate: "01/01/2026", flightNo: "TG676",
    ticketType: "R2100", entitlementClass: "N",
    strStatus: "Y", rv: "", txId: "TX001",
    strHistoryTravellerModels: [
      { ticketNumber: "2172341157135", firstname: "Natthakit", middlename: "", lastname: "Romayasuwaroj" },
      { ticketNumber: "2172341157136", firstname: "Natnaree",  middlename: "", lastname: "Vanaphuti" },
    ],
    strHistorySegmentModels: [
      { txId: "S001", segmentNum: "1", flightNo: "TG676", flightDate: "15/06/2026", boardPoint: "BKK", offPoint: "NRT", rightOfYear: "2026" },
    ],
  },
  {
    strNo: "STR947224", perNo: "PER34145", pnr: "7ABCDE",
    requestedDate: "15/02/2026", flightNo: "TG600",
    ticketType: "ZLR1", entitlementClass: "N",
    strStatus: "Y", rv: "", txId: "TX002",
    strHistoryTravellerModels: [
      { ticketNumber: "2172341157137", firstname: "Natthakit", middlename: "", lastname: "Romayasuwaroj" },
    ],
    strHistorySegmentModels: [
      { txId: "S002", segmentNum: "1", flightNo: "TG600", flightDate: "20/06/2026", boardPoint: "BKK", offPoint: "HKG", rightOfYear: "2026" },
    ],
  },
]

// ─── Mock Form Data (Cancel/Change form page) ─────────────────────────────────
export const MOCK_FORM_DATA = {
  pnr:    "6IEIZ4",
  perNo:  "PER34145",
  txId:   "TX001",
  html:   "<p>Booking detail HTML from API</p>",  // TODO: จาก backend
  segments: MOCK_FLIGHT_LIST[0].strHistorySegmentModels,
}

export const MOCK_PAGINATION = {
  currentPage: 1,
  perPage:     10,
  totalPages:  2,
}