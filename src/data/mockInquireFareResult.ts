// ─── Types ────────────────────────────────────────────────────────────────────
export interface DisplayRow {
  ticketType:  string  // R1100D | R2100 | R2 | R1
  zoneClass:   string  // ZLZEA | ZHZCO | ZLZNN | ZLZEC | ZLZEI | ZHZEP | ZHZPA
  travelClass: string  // N | R
  boardPoint:  string
  offPoint:    string
  date:        string
  fareBasis:   string
  bag:         string
}

export interface MonetaryDetail {
  typeQualifier: string  // XOB=Total THB | B=USD fare | E=THB fare
  amount:        string
}

export interface TaxDetail {
  countryCode: string
  rate:        string
}

export interface InquireFareResultData {
  displays:        DisplayRow[]
  monetaryDetails: MonetaryDetail[]
  taxDetails:      TaxDetail[]
  totalTax:        number
}

// ─── Label helpers ────────────────────────────────────────────────────────────
export function getTicketTypeLabel(code: string) {
  const map: Record<string, string> = {
    R1100D: "R1 100%",
    R2100:  "R2 100%",
    R2:     "ZED Standby (R2)",
    R1:     "ZED Bookable (R1)",
  }
  return map[code] ?? code
}

export function getZoneClassLabel(code: string) {
  const map: Record<string, string> = {
    ZLZEA: "Employee, Spouse and Children age between 16 and under 25 years",
    ZHZCO: "Children, age 25 years and older",
    ZLZNN: "Children, age between 12 and under 16 years",
    ZLZEC: "Children, age between 2 and under 12 years",
    ZLZEI: "Infant, age under 2 years",
    ZHZEP: "Parents",
    ZHZPA: "Companion (Economy Only)",
  }
  return map[code] ?? code
}

export function getTravelClassLabel(code: string) {
  const map: Record<string, string> = { N: "Economy", R: "Business" }
  return map[code] ?? code
}

export function getBagUnit() {
  const today = new Date()
  const yyyyMMdd = parseInt(
    `${today.getFullYear()}${String(today.getMonth() + 1).padStart(2, "0")}${String(today.getDate()).padStart(2, "0")}`
  )
  return yyyyMMdd >= 20260302 ? "PC" : "KG"
}

// ─── Mock Data ────────────────────────────────────────────────────────────────
export const MOCK_RESULT: InquireFareResultData = {
  displays: [
    {
      ticketType:  "R1100D",
      zoneClass:   "ZLZEA",
      travelClass: "N",
      boardPoint:  "BKK",
      offPoint:    "NRT",
      date:        "15MAR26",
      fareBasis:   "YLOWTH",
      bag:         "30",
    },
  ],
  monetaryDetails: [
    { typeQualifier: "XOB", amount: "62,450" },
    { typeQualifier: "B",   amount: "1,500.00" },
    { typeQualifier: "E",   amount: "51,750.00" },
  ],
  taxDetails: [
    { countryCode: "TH", rate: "700" },
    { countryCode: "JP", rate: "2,800" },
    { countryCode: "YQ", rate: "7,200" },
  ],
  totalTax: 10700,
}