// ─── FamilyInfo mock data ─────────────────────────────────────────────────────
// ThaiTouchModel / FamilyMember (ตรงตาม JSP fields)

export type FamilyInfoMember = {
  txid: string
  familyCode: string         // EMP / SPOUSE / C / CD / FE / ME
  familySequence: string
  salutationDescGlobal: string
  firstNameGlobal: string
  middleNameGlobal: string
  lastNameGlobal: string
  birthdate: string          // dd/mm/yyyy
  deathdate: string
  age: string
  genderCode: string
  maritalDescGlobal: string
  marriageDate: string
  divorcedDate: string
  identificationNumber: string
  passportNo: string
  employeeNo: string
  isEmp: boolean             // true → แสดง TG ID
  aliveStatus: string        // Y / N
  hasMatch: boolean          // children only — บุตรที่ถูกเลือก (checkmark)
}

export type EmployeeInfo = {
  txid: string
  gradeCode: string
  positionDescGlobal: string
  aliveStatus: string
  maritalDescGlobal: string
  departmentDescGlobal: string
  joinDate: string
  confirmProbationDate: string
  serviceYearYmd: string
  serviceYearDeductYmd: string
  age: string
  dmiFlag: string
  terminateDate: string
  terminateReasonCode: string
  terminateReasonDescGlobal: string
  terminateReasonDescLocal: string
  identificationNumber: string
  deathdate: string
  soe: string
  birthdate: string
  workLocationCode: string
  personalEmail: string
  mobileNumber: string
  retirementDate: string
  disciplinaryList: string
}

export type CompanionMember = {
  title: string
  firstname: string
  middlename: string
  lastname: string
  approvedTimestamp: string
  expireDate: string
  citizenId: string
  passportNo: string
}

export type FamilyInfoData = {
  employee: EmployeeInfo
  members: FamilyInfoMember[]
  companionList: CompanionMember[]
  fullTooltip: string        // terminateReasonDescGlobal/Local combined
}

