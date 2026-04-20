export type WorkLocationItem = {
  txid: string
  perno: string                  // functionKey
  workLocation: "HKT" | "KBV"   // configValue
  status: "Y" | "N"             // activeStatus
  createdTimestamp: string | null
  createdBy: string | null
  modTimestamp: string | null
  modBy: string | null
}

export const WORK_LOCATION_OPTIONS = ["HKT", "KBV"] as const

export const mockWorkLocations: WorkLocationItem[] = [
  { txid: "1", perno: "10001", workLocation: "HKT", status: "Y", createdTimestamp: "2024-01-10 09:00:00", createdBy: "ADMIN",  modTimestamp: null,                  modBy: null },
  { txid: "2", perno: "10002", workLocation: "KBV", status: "Y", createdTimestamp: "2024-01-11 10:00:00", createdBy: "ADMIN",  modTimestamp: "2024-06-01 14:30:00",  modBy: "34145" },
  { txid: "3", perno: "10003", workLocation: "HKT", status: "N", createdTimestamp: "2024-02-01 08:30:00", createdBy: "34145",  modTimestamp: null,                  modBy: null },
  { txid: "4", perno: "10004", workLocation: "KBV", status: "Y", createdTimestamp: "2024-02-05 13:00:00", createdBy: "34145",  modTimestamp: "2024-08-10 16:00:00",  modBy: "ADMIN" },
  { txid: "5", perno: "10005", workLocation: "HKT", status: "Y", createdTimestamp: "2024-03-01 09:15:00", createdBy: "ADMIN",  modTimestamp: null,                  modBy: null },
]

function nullSafe(v: string | null | undefined) {
  if (!v || v.toUpperCase() === "NULL") return ""
  return v
}

export function filterWorkLocations({ keyword = "" }: { keyword?: string }) {
  if (!keyword.trim()) return mockWorkLocations
  const kw = keyword.trim().toLowerCase()
  return mockWorkLocations.filter(
    (i) => i.perno.toLowerCase().includes(kw) || i.workLocation.toLowerCase().includes(kw)
  )
}

export function paginateWorkLocations<T>(items: T[], currentPage: number, perPage: number) {
  const totalPages = Math.max(1, Math.ceil(items.length / perPage))
  const safePage = Math.min(Math.max(1, currentPage), totalPages)
  const start = (safePage - 1) * perPage
  return { items: items.slice(start, start + perPage), currentPage: safePage, totalPages, perPage }
}