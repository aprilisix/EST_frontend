export interface StaffLevelItem {
  txid: string
  levelType: string
  perNo: string
  level: string
}

export const typeOptions: string[] = ["Type A", "Type B", "Type C"]

export const mockLevelData: StaffLevelItem[] = [
  { txid: "lv-001", levelType: "Type A", perNo: "100001", level: "1" },
  { txid: "lv-002", levelType: "Type A", perNo: "100002", level: "2" },
  { txid: "lv-003", levelType: "Type B", perNo: "100003", level: "3" },
  { txid: "lv-004", levelType: "Type B", perNo: "100004", level: "1" },
  { txid: "lv-005", levelType: "Type C", perNo: "100005", level: "2" },
  { txid: "lv-006", levelType: "Type C", perNo: "100006", level: "3" },
  { txid: "lv-007", levelType: "Type A", perNo: "100007", level: "1" },
  { txid: "lv-008", levelType: "Type B", perNo: "100008", level: "2" },
  { txid: "lv-009", levelType: "Type C", perNo: "100009", level: "3" },
  { txid: "lv-010", levelType: "Type A", perNo: "100010", level: "1" },
]