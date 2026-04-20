export type AuthorizeRole = "Super" | "Admin" | "HR" | "Outstation"
export type AuthorizeStatus = "Y" | "N"

export type AuthorizeItem = {
  perNo: string
  staffName: string
  role: AuthorizeRole
  activeStatus: AuthorizeStatus
  createdBy: string
  createdTimestamp: string
  modBy: string | null
  modTimestamp: string | null
}

export const ROLE_OPTIONS: { value: AuthorizeRole; label: string }[] = [
  { value: "Super", label: "Super" },
  { value: "Admin", label: "Admin" },
  { value: "HR", label: "HR" },
  { value: "Outstation", label: "Outstation" },
]

export const STATUS_OPTIONS: { value: AuthorizeStatus; label: string }[] = [
  { value: "Y", label: "Active" },
  { value: "N", label: "Inactive" },
]

export const mockAuthorize: AuthorizeItem[] = [
  {
    perNo: "10001",
    staffName: "SOMCHAI JAIDEE",
    role: "Super",
    activeStatus: "Y",
    createdBy: "ADMIN",
    createdTimestamp: "2024-01-10T09:00:00",
    modBy: "ADMIN",
    modTimestamp: "2024-06-15T14:30:00",
  },
  {
    perNo: "10002",
    staffName: "NITTAYA SOMBOON",
    role: "Admin",
    activeStatus: "Y",
    createdBy: "ADMIN",
    createdTimestamp: "2024-01-12T10:00:00",
    modBy: null,
    modTimestamp: null,
  },
  {
    perNo: "10003",
    staffName: "WANCHAI PREECHA",
    role: "HR",
    activeStatus: "Y",
    createdBy: "10001",
    createdTimestamp: "2024-02-01T08:30:00",
    modBy: "10001",
    modTimestamp: "2024-07-01T11:00:00",
  },
  {
    perNo: "10004",
    staffName: "MALEE THONGDEE",
    role: "HR",
    activeStatus: "N",
    createdBy: "10001",
    createdTimestamp: "2024-02-05T09:15:00",
    modBy: "10002",
    modTimestamp: "2024-08-10T16:00:00",
  },
  {
    perNo: "10005",
    staffName: "PRASERT KANJANA",
    role: "Outstation",
    activeStatus: "Y",
    createdBy: "10002",
    createdTimestamp: "2024-03-01T13:00:00",
    modBy: null,
    modTimestamp: null,
  },
  {
    perNo: "10006",
    staffName: "SUNISA WONGSIRI",
    role: "Outstation",
    activeStatus: "Y",
    createdBy: "10002",
    createdTimestamp: "2024-03-15T10:30:00",
    modBy: "10001",
    modTimestamp: "2024-09-01T09:00:00",
  },
  {
    perNo: "10007",
    staffName: "KRIT MANGMEE",
    role: "Admin",
    activeStatus: "N",
    createdBy: "10001",
    createdTimestamp: "2024-04-01T08:00:00",
    modBy: "10001",
    modTimestamp: "2024-10-01T12:00:00",
  },
  {
    perNo: "10008",
    staffName: "PAVINEE RUNGSRI",
    role: "HR",
    activeStatus: "Y",
    createdBy: "10002",
    createdTimestamp: "2024-04-10T14:00:00",
    modBy: null,
    modTimestamp: null,
  },
]

export function filterAuthorizeItems({ keyword = "" }: { keyword?: string }) {
  if (!keyword.trim()) return mockAuthorize
  const kw = keyword.trim().toLowerCase()
  return mockAuthorize.filter(
    (item) =>
      item.perNo.toLowerCase().includes(kw) ||
      item.staffName.toLowerCase().includes(kw) ||
      item.role.toLowerCase().includes(kw)
  )
}

export function paginateAuthorize<T>(
  items: T[],
  currentPage: number,
  perPage: number
) {
  const totalPages = Math.max(1, Math.ceil(items.length / perPage))
  const totalRecords = items.length
  const safePage = Math.min(Math.max(1, currentPage), totalPages)
  const start = (safePage - 1) * perPage
  return {
    items: items.slice(start, start + perPage),
    currentPage: safePage,
    totalPages,
    totalRecords,
    perPage,
  }
}