export type RegisterStatus = "W" | "Y" | "R" | "N" | ""
export type CompanionStatus = "Y" | "N" | "D" | ""
export type LogStatus = "A" | "R" | "W"

export interface RegisterCompanionItem {
  txId: string
  perno: string
  firstname: string
  middlename: string
  lastname: string
  title: string
  dob: string
  email: string
  citizenId: string | null
  passportNo: string | null
  approvedTimestamp: string
  createdTimestamp: string
  status: RegisterStatus
  file1: string
}

export interface RegisterCompanionLogItem {
  txId: string
  companionTxId: string
  reviewedBy: string
  reviewedTimestamp: string
  status: LogStatus
  remark: string
}

export interface TitleOption {
  code: string
  desc: string
}

// ─── Status helpers ───────────────────────────────────────────────────────────
export function getStatusWording(status: RegisterStatus): string {
  switch (status) {
    case "W": return "Processing"
    case "Y": return "Approved"
    case "R": return "Rejected"
    case "N": return "Inactive"
    default: return "-"
  }
}

export function getStatusColor(status: RegisterStatus): string {
  switch (status) {
    case "Y": return "green"
    case "R": return "red"
    default: return "black"
  }
}

export function getLogStatusWording(status: LogStatus): string {
  switch (status) {
    case "A": return "Approved"
    case "R": return "Rejected"
    case "W": return "Processing"
    default: return "-"
  }
}

export function getLogStatusColor(status: LogStatus): string {
  switch (status) {
    case "A": return "green"
    case "R": return "red"
    default: return "black"
  }
}

// ─── Reject reasons ───────────────────────────────────────────────────────────
export const rejectReasons = [
  "เอกสารไม่ครบถ้วน",
  "ข้อมูลไม่ถูกต้อง",
  "ไม่มีสิทธิ์ขอ Companion",
  "เกินโควต้าที่กำหนด",
  "เอกสารหมดอายุ",
  "อื่นๆ",
]

// ─── Title options ────────────────────────────────────────────────────────────
export const titleOptions: TitleOption[] = [
  { code: "MR", desc: "Mr." },
  { code: "MRS", desc: "Mrs." },
  { code: "MS", desc: "Ms." },
  { code: "MASTER", desc: "Master" },
  { code: "MISS", desc: "Miss" },
]

// ─── Mock data ────────────────────────────────────────────────────────────────
export const mockCompanionList: RegisterCompanionItem[] = [
  {
    txId: "comp-001",
    perno: "100001",
    firstname: "SOMCHAI",
    middlename: "",
    lastname: "JAIDEE",
    title: "MR",
    dob: "01/01/1990",
    email: "somchai@example.com",
    citizenId: "1234567890123",
    passportNo: null,
    approvedTimestamp: "15/03/2025",
    createdTimestamp: "10/03/2025",
    status: "Y",
    file1: "companion_001.pdf",
  },
  {
    txId: "comp-002",
    perno: "100002",
    firstname: "MALEE",
    middlename: "",
    lastname: "SRIWONG",
    title: "MRS",
    dob: "15/06/1985",
    email: "malee@example.com",
    citizenId: null,
    passportNo: "AA123456",
    approvedTimestamp: "",
    createdTimestamp: "12/03/2025",
    status: "W",
    file1: "companion_002.pdf",
  },
  {
    txId: "comp-003",
    perno: "100003",
    firstname: "NAPAT",
    middlename: "",
    lastname: "TANAKA",
    title: "MS",
    dob: "20/09/1995",
    email: "napat@example.com",
    citizenId: "9876543210123",
    passportNo: null,
    approvedTimestamp: "",
    createdTimestamp: "08/03/2025",
    status: "R",
    file1: "companion_003.pdf",
  },
  {
    txId: "comp-004",
    perno: "100001",
    firstname: "WANCHAI",
    middlename: "",
    lastname: "PLOY",
    title: "MR",
    dob: "05/12/1988",
    email: "wanchai@example.com",
    citizenId: "1122334455667",
    passportNo: null,
    approvedTimestamp: "",
    createdTimestamp: "05/03/2025",
    status: "N",
    file1: "companion_004.pdf",
  },
]

export const mockCompanionLogs: RegisterCompanionLogItem[] = [
  {
    txId: "log-001",
    companionTxId: "comp-001",
    reviewedBy: "admin01",
    reviewedTimestamp: "14/03/2025 09:00",
    status: "A",
    remark: "Documents verified",
  },
  {
    txId: "log-002",
    companionTxId: "comp-001",
    reviewedBy: "admin01",
    reviewedTimestamp: "13/03/2025 14:30",
    status: "W",
    remark: "Pending review",
  },
  {
    txId: "log-003",
    companionTxId: "comp-003",
    reviewedBy: "admin02",
    reviewedTimestamp: "09/03/2025 10:00",
    status: "R",
    remark: "เอกสารไม่ครบถ้วน",
  },
]