// ─────────────────────────────────────────────
// CONSTANTS
// ─────────────────────────────────────────────

// Family codes
export const FAMILY_CODES = [
  { value: "EMP", label: "พนักงาน / Employee" },
  { value: "SPOUSE", label: "คู่สมรส / Spouse" },
  { value: "EX-SPOUSE", label: "อดีตคู่สมรส / Ex-Spouse" },
  { value: "C", label: "บุตรชาย / Child" },
  { value: "CD", label: "บุตรสาว / Daughter" },
  { value: "FE", label: "พ่อ / Father" },
  { value: "ME", label: "แม่ / Mother" },
]

export const MARITAL_CODES = [
  { value: "1", label: "โสด / Single" },
  { value: "2", label: "สมรส / Married" },
  { value: "3", label: "หย่า / Divorced" },
  { value: "4", label: "หม้าย / Widowed" },
]

export const NATIONALITY_OPTIONS = ["Thai", "Other"]

export const SALUTATION_LOCAL = [
  "ไม่ระบุ", "กัปตัน", "นาย", "นาง", "นางสาว", "น.ต.", "น.ท.", "น.ส.", "น.อ.", "หม่อมหลวง",
]

export const SALUTATION_GLOBAL = [
  "Acm", "Adm.", "Am", "Amn.", "Asst.Professor", "Avm", "Capt.", "Cdr.", "Chao",
  "Col.", "Cpl.", "Dr.", "Flg.Off.", "Flt.Lt.", "Gen.", "Gp.Capt.", "Khunying",
  "Lac.", "Lcdr.", "Lt.", "Lt.Col.", "Lt.Gen.", "Lt.Jg.", "M.C.", "M.L.", "M.R.",
  "Maj.", "Maj.Gen.", "Master", "Miss", "Mr.", "Mrs.", "Ms.", "Phra", "Phrakhru",
  "Plt.Off.", "Pol.Capt.", "Pol.Col.", "Pol.Gen.", "Pol.Lt.", "Pol.Lt.Col.",
  "Pol.Lt.Gen.", "Pol.Maj.", "Pol.Maj.Gen.", "Pol.Sen.Sgt.Maj", "Pol.Sgt.",
  "Pol.Sgt.Maj.", "Pol.Sub.Lt.", "Professor", "Radm.", "Sgt.", "Sqn.Ldr.",
  "Sublt.", "Thanpuying", "Vadm.", "Wg.Cdr.",
]

// เอาให้ครบตาม JSP (รวม numeric + text)
export const TERMINATE_REASON_CODES = [
  "00", "01", "02", "10", "11", "12", "20", "21", "22", "23", "24", "25", "26", "27", "28",
  "30", "31", "32", "33", "34", "35", "36", "37", "40", "41", "42", "43", "44", "45",
  "50", "51", "52", "53", "54", "55", "56", "57", "58", "59", "60", "63", "64",
  "70", "71", "72", "73", "74", "80", "81", "82", "83", "84", "85", "86", "87",
  "90", "91", "92", "93", "94", "95", "96", "99",
  "BUSINESS", "CAREER", "CLOSESTATION", "DISCHARGED", "DISMISSED", "EDU",
  "ENDCONTRACT", "FIRED", "GOLDENHANDSHAKE", "HAZARD", "HEALTH", "HOMETOWN",
  "LAYOFF", "NEWJOB", "OTHER", "OUTSTATIONEXITS", "RESIGN", "RETIREMENT",
  "CHANGEE", "CLOSESTT", "COMMU", "CONEXP", "CREWHAND", "ELYRETIRE",
  "EARLY", "NCON", "FAMILY", "CONFLICT", "MCP", "OUTSTATION", "RES", "RET", "WORKLOAD",
]

// ─────────────────────────────────────────────
// TYPE
// ─────────────────────────────────────────────

