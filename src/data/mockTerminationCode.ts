export type TerminationItem = {
  txid: string
  code: string
  desc: string         // name
  yosMin: string
  yosMax: string
  r1100: "Y" | "N"
  r1100d: "Y" | "N"
  r2100: "Y" | "N"
  r2100msp: "Y" | "N"
  zLR1: "Y" | "N"
  zLR2: "Y" | "N"
  zHR2: "Y" | "N"
  status: "Y" | "N"
  // count fields
  r1100Count: string
  r1100DCount: string
  r2100Dom: string
  r2100Inter: string
  r2100MSPDom: string
  r2100MSPInter: string
  zLR1Count: string
  zLR2Count: string
  zHR2Count: string
  // audit
  createdDate: string | null
  createdBy: string | null
  modDate: string | null
  modBy: string | null
}

export const mockTerminationCodes: TerminationItem[] = [
  {
    txid: "1", code: "T01", desc: "Resignation", yosMin: "0", yosMax: "5",
    r1100: "N", r1100d: "Y", r2100: "N", r2100msp: "Y", zLR1: "Y", zLR2: "Y", zHR2: "Y",
    status: "Y",
    r1100Count: "", r1100DCount: "", r2100Dom: "2", r2100Inter: "1",
    r2100MSPDom: "2", r2100MSPInter: "1", zLR1Count: "4", zLR2Count: "4", zHR2Count: "4",
    createdDate: "2024-01-10", createdBy: "ADMIN", modDate: null, modBy: null,
  },
  {
    txid: "2", code: "T02", desc: "Retirement >= 20Y", yosMin: "20", yosMax: "99",
    r1100: "N", r1100d: "Y", r2100: "N", r2100msp: "Y", zLR1: "Y", zLR2: "N", zHR2: "N",
    status: "Y",
    r1100Count: "", r1100DCount: "", r2100Dom: "4", r2100Inter: "4",
    r2100MSPDom: "4", r2100MSPInter: "4", zLR1Count: "8", zLR2Count: "", zHR2Count: "",
    createdDate: "2024-01-10", createdBy: "ADMIN", modDate: "2024-06-01", modBy: "34145",
  },
  {
    txid: "3", code: "T03", desc: "Retirement 15-20Y", yosMin: "15", yosMax: "20",
    r1100: "N", r1100d: "N", r2100: "N", r2100msp: "Y", zLR1: "N", zLR2: "N", zHR2: "N",
    status: "Y",
    r1100Count: "", r1100DCount: "", r2100Dom: "2", r2100Inter: "2",
    r2100MSPDom: "2", r2100MSPInter: "2", zLR1Count: "", zLR2Count: "", zHR2Count: "",
    createdDate: "2024-01-11", createdBy: "ADMIN", modDate: null, modBy: null,
  },
  {
    txid: "4", code: "T04", desc: "Termination < 15Y", yosMin: "0", yosMax: "15",
    r1100: "N", r1100d: "N", r2100: "N", r2100msp: "N", zLR1: "N", zLR2: "N", zHR2: "N",
    status: "N",
    r1100Count: "", r1100DCount: "", r2100Dom: "", r2100Inter: "",
    r2100MSPDom: "", r2100MSPInter: "", zLR1Count: "", zLR2Count: "", zHR2Count: "",
    createdDate: "2024-02-01", createdBy: "34145", modDate: null, modBy: null,
  },
]

export function filterTerminationCodes({ keyword = "" }: { keyword?: string }) {
  if (!keyword.trim()) return mockTerminationCodes
  const kw = keyword.trim().toLowerCase()
  return mockTerminationCodes.filter(
    (i) => i.code.toLowerCase().includes(kw) || i.desc.toLowerCase().includes(kw)
  )
}

export function paginateTerminationCodes<T>(items: T[], currentPage: number, perPage: number) {
  const totalPages = Math.max(1, Math.ceil(items.length / perPage))
  const safePage = Math.min(Math.max(1, currentPage), totalPages)
  const start = (safePage - 1) * perPage
  return { items: items.slice(start, start + perPage), currentPage: safePage, totalPages, perPage }
}