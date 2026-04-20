// ─── เพิ่มต่อท้าย mockTicketByAdminTabs.ts ────────────────────────────────────
// TicketRightsModel — ใช้ร่วมกันทุก section (R1100/R2100/ZED/MSP/Companion/S1100/S2100)

export type TicketRightsModel = {
  txId: string
  familyName: string   // ชื่อ
  passenger: string    // Employee / Spouse / Child etc.
  seqNo: string
  rightsFrom: string   // perno ที่ได้สิทธิ์มา
  yearOfRights: string
  interGrant: number; interUsed: number; interRemaining: number
  domGrant: number;   domUsed: number;   domRemaining: number
  expireDate: string
}

// R2100 per-year map — Record<year, items[]>
export type R2100ByYear = Record<string, TicketRightsModel[]>

export type RightsRemainingData = {
  isUnlimited: boolean
  rightsOfYears: string[]         // ['2025','2024'] สำหรับ R2100 year selector
  R1100: TicketRightsModel[]
  R2100: R2100ByYear              // key = year
  ZED: TicketRightsModel[]
  R2100MSP: TicketRightsModel[]
  Companion: TicketRightsModel[]
  S1100: TicketRightsModel[]
  S2100: TicketRightsModel[]
}

// CitizenRightsModel — สำหรับ Update Citizen modal
export type CitizenRightsModel = {
  txId: string
  familyCode: string
  ticketType: string
  perno: string
  rightsFrom: string
  yearOfRights: string
  citizen: string
}

const mockR1100_10001: TicketRightsModel[] = [
  { txId: "R1-001", familyName: "SOMCHAI JAIDEE",  passenger: "Employee", seqNo: "1", rightsFrom: "",      yearOfRights: "2025", interGrant: 3, interUsed: 1, interRemaining: 2, domGrant: 0, domUsed: 0, domRemaining: 0, expireDate: "" },
  { txId: "R1-002", familyName: "SOMYING JAIDEE",  passenger: "Spouse",   seqNo: "1", rightsFrom: "10001", yearOfRights: "2025", interGrant: 3, interUsed: 1, interRemaining: 2, domGrant: 0, domUsed: 0, domRemaining: 0, expireDate: "" },
  { txId: "R1-003", familyName: "SOMLEK JAIDEE",   passenger: "Child",    seqNo: "1", rightsFrom: "10001", yearOfRights: "2025", interGrant: 3, interUsed: 0, interRemaining: 3, domGrant: 0, domUsed: 0, domRemaining: 0, expireDate: "" },
]

const mockR2100_10001: R2100ByYear = {
  "2025": [
    { txId: "R2-001", familyName: "SOMCHAI JAIDEE", passenger: "Employee", seqNo: "1", rightsFrom: "",      yearOfRights: "2025", interGrant: 2, interUsed: 0, interRemaining: 2, domGrant: 4, domUsed: 1, domRemaining: 3, expireDate: "31/12/2025" },
    { txId: "R2-002", familyName: "SOMYING JAIDEE", passenger: "Spouse",   seqNo: "1", rightsFrom: "10001", yearOfRights: "2025", interGrant: 2, interUsed: 0, interRemaining: 2, domGrant: 4, domUsed: 0, domRemaining: 4, expireDate: "31/12/2025" },
  ],
  "2024": [
    { txId: "R2-003", familyName: "SOMCHAI JAIDEE", passenger: "Employee", seqNo: "1", rightsFrom: "",      yearOfRights: "2024", interGrant: 2, interUsed: 2, interRemaining: 0, domGrant: 4, domUsed: 4, domRemaining: 0, expireDate: "31/03/2025" },
  ],
}

const mockZED_10001: TicketRightsModel[] = [
  { txId: "Z-001", familyName: "SOMCHAI JAIDEE", passenger: "Employee", seqNo: "1", rightsFrom: "",      yearOfRights: "2025", interGrant: 5, interUsed: 1, interRemaining: 4, domGrant: 0, domUsed: 0, domRemaining: 0, expireDate: "31/12/2025" },
  { txId: "Z-002", familyName: "SOMYING JAIDEE", passenger: "Spouse",   seqNo: "1", rightsFrom: "10001", yearOfRights: "2025", interGrant: 5, interUsed: 0, interRemaining: 5, domGrant: 0, domUsed: 0, domRemaining: 0, expireDate: "31/12/2025" },
]

