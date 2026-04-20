// ─── Employee info ────────────────────────────────────────────────────────────
export type TicketByAdminEmployee = {
  perno: string
  employeeName: string
  functionCode: string
  functionName: string
  isActive: "Y" | "N"       // Y = E-Staff, N = Ex-Staff
  terminateCode: string
  isClose: boolean
}

export const mockEmployeeMap: Record<string, TicketByAdminEmployee> = {
  "10001": {
    perno: "10001", employeeName: "Mr. Somchai Jaidee",
    functionCode: "OPS-A", functionName: "OPS-A : Flight Operations Group",
    isActive: "Y", terminateCode: "", isClose: false,
  },
  "10002": {
    perno: "10002", employeeName: "Mrs. Malee Sukjai",
    functionCode: "GND-B", functionName: "GND-B : Ground Services",
    isActive: "N", terminateCode: "RET", isClose: false,
  },
  "10003": {
    perno: "10003", employeeName: "Mr. Prasert Rungrot",
    functionCode: "ENG-C", functionName: "ENG-C : Engineering Department",
    isActive: "Y", terminateCode: "", isClose: true,
  },
}

export function findEmployee(perno: string): TicketByAdminEmployee | null {
  return mockEmployeeMap[perno.trim()] ?? null
}

// ─── STR History ──────────────────────────────────────────────────────────────
export type StrHistorySegmentModel = {
  txId: string
  boardPoint: string
  offPoint: string
  routingZone: string
  depArr: string
  rightOfYear: string
  flightNo: string
  flightDate: string
  segmentNum: string
}

export type StrHistoryTravellerModel = {
  txId: string
  firstname: string
  middlename: string
  lastname: string
  title: string
  familyCode: string
  familySequence: string
  ticketNumber: string
  fare: string
  modBy: string
  modTimestamp: string
  strHistoryTravellerRemark: string
}

export type StrHistoryCouponModel = {
  txid: string
  strHistoryTravellerTxid: string
  strHistorySegmentTxid: string
  couponStatus: string
  couponTimestamp: string
}

export type StrHistoryModel = {
  txId: string
  strNo: string
  perNo: string
  refStrNo: string
  strStatus: string
  strCancelDate: string
  requestedDate: string
  ticketType: string
  entitlementClass: string
  rv: string
  routing: string
  pnr: string
  paymentType: string
  functionName: string
  tel: string
  email: string
  strHistoryRemark: string
  strHistorySegmentModels: StrHistorySegmentModel[]
  strHistoryTravellerModels: StrHistoryTravellerModel[]
  strHistoryCouponModels: StrHistoryCouponModel[]
}

export const mockStrHistoryList: StrHistoryModel[] = [
  {
    txId: "STX001", strNo: "STR001001", perNo: "10001",
    refStrNo: "", strStatus: "A", strCancelDate: "",
    requestedDate: "10/01/2025", ticketType: "R1100", entitlementClass: "",
    rv: "", routing: "BKK-SIN-BKK", pnr: "ABCD01", paymentType: "CC",
    functionName: "OPS-A", tel: "081-000-0001", email: "staff01@example.com",
    strHistoryRemark: "",
    strHistorySegmentModels: [
      { txId: "SEG001A", boardPoint: "BKK", offPoint: "SIN", routingZone: "I", depArr: "0800/1130", rightOfYear: "2025", flightNo: "TG401", flightDate: "10JAN", segmentNum: "1" },
      { txId: "SEG001B", boardPoint: "SIN", offPoint: "BKK", routingZone: "I", depArr: "1400/1530", rightOfYear: "2025", flightNo: "TG402", flightDate: "15JAN", segmentNum: "2" },
    ],
    strHistoryTravellerModels: [
      { txId: "TRV001A", firstname: "SOMCHAI", middlename: "", lastname: "JAIDEE", title: "Mr.", familyCode: "EMP", familySequence: "1", ticketNumber: "2170000000001", fare: "3500", modBy: "ADMIN", modTimestamp: "2025-01-09 10:00:00", strHistoryTravellerRemark: "" },
      { txId: "TRV001B", firstname: "SOMYING", middlename: "", lastname: "JAIDEE", title: "Mrs.", familyCode: "SPOUSE", familySequence: "1", ticketNumber: "2170000000002", fare: "3500", modBy: "", modTimestamp: "", strHistoryTravellerRemark: "" },
    ],
    strHistoryCouponModels: [
      { txid: "CPN001A", strHistoryTravellerTxid: "TRV001A", strHistorySegmentTxid: "SEG001A", couponStatus: "Y", couponTimestamp: "2025-01-09 10:00:00" },
      { txid: "CPN001B", strHistoryTravellerTxid: "TRV001B", strHistorySegmentTxid: "SEG001A", couponStatus: "Y", couponTimestamp: "2025-01-09 10:00:00" },
      { txid: "CPN001C", strHistoryTravellerTxid: "TRV001A", strHistorySegmentTxid: "SEG001B", couponStatus: "", couponTimestamp: "" },
      { txid: "CPN001D", strHistoryTravellerTxid: "TRV001B", strHistorySegmentTxid: "SEG001B", couponStatus: "", couponTimestamp: "" },
    ],
  },
  {
    txId: "STX002", strNo: "STR001002", perNo: "10001",
    refStrNo: "", strStatus: "C", strCancelDate: "20/02/2025",
    requestedDate: "05/02/2025", ticketType: "ZLR1", entitlementClass: "C",
    rv: "R", routing: "BKK-HKG", pnr: "EFGH02", paymentType: "M1",
    functionName: "OPS-A", tel: "081-000-0001", email: "staff01@example.com",
    strHistoryRemark: "cancelled due to schedule change",
    strHistorySegmentModels: [
      { txId: "SEG002A", boardPoint: "BKK", offPoint: "HKG", routingZone: "I", depArr: "2200/0130", rightOfYear: "2025", flightNo: "TG600", flightDate: "05FEB", segmentNum: "1" },
    ],
    strHistoryTravellerModels: [
      { txId: "TRV002A", firstname: "SOMCHAI", middlename: "", lastname: "JAIDEE", title: "Mr.", familyCode: "EMP", familySequence: "1", ticketNumber: "2170000000003", fare: "2800", modBy: "ADMIN", modTimestamp: "2025-02-20 09:00:00", strHistoryTravellerRemark: "" },
    ],
    strHistoryCouponModels: [
      { txid: "CPN002A", strHistoryTravellerTxid: "TRV002A", strHistorySegmentTxid: "SEG002A", couponStatus: "R", couponTimestamp: "2025-02-20 09:00:00" },
    ],
  },
  {
    txId: "STX003", strNo: "STR002001", perNo: "10002",
    refStrNo: "", strStatus: "A", strCancelDate: "",
    requestedDate: "15/03/2025", ticketType: "R2100", entitlementClass: "",
    rv: "", routing: "BKK-NRT-BKK", pnr: "IJKL03", paymentType: "CA",
    functionName: "GND-B", tel: "081-000-0002", email: "staff02@example.com",
    strHistoryRemark: "",
    strHistorySegmentModels: [
      { txId: "SEG003A", boardPoint: "BKK", offPoint: "NRT", routingZone: "I", depArr: "2330/0700", rightOfYear: "2025", flightNo: "TG660", flightDate: "15MAR", segmentNum: "1" },
      { txId: "SEG003B", boardPoint: "NRT", offPoint: "BKK", routingZone: "I", depArr: "0930/1530", rightOfYear: "2025", flightNo: "TG661", flightDate: "22MAR", segmentNum: "2" },
    ],
    strHistoryTravellerModels: [
      { txId: "TRV003A", firstname: "MALEE", middlename: "", lastname: "SUKJAI", title: "Mrs.", familyCode: "EMP", familySequence: "1", ticketNumber: "2170000000004", fare: "6200", modBy: "", modTimestamp: "", strHistoryTravellerRemark: "" },
    ],
    strHistoryCouponModels: [
      { txid: "CPN003A", strHistoryTravellerTxid: "TRV003A", strHistorySegmentTxid: "SEG003A", couponStatus: "Y", couponTimestamp: "2025-03-14 11:00:00" },
      { txid: "CPN003B", strHistoryTravellerTxid: "TRV003A", strHistorySegmentTxid: "SEG003B", couponStatus: "", couponTimestamp: "" },
    ],
  },
]

