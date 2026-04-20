// ─── Types ────────────────────────────────────────────────────────────────────

export interface TitleModel {
  code: string  // "MR" | "MRS" | "MS" | "MISS"
  desc: string  // "Mr." | "Mrs." | "Ms." | "Miss"
}

export interface RegisterCompanionLogModel {
  status:            string   // "W" = waiting, "R" = rejected, "A" = approved
  reviewedTimestamp: string   // "29 MAR 2024 22:01:22"
  remark:            string   // "reason;detail"
}

export interface RegisterCompanionModel {
  txId:               string
  title:              string
  firstname:          string
  middlename:         string
  lastname:           string
  dob:                string   // "01/01/1990"
  email:              string
  citizenId:          string
  passportNo:         string
  status:             string   // "W" | "R" | "A" | "Y" | "N"
  approvedTimestamp:  string | null  // "2022-01-15"
  expireDate:         string | null  // "31/12/2024" (calculated)
  file1:              string | null  // filename
  fileLabel1:         string | null  // display name
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

export function calcExpireDate(approvedTimestamp: string | null): string | null {
  if (!approvedTimestamp) return null
  const year = new Date(approvedTimestamp).getFullYear()
  return `31/12/${year + 2}`
}

export function calcDisabled(
  companion: RegisterCompanionModel | null,
  isNew: boolean,
  isAllowRegister: boolean
): boolean {
  if (!isAllowRegister) return true
  if (!companion)       return false
  if (isNew)            return false

  const { status, approvedTimestamp } = companion

  if (approvedTimestamp) {
    const approvedYear = new Date(approvedTimestamp).getFullYear()
    const currentYear  = new Date().getFullYear()
    const diffYear     = currentYear - approvedYear

    if ((status === "Y" && diffYear < 3) || status === "W") return true
    if (status === "N") return diffYear < 3
  } else {
    return status !== "R"
  }

  return false
}

// ─── Mock Data ────────────────────────────────────────────────────────────────

export const MOCK_TITLES: TitleModel[] = [
  { code: "MR",   desc: "Mr."  },
  { code: "MRS",  desc: "Mrs." },
  { code: "MS",   desc: "Ms."  },
  { code: "MISS", desc: "Miss" },
]

// ── State ต่างๆ เหมือน Register2-6.jsp ──────────────────────────────────────

/** Register2 — Pending (รอ approve) */
export const MOCK_STATE_PENDING: RegisterCompanionModel = {
  txId: "TX001", title: "MR", firstname: "JOHN", middlename: "", lastname: "DOE",
  dob: "01/01/1990", email: "john.doe@thaiairways.com",
  citizenId: "1234567890123", passportNo: "",
  status: "W", approvedTimestamp: null, expireDate: null,
  file1: null, fileLabel1: null,
}
export const MOCK_LOGS_PENDING: RegisterCompanionLogModel[] = [
  { status: "W", reviewedTimestamp: "29 MAR 2024 22:01:22", remark: "" },
]

/** Register3 — Rejected (ถูก reject → กรอกใหม่) */
export const MOCK_STATE_REJECTED: RegisterCompanionModel = {
  txId: "TX002", title: "MR", firstname: "JOHN", middlename: "", lastname: "DOE",
  dob: "01/01/1990", email: "john.doe@thaiairways.com",
  citizenId: "1234567890123", passportNo: "",
  status: "R", approvedTimestamp: null, expireDate: null,
  file1: null, fileLabel1: null,
}
export const MOCK_LOGS_REJECTED: RegisterCompanionLogModel[] = [
  { status: "W", reviewedTimestamp: "29 MAR 2024 22:01:22", remark: "" },
  { status: "R", reviewedTimestamp: "30 MAR 2024 10:00:00", remark: "ID Card;ID Card is Unreadable" },
]

/** Register4 — Registered แล้ว (disabled, มี approve) */
export const MOCK_STATE_REGISTERED: RegisterCompanionModel = {
  txId: "TX003", title: "MR", firstname: "JOHN", middlename: "", lastname: "DOE",
  dob: "01/01/1990", email: "john.doe@thaiairways.com",
  citizenId: "1234567890123", passportNo: "",
  status: "Y", approvedTimestamp: "2023-01-15", expireDate: null,
  file1: "companion_doc.pdf", fileLabel1: "companion_doc.pdf",
}
export const MOCK_LOGS_REGISTERED: RegisterCompanionLogModel[] = [
  { status: "W", reviewedTimestamp: "14 JAN 2023 10:00:00", remark: "" },
  { status: "A", reviewedTimestamp: "15 JAN 2023 09:00:00", remark: "" },
]

/** Register5 — Registered แล้ว (1 companion) */
export const MOCK_STATE_REGISTERED_1: RegisterCompanionModel = {
  ...MOCK_STATE_REGISTERED,
  txId: "TX004",
}
export const MOCK_LOGS_REGISTERED_1 = MOCK_LOGS_REGISTERED

/** Register6 — Renewed */
export const MOCK_STATE_RENEWED: RegisterCompanionModel = {
  txId: "TX005", title: "MS", firstname: "JANE", middlename: "", lastname: "DOE",
  dob: "15/06/1988", email: "jane.doe@thaiairways.com",
  citizenId: "9876543210987", passportNo: "",
  status: "Y", approvedTimestamp: "2021-03-01", expireDate: null,
  file1: "companion_renewed.pdf", fileLabel1: "companion_renewed.pdf",
}
export const MOCK_LOGS_RENEWED: RegisterCompanionLogModel[] = [
  { status: "A", reviewedTimestamp: "01 MAR 2021 08:00:00", remark: "" },
  { status: "A", reviewedTimestamp: "01 MAR 2024 08:00:00", remark: "" },
]

// ── Active mock — เปลี่ยนตรงนี้เพื่อดู state ต่างๆ ─────────────────────────
// MOCK_STATE_PENDING    → Register2 (pending)
// MOCK_STATE_REJECTED   → Register3 (rejected)
// MOCK_STATE_REGISTERED → Register4 (registered, disabled)
// MOCK_STATE_RENEWED    → Register6 (renewed)
export const MOCK_COMPANION              = MOCK_STATE_PENDING
export const MOCK_COMPANION_LOGS         = MOCK_LOGS_PENDING
export const MOCK_CONSENT_RESULT         = ""     // "" = แสดง consent modal, "true" = ไม่แสดง
export const MOCK_IS_NEW                 = true
export const MOCK_IS_ALLOW_REGISTER      = true
export const MOCK_LAST_COMPANION_STATUS  = ""