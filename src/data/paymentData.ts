// D:\EST_FE\eticket-frontend\src\data\paymentData.ts

export interface PaymentItem {
  txid: string
  createdTimestamp: string
  perNo: string
  epNumber: string | null
  resultStatus: string
  str: string | null
  pnr: string | null
  ticketNumber: string | null
  paymentType: string | null
  channel: string
  paidTimestamp: string | null
  amount: string
  responseTimestamp: string | null
  createdBy: string
  refId: string | null
  txId: string | null
  paymentRemark: string | null
}

export type ResultStatus = "W" | "Y" | "E" | ""
export type Channel = "2C2P" | ""
export type PaymentType = "CA" | "CC" | "M1" | "M2" | "M3" | "M4" | ""

export const resultStatusOptions: { value: ResultStatus; label: string }[] = [
  { value: "", label: "ALL" },
  { value: "W", label: "Waiting for Payment" },
  { value: "Y", label: "Success" },
  { value: "E", label: "Failed" },
]

export const channelOptions: { value: Channel; label: string }[] = [
  { value: "", label: "ALL" },
  { value: "2C2P", label: "2C2P" },
]

export const paymentTypeOptions: { value: PaymentType; label: string }[] = [
  { value: "", label: "ALL" },
  { value: "CA", label: "Cash" },
  { value: "CC", label: "Credit/Debit Card" },
  { value: "M1", label: "Salary deduct 1 Month" },
  { value: "M2", label: "Salary deduct 2 Months" },
  { value: "M3", label: "Salary deduct 3 Months" },
  { value: "M4", label: "Salary deduct 4 Months" },
]

export const mockPaymentData: PaymentItem[] = [
  {
    txid: "pay-001",
    createdTimestamp: "2025-01-10 10:00:00",
    perNo: "100001",
    epNumber: "EP001",
    resultStatus: "Y",
    str: "STR001",
    pnr: "ABC123",
    ticketNumber: "TK-001",
    paymentType: "CC",
    channel: "2C2P",
    paidTimestamp: "2025-01-10 10:05:00",
    amount: "5000.00",
    responseTimestamp: "2025-01-10 10:05:30",
    createdBy: "admin01",
    refId: "REF-001",
    txId: "TX-001",
    paymentRemark: null,
  },
  {
    txid: "pay-002",
    createdTimestamp: "2025-01-11 11:00:00",
    perNo: "100002",
    epNumber: null,
    resultStatus: "W",
    str: null,
    pnr: "DEF456",
    ticketNumber: null,
    paymentType: "CA",
    channel: "2C2P",
    paidTimestamp: null,
    amount: "3000.00",
    responseTimestamp: null,
    createdBy: "admin02",
    refId: null,
    txId: "TX-002",
    paymentRemark: "Pending payment",
  },
  {
    txid: "pay-003",
    createdTimestamp: "2025-01-12 09:30:00",
    perNo: "100003",
    epNumber: "EP003",
    resultStatus: "E",
    str: "STR003",
    pnr: null,
    ticketNumber: "TK-003",
    paymentType: "M1",
    channel: "2C2P",
    paidTimestamp: null,
    amount: "7500.00",
    responseTimestamp: "2025-01-12 09:31:00",
    createdBy: "admin01",
    refId: "REF-003",
    txId: null,
    paymentRemark: "Failed - timeout",
  },
]