const mockS1100_10001: TicketRightsModel[] = [
  { txId: "S1-001", familyName: "SOMCHAI JAIDEE", passenger: "Employee", seqNo: "1", rightsFrom: "", yearOfRights: "2025", interGrant: 1, interUsed: 0, interRemaining: 1, domGrant: 2, domUsed: 0, domRemaining: 2, expireDate: "31/12/2025" },
]

const mockS2100_10001: TicketRightsModel[] = [
  { txId: "S2-001", familyName: "SOMCHAI JAIDEE", passenger: "Employee", seqNo: "1", rightsFrom: "", yearOfRights: "2025", interGrant: 1, interUsed: 1, interRemaining: 0, domGrant: 2, domUsed: 1, domRemaining: 1, expireDate: "31/12/2025" },
]

const mockR1100_10002: TicketRightsModel[] = [
  { txId: "R1-101", familyName: "MALEE SUKJAI", passenger: "Employee", seqNo: "1", rightsFrom: "", yearOfRights: "2025", interGrant: 2, interUsed: 2, interRemaining: 0, domGrant: 0, domUsed: 0, domRemaining: 0, expireDate: "" },
]

const mockR2100MSP_10002: TicketRightsModel[] = [
  { txId: "MSP-101", familyName: "MALEE SUKJAI", passenger: "Employee", seqNo: "1", rightsFrom: "", yearOfRights: "2025", interGrant: 1, interUsed: 0, interRemaining: 1, domGrant: 2, domUsed: 0, domRemaining: 2, expireDate: "31/12/2025" },
]

const mockCompanion_10002: TicketRightsModel[] = [
  { txId: "COM-101", familyName: "MALEE SUKJAI", passenger: "Employee", seqNo: "1", rightsFrom: "", yearOfRights: "2025", interGrant: 1, interUsed: 0, interRemaining: 1, domGrant: 1, domUsed: 0, domRemaining: 1, expireDate: "31/12/2025" },
]

export const mockRightsRemainingMap: Record<string, RightsRemainingData> = {
  "10001": {
    isUnlimited: false,
    rightsOfYears: ["2025", "2024"],
    R1100: mockR1100_10001,
    R2100: mockR2100_10001,
    ZED: mockZED_10001,
    R2100MSP: [],
    Companion: [],
    S1100: mockS1100_10001,
    S2100: mockS2100_10001,
  },
  "10002": {
    isUnlimited: false,
    rightsOfYears: ["2025"],
    R1100: mockR1100_10002,
    R2100: {},
    ZED: [],
    R2100MSP: mockR2100MSP_10002,
    Companion: mockCompanion_10002,
    S1100: [],
    S2100: [],
  },
  "10003": {
    isUnlimited: true,  // → แสดง "ZLR1 Unlimited"
    rightsOfYears: [],
    R1100: [], R2100: {}, ZED: [], R2100MSP: [], Companion: [], S1100: [], S2100: [],
  },
}

export function getRightsRemaining(perno: string): RightsRemainingData | null {
  return mockRightsRemainingMap[perno] ?? null
}

export function getCitizenRights(perno: string): CitizenRightsModel[] {
  const data = mockRightsRemainingMap[perno]
  if (!data) return []
  // รวม R1100 + ZED เป็น citizen rows
  return [
    ...data.R1100.map((r) => ({
      txId: r.txId, familyCode: r.passenger, ticketType: "R1100",
      perno, rightsFrom: r.rightsFrom, yearOfRights: r.yearOfRights, citizen: "",
    })),
    ...data.ZED.map((r) => ({
      txId: r.txId, familyCode: r.passenger, ticketType: "ZED",
      perno, rightsFrom: r.rightsFrom, yearOfRights: r.yearOfRights, citizen: "",
    })),
  ]
}