// ─── Mock data per perno ──────────────────────────────────────────────────────
export const mockFamilyInfoMap: Record<string, FamilyInfoData> = {
  "10001": {
    employee: {
      txid: "EMP-10001",
      gradeCode: "05",
      positionDescGlobal: "FLIGHT OPERATIONS OFFICER",
      aliveStatus: "Y",
      maritalDescGlobal: "Married",
      departmentDescGlobal: "OPS-A : Flight Operations Group",
      joinDate: "01/01/2010",
      confirmProbationDate: "01/07/2010",
      serviceYearYmd: "14-06-15",
      serviceYearDeductYmd: "14-06-15",
      age: "44",
      dmiFlag: "N",
      terminateDate: "",
      terminateReasonCode: "",
      terminateReasonDescGlobal: "",
      terminateReasonDescLocal: "",
      identificationNumber: "1100100001001",
      deathdate: "",
      soe: "01/01/2010",
      birthdate: "15/06/1980",
      workLocationCode: "BKK",
      personalEmail: "somchai@example.com",
      mobileNumber: "0812345678",
      retirementDate: "",
      disciplinaryList: "",
    },
    members: [
      {
        txid: "FAM-10001-01",
        familyCode: "EMP",
        familySequence: "0",
        salutationDescGlobal: "Mr.", firstNameGlobal: "SOMCHAI", middleNameGlobal: "", lastNameGlobal: "JAIDEE",
        birthdate: "15/06/1980", deathdate: "", age: "44", genderCode: "M",
        maritalDescGlobal: "Married", marriageDate: "20/03/2008", divorcedDate: "",
        identificationNumber: "1100100001001", passportNo: "AA123456",
        employeeNo: "10001", isEmp: true, aliveStatus: "Y", hasMatch: false,
      },
      {
        txid: "FAM-10001-02",
        familyCode: "SPOUSE",
        familySequence: "1",
        salutationDescGlobal: "Mrs.", firstNameGlobal: "SOMYING", middleNameGlobal: "", lastNameGlobal: "JAIDEE",
        birthdate: "20/09/1982", deathdate: "", age: "41", genderCode: "F",
        maritalDescGlobal: "Married", marriageDate: "20/03/2008", divorcedDate: "",
        identificationNumber: "1100100001002", passportNo: "BB234567",
        employeeNo: "", isEmp: false, aliveStatus: "Y", hasMatch: false,
      },
      {
        txid: "FAM-10001-03",
        familyCode: "C",
        familySequence: "1",
        salutationDescGlobal: "Mr.", firstNameGlobal: "SOMLEK", middleNameGlobal: "", lastNameGlobal: "JAIDEE",
        birthdate: "05/01/2010", deathdate: "", age: "15", genderCode: "M",
        maritalDescGlobal: "Single", marriageDate: "", divorcedDate: "",
        identificationNumber: "1100100001003", passportNo: "-",
        employeeNo: "", isEmp: false, aliveStatus: "Y", hasMatch: true,
      },
      {
        txid: "FAM-10001-04",
        familyCode: "CD",
        familySequence: "2",
        salutationDescGlobal: "Miss", firstNameGlobal: "SOMNOK", middleNameGlobal: "", lastNameGlobal: "JAIDEE",
        birthdate: "12/08/2013", deathdate: "", age: "11", genderCode: "F",
        maritalDescGlobal: "Single", marriageDate: "", divorcedDate: "",
        identificationNumber: "1100100001004", passportNo: "-",
        employeeNo: "", isEmp: false, aliveStatus: "Y", hasMatch: false,
      },
    ],
    companionList: [
      {
        title: "Mr.", firstname: "MANOP", middlename: "", lastname: "SUKJAI",
        approvedTimestamp: "01/03/2024", expireDate: "28/02/2025",
        citizenId: "1100200001001", passportNo: "CC345678",
      },
    ],
    fullTooltip: "",
  },
  "10002": {
    employee: {
      txid: "EMP-10002",
      gradeCode: "04",
      positionDescGlobal: "GROUND SERVICES OFFICER",
      aliveStatus: "N",
      maritalDescGlobal: "Single",
      departmentDescGlobal: "GND-B : Ground Services",
      joinDate: "15/05/2000",
      confirmProbationDate: "15/11/2000",
      serviceYearYmd: "24-06-20",
      serviceYearDeductYmd: "24-06-20",
      age: "50",
      dmiFlag: "N",
      terminateDate: "31/12/2023",
      terminateReasonCode: "RET",
      terminateReasonDescGlobal: "Retirement",
      terminateReasonDescLocal: "เกษียณอายุ",
      identificationNumber: "1100100002001",
      deathdate: "",
      soe: "15/05/2000",
      birthdate: "10/03/1975",
      workLocationCode: "CNX",
      personalEmail: "malee@example.com",
      mobileNumber: "0823456789",
      retirementDate: "31/12/2023",
      disciplinaryList: "",
    },
    members: [
      {
        txid: "FAM-10002-01",
        familyCode: "EMP",
        familySequence: "0",
        salutationDescGlobal: "Mrs.", firstNameGlobal: "MALEE", middleNameGlobal: "", lastNameGlobal: "SUKJAI",
        birthdate: "10/03/1975", deathdate: "", age: "50", genderCode: "F",
        maritalDescGlobal: "Single", marriageDate: "", divorcedDate: "",
        identificationNumber: "1100100002001", passportNo: "DD456789",
        employeeNo: "10002", isEmp: true, aliveStatus: "Y", hasMatch: false,
      },
      {
        txid: "FAM-10002-02",
        familyCode: "FE",
        familySequence: "1",
        salutationDescGlobal: "Mr.", firstNameGlobal: "MANOON", middleNameGlobal: "", lastNameGlobal: "SUKJAI",
        birthdate: "01/01/1945", deathdate: "", age: "80", genderCode: "M",
        maritalDescGlobal: "-", marriageDate: "", divorcedDate: "",
        identificationNumber: "1100100002010", passportNo: "-",
        employeeNo: "", isEmp: false, aliveStatus: "Y", hasMatch: false,
      },
      {
        txid: "FAM-10002-03",
        familyCode: "ME",
        familySequence: "1",
        salutationDescGlobal: "Mrs.", firstNameGlobal: "MALAI", middleNameGlobal: "", lastNameGlobal: "SUKJAI",
        birthdate: "05/05/1950", deathdate: "10/10/2020", age: "-", genderCode: "F",
        maritalDescGlobal: "-", marriageDate: "", divorcedDate: "",
        identificationNumber: "1100100002011", passportNo: "-",
        employeeNo: "", isEmp: false, aliveStatus: "N", hasMatch: false,
      },
    ],
    companionList: [],
    fullTooltip: "Retirement/เกษียณอายุ",
  },
}

export function getFamilyInfo(perno: string): FamilyInfoData | null {
  return mockFamilyInfoMap[perno] ?? null
}

// Helper — family code label
export const FAMILY_CODE_LABELS: Record<string, string> = {
  EMP: "Employee", SPOUSE: "Spouse", C: "Child", CD: "Daughter",
  FE: "Father", ME: "Mother", "EX-SPOUSE": "Ex-Spouse",
}