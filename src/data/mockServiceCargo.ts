export type ServiceCargoItem = {
  txid: string
  perno: string
  airline: string
  serviceType: string
  airportFrom: string
  airportTo: string
  weight: number
  content: string
  reason: string
  cancelBy: string
  cancelDate: string
  modBy: string
  modTimestamp: string
  createdBy: string
  createdTimestamp: string
  approveDate: string
  approvedBy: string
  // modal fetch — employee name/function (loaded async)
  employeeName?: string
  employeeFunction?: string
}

export const SERVICE_TYPES = ["Maintmat", "Service I", "Service II"]

export type CityAirportOption = { code: string; cityName: string }
export const mockCityAirports: CityAirportOption[] = [
  { code: "BKK", cityName: "Bangkok-SBIA" },
  { code: "CNX", cityName: "Chiang Mai" },
  { code: "HKT", cityName: "Phuket" },
  { code: "KBV", cityName: "Krabi" },
  { code: "NRT", cityName: "Tokyo Narita" },
  { code: "SIN", cityName: "Singapore" },
  { code: "HKG", cityName: "Hong Kong" },
  { code: "LHR", cityName: "London Heathrow" },
]

export const mockServiceCargos: ServiceCargoItem[] = [
  {
    txid: "SC001", perno: "10001", airline: "TG", serviceType: "Maintmat",
    airportFrom: "BKK", airportTo: "NRT", weight: 50, content: "Personal Belongings",
    reason: "Luggage too heavy", cancelBy: "", cancelDate: "", modBy: "ADMIN",
    modTimestamp: "2024-06-01 14:00:00", createdBy: "10001", createdTimestamp: "2024-01-10 09:00:00",
    approveDate: "", approvedBy: "",
  },
  {
    txid: "SC002", perno: "10002", airline: "TG", serviceType: "Service I",
    airportFrom: "CNX", airportTo: "BKK", weight: 30, content: "Equipment",
    reason: "Work related", cancelBy: "34145", cancelDate: "2024-03-15",
    modBy: "34145", modTimestamp: "2024-03-15 10:00:00", createdBy: "10002",
    createdTimestamp: "2024-02-01 10:00:00", approveDate: "", approvedBy: "",
  },
  {
    txid: "SC003", perno: "10003", airline: "TG", serviceType: "Service II",
    airportFrom: "HKT", airportTo: "BKK", weight: 80, content: "Spare parts",
    reason: "Maintenance materials", cancelBy: "", cancelDate: "",
    modBy: "", modTimestamp: "", createdBy: "10003", createdTimestamp: "2024-03-01 08:00:00",
    approveDate: "2024-03-02", approvedBy: "ADMIN",
  },
]

export function filterServiceCargos({ persNo = "" }: { persNo?: string }) {
  if (!persNo.trim()) return mockServiceCargos
  return mockServiceCargos.filter((i) => i.perno.includes(persNo.trim()))
}

export function paginateServiceCargos<T>(items: T[], currentPage: number, perPage: number) {
  const totalPages = Math.max(1, Math.ceil(items.length / perPage))
  const safePage   = Math.min(Math.max(1, currentPage), totalPages)
  const start      = (safePage - 1) * perPage
  return { items: items.slice(start, start + perPage), currentPage: safePage, totalPages, perPage }
}