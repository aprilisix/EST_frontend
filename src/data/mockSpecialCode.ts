import type { CodeDescItem } from "./codeDescItem"

export const mockSpecialCodes: CodeDescItem[] = [
  { txid: "1",  code: "A01", desc: "Staff Travel",          createdDate: "2024-01-10", createdBy: "ADMIN",  modDate: null,         modBy: null },
  { txid: "2",  code: "A02", desc: "Family Travel",         createdDate: "2024-01-10", createdBy: "ADMIN",  modDate: null,         modBy: null },
  { txid: "3",  code: "B01", desc: "Business Class",        createdDate: "2024-01-11", createdBy: "ADMIN",  modDate: "2024-06-01", modBy: "34145" },
  { txid: "4",  code: "B02", desc: "Economy Class",         createdDate: "2024-01-12", createdBy: "ADMIN",  modDate: null,         modBy: null },
  { txid: "5",  code: "C01", desc: "Companion Travel",      createdDate: "2024-02-01", createdBy: "34145",  modDate: null,         modBy: null },
  { txid: "6",  code: "D01", desc: "Duty Travel",           createdDate: "2024-02-05", createdBy: "34145",  modDate: "2024-08-10", modBy: "ADMIN" },
  { txid: "7",  code: "E01", desc: "Emergency Travel",      createdDate: "2024-03-01", createdBy: "ADMIN",  modDate: null,         modBy: null },
  { txid: "8",  code: "F01", desc: "Frequent Flyer",        createdDate: "2024-03-15", createdBy: "ADMIN",  modDate: null,         modBy: null },
]