// ─── Types ────────────────────────────────────────────────────────────────────

export interface StrHistorySegmentModel {
  txId:          string
  boardPoint:    string
  offPoint:      string
  depArr:        string
  routingZone:   string
  useRight:      string
  flightNo:      string
  flightDate:    string
  rightOfYear?:  string
}

export interface StrHistoryTravellerModel {
  txId:                       string
  familyCode:                 string
  familySequence:             string
  title:                      string
  firstname:                  string
  middlename:                 string
  lastname:                   string
  ticketNumber:               string
  fare:                       string
  deductZone:                 string
  strHistoryTravellerRemark:  string  // "Y" = refund requested
}

export interface StrHistoryCouponModel {
  strHistorySegmentTxid:   string
  strHistoryTravellerTxid: string
  couponStatus:            string   // "R" | "V" | ""
  couponTimestamp:         string
}

export interface StrHistoryModel {
  strNo:             string
  refStrNo:          string
  perNo:             string
  functionName:      string
  requestedDate:     string
  issueDate:         string
  ticketType:        string
  entitlementClass:  string
  paymentType:       string
  pnr:               string
  tel:               string
  email:             string
  strHistoryRemark:  string
  strCancelDate:     string
  strStatus:         string        // "Y" = active
  rv:                string
  rightOfYear:       string
  routing:           string
  strHistorySegmentModels: StrHistorySegmentModel[]
}

export interface FamilyCodeModel {
  code: string
  desc: string
}

export interface TicketTypeModel {
  value: string
  label: string
}

// ─── Helpers ──────────────────────────────────────────────────────────────────
export function getStrStatusLabel(code: string): string {
  const map: Record<string, string> = {
    Y: "Active", C: "Cancel", V: "Void", R: "Refund",
  }
  return map[code] ?? "-"
}

export function combineTicketType(ticketType: string, entitlementClass: string): string {
  if (!ticketType) return ""
  const classMap: Record<string, string> = { N: "Economy", R: "Business", E: "Premium Economy" }
  const cls = classMap[entitlementClass] ?? entitlementClass
  return cls ? `${ticketType} (${cls})` : ticketType
}

export function getRightOfYear(rightOfYear: string, ticketType: string): string {
  if (!rightOfYear) return ""
  return `${rightOfYear} (${ticketType})`
}

// ─── Mock Data ────────────────────────────────────────────────────────────────
export const MOCK_FAMILY_CODES: FamilyCodeModel[] = [
  { code: "EMP",    desc: "Employee" },
  { code: "SPOUSE", desc: "Spouse" },
  { code: "C",      desc: "Child" },
  { code: "COM",    desc: "Companion" },
]

export const MOCK_STR_HISTORY_LIST: StrHistoryModel[] = [
  {
    strNo: "STR947223", refStrNo: "", perNo: "PER34145",
    functionName: "Digital Technology", requestedDate: "01/01/2026",
    issueDate: "01/01/2026", ticketType: "R2100", entitlementClass: "N",
    paymentType: "CC", pnr: "6IEIZ4", tel: "0812345678",
    email: "natthakit.r@thaiairways.com", strHistoryRemark: "",
    strCancelDate: "", strStatus: "Y", rv: "", rightOfYear: "2026",
    routing: "BKKNRT",
    strHistorySegmentModels: [
      { txId: "S001", boardPoint: "BKK", offPoint: "NRT", depArr: "D",
        routingZone: "INTER", useRight: "1", flightNo: "TG676",
        flightDate: "15/01/2026", rightOfYear: "2026" },
    ],
  },
  {
    strNo: "STR947224", refStrNo: "", perNo: "PER34145",
    functionName: "Digital Technology", requestedDate: "15/02/2026",
    issueDate: "15/02/2026", ticketType: "ZLR1", entitlementClass: "N",
    paymentType: "M1", pnr: "7ABCDE", tel: "0812345678",
    email: "natthakit.r@thaiairways.com", strHistoryRemark: "",
    strCancelDate: "", strStatus: "Y", rv: "", rightOfYear: "2026",
    routing: "BKKHKG",
    strHistorySegmentModels: [
      { txId: "S002", boardPoint: "BKK", offPoint: "HKG", depArr: "D",
        routingZone: "INTER", useRight: "1", flightNo: "TG600",
        flightDate: "20/02/2026", rightOfYear: "2026" },
    ],
  },
]

export const MOCK_STR_DETAIL: {
  strHistory:   StrHistoryModel
  travellers:   StrHistoryTravellerModel[]
  segments:     StrHistorySegmentModel[]
  coupons:      StrHistoryCouponModel[]
  familyCodes:  FamilyCodeModel[]
  baseUrl:      string
} = {
  strHistory: MOCK_STR_HISTORY_LIST[0],
  travellers: [
    {
      txId: "T001", familyCode: "EMP", familySequence: "1",
      title: "MR", firstname: "Natthakit", middlename: "",
      lastname: "Romayasuwaroj", ticketNumber: "2172341157135",
      fare: "1095", deductZone: "INTER",
      strHistoryTravellerRemark: "",
    },
    {
      txId: "T002", familyCode: "SPOUSE", familySequence: "2",
      title: "MRS", firstname: "Natnaree", middlename: "",
      lastname: "Vanaphuti", ticketNumber: "2172341157136",
      fare: "1095", deductZone: "INTER",
      strHistoryTravellerRemark: "",
    },
  ],
  segments: [
    { txId: "S001", boardPoint: "BKK", offPoint: "NRT", depArr: "D",
      routingZone: "INTER", useRight: "1", flightNo: "TG676",
      flightDate: "15/01/2026", rightOfYear: "2026" },
  ],
  coupons: [
    { strHistorySegmentTxid: "S001", strHistoryTravellerTxid: "T001",
      couponStatus: "", couponTimestamp: "" },
    { strHistorySegmentTxid: "S001", strHistoryTravellerTxid: "T002",
      couponStatus: "R", couponTimestamp: "10/01/2026" },
  ],
  familyCodes: MOCK_FAMILY_CODES,
  baseUrl: "https://hrest.thaiairways.com",
}

// Pagination helper
export const MOCK_PAGINATION = {
  currentPage: 1,
  perPage:     10,
  totalPages:  3,
}