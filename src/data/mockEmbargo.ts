export type EmbargoItem = {
  txId: string
  startDate: string       // "dd/mm/yyyy"
  endDate: string
  ticketTypes: string[]  // ["R1100", "ZLR1"]
  recurring: "Y" | "N"
  cityCodes: string[]    // ["BKK", "CNX"]
  status: "Y" | "N"
  createdTimestamp: string | null
  createdBy: string | null
  modTimestamp: string | null
  modBy: string | null
}

export const TICKET_TYPE_OPTIONS = [
  { value: "R1100",    label: "R1 100%" },
  { value: "R2100",    label: "R2 100%" },
  { value: "R2100-MSP",label: "R2 100% MSP" },
  { value: "ZLR1",     label: "ZLR1" },
  { value: "ZLR1C",    label: "ZLR1C" },
  { value: "ZLR2",     label: "ZLR2" },
  { value: "ZLR2C",    label: "ZLR2C" },
  { value: "ZHR2",     label: "ZHR2" },
  { value: "ZHR2C",    label: "ZHR2C" },
]

export type CityCodeOption = { code: string; cityName: string }

export const mockCityCodeOptions: CityCodeOption[] = [
  { code: "BKK", cityName: "Bangkok" },
  { code: "CNX", cityName: "Chiang Mai" },
  { code: "HKT", cityName: "Phuket" },
  { code: "KBV", cityName: "Krabi" },
  { code: "USM", cityName: "Koh Samui" },
  { code: "NRT", cityName: "Tokyo Narita" },
  { code: "SIN", cityName: "Singapore" },
  { code: "HKG", cityName: "Hong Kong" },
  { code: "LHR", cityName: "London Heathrow" },
  { code: "CDG", cityName: "Paris CDG" },
]

export const mockEmbargos: EmbargoItem[] = [
  {
    txId: "EMB001",
    startDate: "01/12/2024", endDate: "31/12/2024",
    ticketTypes: ["R1100", "ZLR1"], recurring: "N",
    cityCodes: ["BKK", "CNX", "HKT"],
    status: "Y",
    createdTimestamp: "2024-11-01 09:00:00", createdBy: "ADMIN",
    modTimestamp: null, modBy: null,
  },
  {
    txId: "EMB002",
    startDate: "15/12/2024", endDate: "05/01/2025",
    ticketTypes: ["R2100-MSP", "ZLR2"], recurring: "Y",
    cityCodes: ["NRT", "SIN"],
    status: "Y",
    createdTimestamp: "2024-11-05 10:00:00", createdBy: "ADMIN",
    modTimestamp: "2024-11-10 14:00:00", modBy: "34145",
  },
  {
    txId: "EMB003",
    startDate: "20/12/2024", endDate: "10/01/2025",
    ticketTypes: ["ZHR2"], recurring: "N",
    cityCodes: ["HKG", "LHR", "CDG"],
    status: "N",
    createdTimestamp: "2024-11-08 11:00:00", createdBy: "34145",
    modTimestamp: null, modBy: null,
  },
  {
    txId: "EMB004",
    startDate: "01/01/2025", endDate: "31/01/2025",
    ticketTypes: ["R1100", "R2100", "ZLR1"], recurring: "N",
    cityCodes: ["BKK", "USM", "KBV"],
    status: "Y",
    createdTimestamp: "2024-11-15 08:30:00", createdBy: "ADMIN",
    modTimestamp: null, modBy: null,
  },
]

export function filterEmbargos({ keyword = "" }: { keyword?: string }) {
  if (!keyword.trim()) return mockEmbargos
  const kw = keyword.trim().toLowerCase()
  return mockEmbargos.filter(
    (i) =>
      i.startDate.includes(kw) ||
      i.endDate.includes(kw) ||
      i.cityCodes.some((c) => c.toLowerCase().includes(kw)) ||
      i.ticketTypes.some((t) => t.toLowerCase().includes(kw))
  )
}

export function paginateEmbargos<T>(items: T[], currentPage: number, perPage: number) {
  const totalPages = Math.max(1, Math.ceil(items.length / perPage))
  const safePage = Math.min(Math.max(1, currentPage), totalPages)
  const start = (safePage - 1) * perPage
  return { items: items.slice(start, start + perPage), currentPage: safePage, totalPages, perPage }
}