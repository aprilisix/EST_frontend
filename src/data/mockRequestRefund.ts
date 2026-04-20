export type RefundItem = {
  ticketNumber: string
  strNo: string
  firstname: string
  lastname: string
  perno: string
  email: string | null
  modTimestamp: string
}

export const mockRequestRefund: RefundItem[] = [
  {
    ticketNumber: "2174123456789",
    strNo: "STR-2024-001",
    firstname: "Somchai",
    lastname: "Jaidee",
    perno: "10001",
    email: "somchai.j@thaiairways.com",
    modTimestamp: "2024-11-20T14:30:00",
  },
  {
    ticketNumber: "2174987654321",
    strNo: "STR-2024-002",
    firstname: "Nittaya",
    lastname: "Somboon",
    perno: "10002",
    email: "nittaya.s@thaiairways.com",
    modTimestamp: "2024-11-21T09:15:00",
  },
  {
    ticketNumber: "2174555666777",
    strNo: "STR-2024-003",
    firstname: "Wanchai",
    lastname: "Preecha",
    perno: "10003",
    email: "",
    modTimestamp: "2024-11-22T11:00:00",
  },
  {
    ticketNumber: "2174111222333",
    strNo: "STR-2024-004",
    firstname: "Malee",
    lastname: "Thongdee",
    perno: "10004",
    email: "malee.t@thaiairways.com",
    modTimestamp: "2024-11-23T16:45:00",
  },
  {
    ticketNumber: "2174444555666",
    strNo: "STR-2024-005",
    firstname: "Prasert",
    lastname: "Kanjana",
    perno: "10005",
    email: null,
    modTimestamp: "2024-11-24T08:20:00",
  },
  {
    ticketNumber: "2174777888999",
    strNo: "STR-2024-006",
    firstname: "Sunisa",
    lastname: "Wongsiri",
    perno: "10006",
    email: "sunisa.w@thaiairways.com",
    modTimestamp: "2024-11-25T13:10:00",
  },
  {
    ticketNumber: "2174321654987",
    strNo: "STR-2024-007",
    firstname: "Krit",
    lastname: "Mangmee",
    perno: "10007",
    email: "krit.m@thaiairways.com",
    modTimestamp: "2024-11-26T10:00:00",
  },
  {
    ticketNumber: "2174654321098",
    strNo: "STR-2024-008",
    firstname: "Pavinee",
    lastname: "Rungsri",
    perno: "10008",
    email: null,
    modTimestamp: "2024-11-27T15:30:00",
  },
  {
    ticketNumber: "2174098765432",
    strNo: "STR-2024-009",
    firstname: "Teerasak",
    lastname: "Boonnak",
    perno: "10009",
    email: "teerasak.b@thaiairways.com",
    modTimestamp: "2024-11-28T12:00:00",
  },
  {
    ticketNumber: "2174543210987",
    strNo: "STR-2024-010",
    firstname: "Arunee",
    lastname: "Chaiyasit",
    perno: "10010",
    email: "arunee.c@thaiairways.com",
    modTimestamp: "2024-11-29T09:45:00",
  },
  {
    ticketNumber: "2174210987654",
    strNo: "STR-2024-011",
    firstname: "Natthapol",
    lastname: "Srisuk",
    perno: "10011",
    email: "",
    modTimestamp: "2024-11-30T14:00:00",
  },
  {
    ticketNumber: "2174876543210",
    strNo: "STR-2024-012",
    firstname: "Duangjai",
    lastname: "Pattana",
    perno: "10012",
    email: "duangjai.p@thaiairways.com",
    modTimestamp: "2024-12-01T11:20:00",
  },
]

export function filterRefundItems({
  perno = "",
  ticketNo = "",
  date = "",
}: {
  perno?: string
  ticketNo?: string
  date?: string
}) {
  return mockRequestRefund.filter((item) => {
    const matchPerno = perno
      ? item.perno.toLowerCase().includes(perno.toLowerCase())
      : true
    const matchTicket = ticketNo
      ? item.ticketNumber.toLowerCase().includes(ticketNo.toLowerCase())
      : true
    const matchDate = date
      ? item.modTimestamp.startsWith(date)
      : true
    return matchPerno && matchTicket && matchDate
  })
}

export function paginateItems<T>(
  items: T[],
  currentPage: number,
  perPage: number
) {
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