export function filterStrHistory({
  perNo, strNumber = "", requestedDate = "",
}: { perNo: string; strNumber?: string; requestedDate?: string }) {
  return mockStrHistoryList.filter((s) => {
    if (s.perNo !== perNo) return false
    if (strNumber && !s.strNo.includes(strNumber)) return false
    if (requestedDate && !s.requestedDate.includes(requestedDate)) return false
    return true
  })
}

export function findStrByNo(strNo: string): StrHistoryModel | undefined {
  return mockStrHistoryList.find((s) => s.strNo === strNo)
}

export function paginateList<T>(items: T[], page: number, perPage: number) {
  const totalPages = Math.max(1, Math.ceil(items.length / perPage))
  const safePage   = Math.min(Math.max(1, page), totalPages)
  const start      = (safePage - 1) * perPage
  return { items: items.slice(start, start + perPage), currentPage: safePage, totalPages, perPage }
}

// ─── Ticket On Hand ───────────────────────────────────────────────────────────
export type TicketOnHandAdminItem = {
  ticketNo: string
  passengerName: string
  routing: string
}

export const mockTicketOnHandAdmin: TicketOnHandAdminItem[] = [
  { ticketNo: "2170000000011", passengerName: "SOMCHAI JAIDEE",   routing: "BKK-SIN" },
  { ticketNo: "2170000000012", passengerName: "SOMYING JAIDEE",   routing: "BKK-SIN" },
  { ticketNo: "2170000000013", passengerName: "MALEE SUKJAI",     routing: "BKK-NRT" },
]

// ─── Helpers ──────────────────────────────────────────────────────────────────
export function getStrStatusLabel(status: string): string {
  const map: Record<string, string> = { A: "Active", C: "Cancelled", D: "Deleted", "": "-" }
  return map[status?.trim()] ?? status
}

export function combineTicketType(ticketType: string, entitlementClass: string): string {
  if (!ticketType) return ""
  const t = ticketType.trim()
  if (t.startsWith("Z")) return t.substring(0, 4) + (entitlementClass ?? "")
  return t + (entitlementClass ?? "")
}

export function getFamilyCodeLabel(code: string): string {
  const map: Record<string, string> = {
    EMP: "Employee", SPOUSE: "Spouse", C: "Child", CD: "Daughter",
    FE: "Father", ME: "Mother", "EX-SPOUSE": "Ex-Spouse",
  }
  return map[code?.trim()] ?? code
}

export const COUPON_STATUS_OPTIONS = [
  { value: "Y", label: "Issued" },
  { value: "R", label: "Refunded" },
  { value: "V", label: "Voided" },
  { value: "M", label: "Money" },
]