export type RouteItem = {
  txid: string
  from: string
  to: string
  startDate: string
  endDate: string
  status: "Y" | "N"
  createdDate: string | null
  createdBy: string | null
  modDate: string | null
  modBy: string | null
}

export type SortField = "from" | "to" | "startDate" | "endDate" | "status" | "createdDatetime" | "createdby" | "changedDatetime" | "changedby"
export type SortOrder = "asc" | "desc"

export const mockRoutes: RouteItem[] = [
  { txid: "1",  from: "BKK", to: "CNX", startDate: "01/01/2024", endDate: "31/12/2024", status: "Y", createdDate: "2024-01-10", createdBy: "ADMIN",  modDate: null,         modBy: null },
  { txid: "2",  from: "BKK", to: "HKT", startDate: "01/01/2024", endDate: "31/12/2024", status: "Y", createdDate: "2024-01-10", createdBy: "ADMIN",  modDate: null,         modBy: null },
  { txid: "3",  from: "BKK", to: "NRT", startDate: "01/02/2024", endDate: "30/11/2024", status: "Y", createdDate: "2024-01-11", createdBy: "ADMIN",  modDate: "2024-06-01", modBy: "34145" },
  { txid: "4",  from: "BKK", to: "SIN", startDate: "01/01/2024", endDate: "31/12/2024", status: "Y", createdDate: "2024-01-12", createdBy: "ADMIN",  modDate: null,         modBy: null },
  { txid: "5",  from: "BKK", to: "LHR", startDate: "01/03/2024", endDate: "30/09/2024", status: "N", createdDate: "2024-02-01", createdBy: "34145",  modDate: null,         modBy: null },
  { txid: "6",  from: "CNX", to: "BKK", startDate: "01/01/2024", endDate: "31/12/2024", status: "Y", createdDate: "2024-02-05", createdBy: "34145",  modDate: "2024-08-10", modBy: "ADMIN" },
  { txid: "7",  from: "HKT", to: "BKK", startDate: "01/01/2024", endDate: "31/12/2024", status: "Y", createdDate: "2024-03-01", createdBy: "ADMIN",  modDate: null,         modBy: null },
  { txid: "8",  from: "NRT", to: "BKK", startDate: "01/02/2024", endDate: "30/11/2024", status: "Y", createdDate: "2024-03-15", createdBy: "ADMIN",  modDate: null,         modBy: null },
  { txid: "9",  from: "SIN", to: "BKK", startDate: "01/01/2024", endDate: "31/12/2024", status: "Y", createdDate: "2024-04-01", createdBy: "34145",  modDate: null,         modBy: null },
  { txid: "10", from: "LHR", to: "BKK", startDate: "01/03/2024", endDate: "30/09/2024", status: "N", createdDate: "2024-04-10", createdBy: "34145",  modDate: "2024-09-01", modBy: "34145" },
  { txid: "11", from: "BKK", to: "CDG", startDate: "01/04/2024", endDate: "31/10/2024", status: "Y", createdDate: "2024-05-01", createdBy: "ADMIN",  modDate: null,         modBy: null },
  { txid: "12", from: "BKK", to: "HKG", startDate: "01/01/2024", endDate: "31/12/2024", status: "Y", createdDate: "2024-05-15", createdBy: "ADMIN",  modDate: null,         modBy: null },
]

function nullSafe(val: string | null | undefined) {
  if (!val || val === "null" || val === "NULL") return ""
  return val
}

export function filterRoutes({ keyword = "" }: { keyword?: string }) {
  if (!keyword.trim()) return mockRoutes
  const kw = keyword.trim().toLowerCase()
  return mockRoutes.filter(
    (i) =>
      i.from.toLowerCase().includes(kw) ||
      i.to.toLowerCase().includes(kw) ||
      i.status.toLowerCase().includes(kw)
  )
}

export function sortRoutes(items: RouteItem[], sortBy: SortField | "", sortOrder: SortOrder): RouteItem[] {
  if (!sortBy) return items
  return [...items].sort((a, b) => {
    let aVal = ""
    let bVal = ""
    switch (sortBy) {
      case "from":            aVal = nullSafe(a.from);        bVal = nullSafe(b.from);        break
      case "to":              aVal = nullSafe(a.to);          bVal = nullSafe(b.to);          break
      case "startDate":       aVal = nullSafe(a.startDate);   bVal = nullSafe(b.startDate);   break
      case "endDate":         aVal = nullSafe(a.endDate);     bVal = nullSafe(b.endDate);     break
      case "status":          aVal = nullSafe(a.status);      bVal = nullSafe(b.status);      break
      case "createdDatetime": aVal = nullSafe(a.createdDate); bVal = nullSafe(b.createdDate); break
      case "createdby":       aVal = nullSafe(a.createdBy);   bVal = nullSafe(b.createdBy);   break
      case "changedDatetime": aVal = nullSafe(a.modDate);     bVal = nullSafe(b.modDate);     break
      case "changedby":       aVal = nullSafe(a.modBy);       bVal = nullSafe(b.modBy);       break
    }
    const cmp = aVal.localeCompare(bVal)
    return sortOrder === "asc" ? cmp : -cmp
  })
}

export function paginateRoutes<T>(items: T[], currentPage: number, perPage: number) {
  const totalPages = Math.max(1, Math.ceil(items.length / perPage))
  const safePage = Math.min(Math.max(1, currentPage), totalPages)
  const start = (safePage - 1) * perPage
  return {
    items: items.slice(start, start + perPage),
    currentPage: safePage,
    totalPages,
    perPage,
  }
}