export type StaffFamilyForm = {
  // ── Family
  familyCode: string
  familySequence: string
  maritalCode: string
  maritalDescLocal: string
  maritalDescGlobal: string
  marriageDate: string
  divorcedDate: string
  aliveStatus: string
  deathDate: string

  // ── Personal
  employeeNo: string

  salutationDescLocal: string
  salutationDescGlobal: string

  firstNameLocal: string
  middleNameLocal: string
  lastNameLocal: string

  firstNameGlobal: string
  middleNameGlobal: string
  lastNameGlobal: string

  genderCode: string
  genderDesc: string

  birthDate: string

  nationality: string
  nationalityCode: string
  nationalityDescLocal: string
  nationalityDescGlobal: string

  idCardNo: string
  passportNo: string
  passportExpiry: string

  // ── Employment
  departmentCode: string
  departmentDescLocal: string
  departmentDescGlobal: string

  positionCode: string
  positionDescLocal: string
  positionDescGlobal: string

  gradeCode: string
  gradeDesc: string

  workLocationCode: string
  workLocationDesc: string
  hireDate: string
  confirmProbationDate: string

  terminateDate: string
  terminateReasonCode: string
  terminateReasonDescLocal: string
  terminateReasonDescGlobal: string

  // ── Contact
  mobileNumber: string
  personalEmail: string
  officeEmail: string

  // ── Service Years
  serviceYearYmd: string
  serviceYearDescLocal: string
  serviceYearDescGlobal: string

  serviceYearDeductYmd: string
  serviceYearDeductDescLocal: string
  serviceYearDeductDescGlobal: string

  // ── Other
  soe: string
  dmiFlag: boolean
  disciplinaryList: string

  // ── Audit
  createdBy: string
  createdTimestamp: string
  modBy: string
  modTimestamp: string
}

// ─────────────────────────────────────────────
// INITIAL STATE (MOCK)
// ─────────────────────────────────────────────

export const emptyStaffFamilyForm = (): StaffFamilyForm => ({
  // ── Family ─────────────────────────────
  familyCode: "EMP",
  familySequence: "",
  maritalCode: "",
  maritalDescLocal: "",
  maritalDescGlobal: "",
  marriageDate: "",
  divorcedDate: "",
  aliveStatus: "Y",
  deathDate: "",

  // ── Personal ───────────────────────────
  employeeNo: "",

  salutationDescLocal: "",
  salutationDescGlobal: "Mr.",

  firstNameLocal: "",
  middleNameLocal: "",
  lastNameLocal: "",

  firstNameGlobal: "",
  middleNameGlobal: "",
  lastNameGlobal: "",

  genderCode: "",
  genderDesc: "",
  workLocationCode: "",
  workLocationDesc: "",

  birthDate: "",

  nationality: "Thai",
  nationalityCode: "",
  nationalityDescLocal: "",
  nationalityDescGlobal: "",

  idCardNo: "",
  passportNo: "",
  passportExpiry: "",

  // ── Employment ─────────────────────────
  departmentCode: "",
  departmentDescLocal: "",
  departmentDescGlobal: "",

  positionCode: "",
  positionDescLocal: "",
  positionDescGlobal: "",
  gradeCode: "",
  gradeDesc: "",


  hireDate: "",
  terminateDate: "",
  confirmProbationDate: "",

  terminateReasonCode: "",
  terminateReasonDescLocal: "",
  terminateReasonDescGlobal: "",

  // ── Contact ────────────────────────────
  mobileNumber: "",
  personalEmail: "",
  officeEmail: "",

  // ── Service Years ──────────────────────
  serviceYearYmd: "",
  serviceYearDescLocal: "",
  serviceYearDescGlobal: "",
  serviceYearDeductYmd: "",
  serviceYearDeductDescLocal: "",
  serviceYearDeductDescGlobal: "",

  // ── Other ──────────────────────────────
  soe: "",
  dmiFlag: false,
  disciplinaryList: "",

  // ── Audit ──────────────────────────────
  createdBy: "",
  createdTimestamp: "",
  modBy: "",
  modTimestamp: "",
})

