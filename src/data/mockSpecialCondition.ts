// ─── Special Code options (จาก SpecialConditionForm JSP) ─────────────────────
export type SpecialCodeOption = { code: string; desc: string }

export const mockSpecialCodes: SpecialCodeOption[] = [
  { code: "NOCHILD",    desc: "ห้ามออกตั๋วบุตร" },
  { code: "NOFAMILY",   desc: "ห้ามออกตั๋วครอบครัว" },
  { code: "NOTICKET",   desc: "ห้ามออกตั๋วทุกประเภท" },
  { code: "VIPONLY",    desc: "สิทธิพิเศษ VIP เท่านั้น" },
  { code: "SUSPEND",    desc: "พักสิทธิชั่วคราว" },
]

// ─── Ticket Type options (จาก SpecialConditionForm JSP) ──────────────────────
export const TICKET_TYPE_OPTIONS = [
  { value: "ALL",      label: "ALL" },
  { value: "R1100",    label: "R1 100%" },
  { value: "R2100",    label: "R2 100%" },
  { value: "R2100-MSP",label: "R2 100% MSP" },
  { value: "ZLR1",     label: "ZLR1" },
  { value: "ZLR1C",    label: "ZLR1C" },
  { value: "ZLR1U",    label: "ZLR1U" },
  { value: "ZLR2",     label: "ZLR2" },
  { value: "ZLR2C",    label: "ZLR2C" },
  { value: "ZLR2U",    label: "ZLR2U" },
  { value: "ZHR2",     label: "ZHR2" },
  { value: "ZHR2C",    label: "ZHR2C" },
  { value: "ZHR2U",    label: "ZHR2U" },
]

// ─── Family member (ThaiTouchModel) ──────────────────────────────────────────
export type FamilyMember = {
  identification: string   // identification_number
  firstName: string
  middleName: string
  lastName: string
  familyCode: string       // "Child"
  employeeNo: string       // TG ID
}

// ─── Special Condition record ─────────────────────────────────────────────────
export type SpecialConditionItem = {
  txId: string
  perNo: string
  staffName: string
  function: string
  specialCode: string
  ticketType: string        // comma-separated e.g. "R1100,ZLR1"
  startDate: string
  endDate: string
  familyId: string          // comma-separated identification numbers
  specialRemark: string
  createdTimestamp: string | null
  createdBy: string | null
  modTimestamp: string | null
  modBy: string | null
}

export const mockSpecialConditions: SpecialConditionItem[] = [
  {
    txId: "SC001", perNo: "10001", staffName: "PHROMMALHA/KUNANONT",
    function: "Cabin Crew", specialCode: "NOCHILD", ticketType: "ALL",
    startDate: "01/01/2024", endDate: "31/12/2024", familyId: "ID001",
    specialRemark: "ห้ามขอใช้สิทธิ์ออกตั๋ว ทั้งพนักงาน และครอบครัว ค้างชำระ",
    createdTimestamp: "2024-01-10 09:00:00", createdBy: "ADMIN",
    modTimestamp: null, modBy: null,
  },
  {
    txId: "SC002", perNo: "10002", staffName: "BOONPIT/PORN-NI",
    function: "Ground Staff", specialCode: "NOFAMILY", ticketType: "R1100,ZLR1",
    startDate: "15/03/2024", endDate: "15/06/2024", familyId: "",
    specialRemark: "ระงับสิทธิครอบครัวชั่วคราว",
    createdTimestamp: "2024-03-15 10:00:00", createdBy: "34145",
    modTimestamp: "2024-04-01 14:00:00", modBy: "ADMIN",
  },
  {
    txId: "SC003", perNo: "10003", staffName: "SUKHOTHAI/WIRAT",
    function: "Engineer", specialCode: "SUSPEND", ticketType: "R1100",
    startDate: "01/06/2024", endDate: "", familyId: "ID003,ID004",
    specialRemark: "พักสิทธิระหว่างสอบสวน",
    createdTimestamp: "2024-06-01 08:00:00", createdBy: "ADMIN",
    modTimestamp: null, modBy: null,
  },
  {
    txId: "SC004", perNo: "20001", staffName: "CHAROENWONG/SUDA",
    function: "Ex-Staff", specialCode: "NOTICKET", ticketType: "ALL",
    startDate: "10/07/2024", endDate: "10/07/2025", familyId: "",
    specialRemark: "",
    createdTimestamp: "2024-07-10 11:00:00", createdBy: "34145",
    modTimestamp: null, modBy: null,
  },
]

// ─── Mock family list per perno ───────────────────────────────────────────────
export const mockFamilyByPerno: Record<string, FamilyMember[]> = {
  "10001": [
    { identification: "ID001", firstName: "JUNIOR", middleName: "", lastName: "PHROMMALHA", familyCode: "Child", employeeNo: "TG001" },
    { identification: "ID002", firstName: "LITTLE", middleName: "", lastName: "PHROMMALHA", familyCode: "Child", employeeNo: "TG002" },
  ],
  "10003": [
    { identification: "ID003", firstName: "NONG",   middleName: "", lastName: "SUKHOTHAI",  familyCode: "Child", employeeNo: "TG003" },
    { identification: "ID004", firstName: "NAM",    middleName: "", lastName: "SUKHOTHAI",  familyCode: "Child", employeeNo: "TG004" },
    { identification: "ID005", firstName: "FERN",   middleName: "", lastName: "SUKHOTHAI",  familyCode: "Child", employeeNo: "TG005" },
  ],
}

// ─── Helpers ──────────────────────────────────────────────────────────────────
export function filterSpecialConditions({
  keyword = "", specialCode = "",
}: { keyword?: string; specialCode?: string }) {
  return mockSpecialConditions.filter((i) => {
    if (keyword && !i.perNo.includes(keyword) && !i.staffName.toLowerCase().includes(keyword.toLowerCase())) return false
    if (specialCode && specialCode !== "ALL" && i.specialCode !== specialCode) return false
    return true
  })
}

export function paginateSpecialConditions<T>(items: T[], currentPage: number, perPage: number) {
  const totalPages = Math.max(1, Math.ceil(items.length / perPage))
  const safePage   = Math.min(Math.max(1, currentPage), totalPages)
  const start      = (safePage - 1) * perPage
  return { items: items.slice(start, start + perPage), currentPage: safePage, totalPages, perPage }
}

export function getFamilyByPerno(perNo: string): FamilyMember[] {
  return mockFamilyByPerno[perNo] ?? []
}

export function getSpecialConditionByTxId(txId: string): SpecialConditionItem | undefined {
  return mockSpecialConditions.find((i) => i.txId === txId)
}