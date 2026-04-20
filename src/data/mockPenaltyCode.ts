import type { CodeDescItem } from "./codeDescItem"

export const mockPenaltyCodes: CodeDescItem[] = [
  { txid: "1",  code: "P01", desc: "No Show",              createdDate: "2024-01-10", createdBy: "ADMIN",  modDate: null,         modBy: null },
  { txid: "2",  code: "P02", desc: "Late Cancellation",    createdDate: "2024-01-10", createdBy: "ADMIN",  modDate: null,         modBy: null },
  { txid: "3",  code: "P03", desc: "Rebooking Fee",        createdDate: "2024-01-11", createdBy: "ADMIN",  modDate: "2024-06-01", modBy: "34145" },
  { txid: "4",  code: "P04", desc: "Upgrade Penalty",      createdDate: "2024-01-12", createdBy: "ADMIN",  modDate: null,         modBy: null },
  { txid: "5",  code: "P05", desc: "Excess Baggage",       createdDate: "2024-02-01", createdBy: "34145",  modDate: null,         modBy: null },
  { txid: "6",  code: "P06", desc: "Date Change Fee",      createdDate: "2024-02-05", createdBy: "34145",  modDate: "2024-08-10", modBy: "ADMIN" },
  { txid: "7",  code: "P07", desc: "Route Change Fee",     createdDate: "2024-03-01", createdBy: "ADMIN",  modDate: null,         modBy: null },
  { txid: "8",  code: "P08", desc: "Refund Processing",    createdDate: "2024-03-15", createdBy: "ADMIN",  modDate: null,         modBy: null },
  { txid: "9",  code: "P09", desc: "Name Change Fee",      createdDate: "2024-04-01", createdBy: "34145",  modDate: null,         modBy: null },
  { txid: "10", code: "P10", desc: "Downgrade Penalty",    createdDate: "2024-04-10", createdBy: "34145",  modDate: "2024-09-01", modBy: "34145" },
]