// src/data/mockProfile.ts

export type SystemType = "E-Staff" | "Ex-Staff" | "Ex-Square"

// ─── E-Staff profile (ThaiTouchModel) ────────────────────────────────────────
export interface EStaffProfile {
  firstNameGlobal:    string
  lastNameGlobal:     string
  employeeNo:         string
  joinDate:           string
  mobileNumber:       string
  officePhoneNumber:  string
  officeEmail:        string
  probationDate:      string
}

// ─── Ex-Staff / Ex-Square profile (info object) ──────────────────────────────
export interface ExStaffProfile {
  firstNameGlobal:      string
  lastNameGlobal:       string
  employeeNo:           string
  joinDate:             string
  mobileNumber:         string
  officePhoneNumber:    string
  personalEmail:        string
  probationDate:        string   // confirm_probation_date
  terminateDate:        string
}

// ─── Mock data ────────────────────────────────────────────────────────────────
export const MOCK_ESTAFF_PROFILE: EStaffProfile = {
  firstNameGlobal:   "Natthakit",
  lastNameGlobal:    "Romayasuwaroj",
  employeeNo:        "PER34145",
  joinDate:          "01/01/2015",
  mobileNumber:      "081-234-5678",
  officePhoneNumber: "02-545-2000",
  officeEmail:       "natthakit.r@thaiairways.com",
  probationDate:     "01/07/2015",
}

export const MOCK_EXSTAFF_PROFILE: ExStaffProfile = {
  firstNameGlobal:   "Somchai",
  lastNameGlobal:    "Jaidee",
  employeeNo:        "EX12345",
  joinDate:          "01/03/2010",
  mobileNumber:      "089-876-5432",
  officePhoneNumber: "02-545-3000",
  personalEmail:     "somchai.j@gmail.com",
  probationDate:     "01/09/2010",
  terminateDate:     "31/12/2023",
}