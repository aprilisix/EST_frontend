import type { CodeDescItem } from "./codeDescItem"

export const mockFamilyCodes: CodeDescItem[] = [
  { txid: "1",  code: "A",   desc: "Spouse",             createdDate: "2024-01-10", createdBy: "ADMIN",  modDate: null,         modBy: null },
  { txid: "2",  code: "B",   desc: "Child",              createdDate: "2024-01-10", createdBy: "ADMIN",  modDate: null,         modBy: null },
  { txid: "3",  code: "C",   desc: "Parent",             createdDate: "2024-01-11", createdBy: "ADMIN",  modDate: "2024-06-01", modBy: "34145" },
  { txid: "4",  code: "D",   desc: "Sibling",            createdDate: "2024-01-12", createdBy: "ADMIN",  modDate: null,         modBy: null },
  { txid: "5",  code: "E",   desc: "Parent In Law",      createdDate: "2024-02-01", createdBy: "34145",  modDate: null,         modBy: null },
  { txid: "6",  code: "F",   desc: "Companion",          createdDate: "2024-02-05", createdBy: "34145",  modDate: "2024-08-10", modBy: "ADMIN" },
  { txid: "7",  code: "G",   desc: "Domestic Partner",   createdDate: "2024-03-01", createdBy: "ADMIN",  modDate: null,         modBy: null },
  { txid: "8",  code: "H",   desc: "Dependent Child",    createdDate: "2024-03-15", createdBy: "ADMIN",  modDate: null,         modBy: null },
  { txid: "9",  code: "I",   desc: "Adopted Child",      createdDate: "2024-04-01", createdBy: "34145",  modDate: null,         modBy: null },
  { txid: "10", code: "J",   desc: "Step Child",         createdDate: "2024-04-10", createdBy: "34145",  modDate: "2024-09-01", modBy: "34145" },
  { txid: "11", code: "K",   desc: "Foster Child",       createdDate: "2024-05-01", createdBy: "ADMIN",  modDate: null,         modBy: null },
  { txid: "12", code: "L",   desc: "Ward",               createdDate: "2024-05-15", createdBy: "ADMIN",  modDate: null,         modBy: null },
]