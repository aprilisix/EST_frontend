export type ActivityLogItem = {
  txId: string
  createdTimestamp: string
  serverName: string
  appName: string
  perNo: string
  activityRemark: string
  resultType: "W" | "Y" | "E" | ""
  statusCode: string
  str: string
  ticketNumber: string
  pnr: string
  paymentType: string
  epNumber: string
  serverSsid: string
  aipSsid: string
  issuedTimestamp: string
  createdBy: string
}

export type ActivityLogFilters = {
  createTimestamp?: string
  perNo?: string
  resultType?: string
  statusCode?: string
  str?: string
  ticketNo?: string
  pnr?: string
  paymentType?: string
  epNo?: string
  appName?: string
  serverName?: string
  ssid?: string
  aip?: string
  issueTimestamp?: string
  createBy?: string
  txId?: string
}

export const mockActivityLogs: ActivityLogItem[] = [
  { txId: "TXN001", createdTimestamp: "2024-11-20 09:15:32", serverName: "SRV-01", appName: "HREST", perNo: "10001", activityRemark: "Issue ticket success", resultType: "Y", statusCode: "200", str: "STR-2024-001", ticketNumber: "2174123456789", pnr: "ABC123", paymentType: "CC", epNumber: "EP001", serverSsid: "SSID-001", aipSsid: "AIP-001", issuedTimestamp: "2024-11-20 09:15:45", createdBy: "10001" },
  { txId: "TXN002", createdTimestamp: "2024-11-20 10:30:00", serverName: "SRV-01", appName: "HREST", perNo: "10002", activityRemark: "Payment waiting", resultType: "W", statusCode: "102", str: "STR-2024-002", ticketNumber: "2174987654321", pnr: "DEF456", paymentType: "M1", epNumber: "EP002", serverSsid: "SSID-002", aipSsid: "AIP-002", issuedTimestamp: "", createdBy: "10002" },
  { txId: "TXN003", createdTimestamp: "2024-11-21 14:00:00", serverName: "SRV-02", appName: "HREST", perNo: "10003", activityRemark: "Payment failed", resultType: "E", statusCode: "500", str: "STR-2024-003", ticketNumber: "2174555666777", pnr: "GHI789", paymentType: "CC", epNumber: "EP003", serverSsid: "SSID-003", aipSsid: "AIP-003", issuedTimestamp: "", createdBy: "10003" },
  { txId: "TXN004", createdTimestamp: "2024-11-21 15:45:10", serverName: "SRV-01", appName: "HREST", perNo: "10001", activityRemark: "Issue ticket success", resultType: "Y", statusCode: "200", str: "STR-2024-004", ticketNumber: "2174111222333", pnr: "JKL012", paymentType: "CC", epNumber: "EP004", serverSsid: "SSID-001", aipSsid: "AIP-001", issuedTimestamp: "2024-11-21 15:46:00", createdBy: "10001" },
  { txId: "TXN005", createdTimestamp: "2024-11-22 08:20:00", serverName: "SRV-02", appName: "HREST", perNo: "10004", activityRemark: "Issue ticket success", resultType: "Y", statusCode: "200", str: "STR-2024-005", ticketNumber: "2174444555666", pnr: "MNO345", paymentType: "M1", epNumber: "EP005", serverSsid: "SSID-004", aipSsid: "AIP-004", issuedTimestamp: "2024-11-22 08:20:30", createdBy: "10004" },
  { txId: "TXN006", createdTimestamp: "2024-11-22 11:00:00", serverName: "SRV-01", appName: "HREST", perNo: "10005", activityRemark: "Issue ticket success", resultType: "Y", statusCode: "200", str: "STR-2024-006", ticketNumber: "2174777888999", pnr: "PQR678", paymentType: "CC", epNumber: "EP006", serverSsid: "SSID-001", aipSsid: "AIP-001", issuedTimestamp: "2024-11-22 11:01:00", createdBy: "10005" },
  { txId: "TXN007", createdTimestamp: "2024-11-23 13:30:00", serverName: "SRV-02", appName: "HREST", perNo: "10002", activityRemark: "Payment waiting", resultType: "W", statusCode: "102", str: "STR-2024-007", ticketNumber: "2174321654987", pnr: "STU901", paymentType: "M1", epNumber: "EP007", serverSsid: "SSID-002", aipSsid: "AIP-002", issuedTimestamp: "", createdBy: "10002" },
  { txId: "TXN008", createdTimestamp: "2024-11-24 09:00:00", serverName: "SRV-01", appName: "HREST", perNo: "10006", activityRemark: "Issue ticket success", resultType: "Y", statusCode: "200", str: "STR-2024-008", ticketNumber: "2174654321098", pnr: "VWX234", paymentType: "CC", epNumber: "EP008", serverSsid: "SSID-001", aipSsid: "AIP-001", issuedTimestamp: "2024-11-24 09:01:00", createdBy: "10006" },
  { txId: "TXN009", createdTimestamp: "2024-11-25 16:00:00", serverName: "SRV-02", appName: "HREST", perNo: "10003", activityRemark: "Payment failed", resultType: "E", statusCode: "400", str: "STR-2024-009", ticketNumber: "2174098765432", pnr: "YZA567", paymentType: "CC", epNumber: "EP009", serverSsid: "SSID-003", aipSsid: "AIP-003", issuedTimestamp: "", createdBy: "10003" },
  { txId: "TXN010", createdTimestamp: "2024-11-26 10:15:00", serverName: "SRV-01", appName: "HREST", perNo: "10007", activityRemark: "Issue ticket success", resultType: "Y", statusCode: "200", str: "STR-2024-010", ticketNumber: "2174543210987", pnr: "BCD890", paymentType: "M1", epNumber: "EP010", serverSsid: "SSID-001", aipSsid: "AIP-001", issuedTimestamp: "2024-11-26 10:16:00", createdBy: "10007" },
  { txId: "TXN011", createdTimestamp: "2024-11-27 14:30:00", serverName: "SRV-02", appName: "HREST", perNo: "10008", activityRemark: "Issue ticket success", resultType: "Y", statusCode: "200", str: "STR-2024-011", ticketNumber: "2174210987654", pnr: "EFG123", paymentType: "CC", epNumber: "EP011", serverSsid: "SSID-004", aipSsid: "AIP-004", issuedTimestamp: "2024-11-27 14:31:00", createdBy: "10008" },
  { txId: "TXN012", createdTimestamp: "2024-11-28 08:00:00", serverName: "SRV-01", appName: "HREST", perNo: "10001", activityRemark: "Issue ticket success", resultType: "Y", statusCode: "200", str: "STR-2024-012", ticketNumber: "2174876543210", pnr: "HIJ456", paymentType: "CC", epNumber: "EP012", serverSsid: "SSID-001", aipSsid: "AIP-001", issuedTimestamp: "2024-11-28 08:01:00", createdBy: "10001" },
]

