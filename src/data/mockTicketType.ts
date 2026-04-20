export type TicketTypeItem = {
  txid: string
  ticketType: string
  subType: string
  desc: string
  category: string
  cargo: string
  // condition fields
  employeeType: string   // comma-separated bits "Y,N,Y,N,N,N,N,N"
  issue: string
  child: "Y" | "N"
  childMin: string
  childMax: string
  marital: string
  spouse: "Y" | "N"
  father: "Y" | "N"
  mother: "Y" | "N"
  status: string
  // quota
  empDom: string; empInter: string; empTotal: string
  childDom: string; childInter: string; childTotal: string
  spDom: string; spInter: string; spTotal: string
  fatherDom: string; fatherInter: string; fatherTotal: string
  motherDom: string; motherInter: string; motherTotal: string
  comDom: string; comInter: string; comTotal: string
  // dates
  startDate: string; endDate: string
  yearMin: string; yearMax: string
  repeatDay: string; isAppend: string; ticketType1A: string
  remark: string
  createdTimestamp: string | null
  modTimestamp: string | null
  createdBy: string | null
  modBy: string | null
}

export const mockTicketTypes: TicketTypeItem[] = [
  {
    txid: "1", ticketType: "ID00", subType: "01", desc: "ID00 Staff Free", category: "ID", cargo: "N",
    employeeType: "Y,N,N,N,N,N,N,N", issue: "Y", child: "Y", childMin: "0", childMax: "2", marital: "N",
    spouse: "Y", father: "N", mother: "N", status: "Y",
    empDom: "4", empInter: "4", empTotal: "8", childDom: "2", childInter: "2", childTotal: "4",
    spDom: "2", spInter: "2", spTotal: "4", fatherDom: "0", fatherInter: "0", fatherTotal: "0",
    motherDom: "0", motherInter: "0", motherTotal: "0", comDom: "0", comInter: "0", comTotal: "0",
    startDate: "01/01/2024", endDate: "31/12/2024", yearMin: "0", yearMax: "99",
    repeatDay: "365", isAppend: "N", ticketType1A: "ID00", remark: "",
    createdTimestamp: "2024-01-10 09:00:00", modTimestamp: null, createdBy: "ADMIN", modBy: null,
  },
  {
    txid: "2", ticketType: "ID50", subType: "01", desc: "ID50 Staff 50%", category: "ID", cargo: "N",
    employeeType: "Y,Y,N,N,N,N,N,N", issue: "Y", child: "Y", childMin: "0", childMax: "2", marital: "N",
    spouse: "Y", father: "N", mother: "N", status: "Y",
    empDom: "4", empInter: "4", empTotal: "8", childDom: "2", childInter: "2", childTotal: "4",
    spDom: "2", spInter: "2", spTotal: "4", fatherDom: "0", fatherInter: "0", fatherTotal: "0",
    motherDom: "0", motherInter: "0", motherTotal: "0", comDom: "0", comInter: "0", comTotal: "0",
    startDate: "01/01/2024", endDate: "31/12/2024", yearMin: "0", yearMax: "99",
    repeatDay: "365", isAppend: "N", ticketType1A: "ID50", remark: "",
    createdTimestamp: "2024-01-10 09:00:00", modTimestamp: "2024-06-01 14:00:00", createdBy: "ADMIN", modBy: "34145",
  },
  {
    txid: "3", ticketType: "ID90", subType: "01", desc: "ID90 Staff 90%", category: "ID", cargo: "N",
    employeeType: "Y,N,Y,N,N,N,N,N", issue: "Y", child: "N", childMin: "0", childMax: "0", marital: "N",
    spouse: "N", father: "N", mother: "N", status: "Y",
    empDom: "2", empInter: "2", empTotal: "4", childDom: "0", childInter: "0", childTotal: "0",
    spDom: "0", spInter: "0", spTotal: "0", fatherDom: "0", fatherInter: "0", fatherTotal: "0",
    motherDom: "0", motherInter: "0", motherTotal: "0", comDom: "0", comInter: "0", comTotal: "0",
    startDate: "01/01/2024", endDate: "31/12/2024", yearMin: "0", yearMax: "99",
    repeatDay: "365", isAppend: "N", ticketType1A: "ID90", remark: "",
    createdTimestamp: "2024-01-11 10:00:00", modTimestamp: null, createdBy: "ADMIN", modBy: null,
  },
]

export function filterTicketTypes({ keyword = "" }: { keyword?: string }) {
  if (!keyword.trim()) return mockTicketTypes
  const kw = keyword.trim().toLowerCase()
  return mockTicketTypes.filter(
    (i) => i.ticketType.toLowerCase().includes(kw) || i.desc.toLowerCase().includes(kw)
  )
}

export function paginateTicketTypes<T>(items: T[], currentPage: number, perPage: number) {
  const totalPages = Math.max(1, Math.ceil(items.length / perPage))
  const safePage = Math.min(Math.max(1, currentPage), totalPages)
  const start = (safePage - 1) * perPage
  return { items: items.slice(start, start + perPage), currentPage: safePage, totalPages, perPage }
}