export function filterActivityLogs(items: ActivityLogItem[], filters: ActivityLogFilters) {
  return items.filter((i) => {
    if (filters.createTimestamp && !i.createdTimestamp.includes(filters.createTimestamp)) return false
    if (filters.perNo && !i.perNo.toLowerCase().includes(filters.perNo.toLowerCase())) return false
    if (filters.resultType && i.resultType !== filters.resultType) return false
    if (filters.statusCode && !i.statusCode.includes(filters.statusCode)) return false
    if (filters.str && !i.str.toLowerCase().includes(filters.str.toLowerCase())) return false
    if (filters.ticketNo && !i.ticketNumber.includes(filters.ticketNo)) return false
    if (filters.pnr && !i.pnr.toLowerCase().includes(filters.pnr.toLowerCase())) return false
    if (filters.paymentType && i.paymentType !== filters.paymentType) return false
    if (filters.epNo && !i.epNumber.includes(filters.epNo)) return false
    if (filters.appName && !i.appName.toLowerCase().includes(filters.appName.toLowerCase())) return false
    if (filters.serverName && !i.serverName.toLowerCase().includes(filters.serverName.toLowerCase())) return false
    if (filters.ssid && !i.serverSsid.includes(filters.ssid)) return false
    if (filters.aip && !i.aipSsid.includes(filters.aip)) return false
    if (filters.issueTimestamp && !i.issuedTimestamp.includes(filters.issueTimestamp)) return false
    if (filters.createBy && !i.createdBy.includes(filters.createBy)) return false
    if (filters.txId && !i.txId.includes(filters.txId)) return false
    return true
  })
}

export function paginateActivityLogs<T>(items: T[], currentPage: number, perPage: number) {
  const totalPages = Math.max(1, Math.ceil(items.length / perPage))
  const safePage = Math.min(Math.max(1, currentPage), totalPages)
  const start = (safePage - 1) * perPage
  return { items: items.slice(start, start + perPage), currentPage: safePage, totalPages, perPage }
}