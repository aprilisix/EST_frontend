// D:\EST_FE\eticket-frontend\src\data\priorityData.ts

export interface PriorityInfoItem {
  txid: string
  systemName: string
  fareBasisCode: string
  empLevel: string
  rbd: string
  priorityClass: string
  onloadPriority: string
  onloadPriorityCode: string
  regradePriority: string
  regradeCabin: string
}

export const SYSTEM_ESTAFF = "E-Staff"
export const SYSTEM_EXSTAFF = "EX-Staff"

export const systemOptions = [SYSTEM_ESTAFF, SYSTEM_EXSTAFF]

export const mockPriorityData: PriorityInfoItem[] = [
  {
    txid: "pri-001",
    systemName: "E-Staff",
    fareBasisCode: "Y",
    empLevel: "1",
    rbd: "Y",
    priorityClass: "F",
    onloadPriority: "1",
    onloadPriorityCode: "OP1",
    regradePriority: "2",
    regradeCabin: "C",
  },
  {
    txid: "pri-002",
    systemName: "E-Staff",
    fareBasisCode: "B",
    empLevel: "2",
    rbd: "B",
    priorityClass: "C",
    onloadPriority: "2",
    onloadPriorityCode: "OP2",
    regradePriority: "3",
    regradeCabin: "Y",
  },
  {
    txid: "pri-003",
    systemName: "EX-Staff",
    fareBasisCode: "M",
    empLevel: "3",
    rbd: "M",
    priorityClass: "Y",
    onloadPriority: "3",
    onloadPriorityCode: "OP3",
    regradePriority: "4",
    regradeCabin: "Y",
  },
  {
    txid: "pri-004",
    systemName: "EX-Staff",
    fareBasisCode: "K",
    empLevel: "1",
    rbd: "K",
    priorityClass: "C",
    onloadPriority: "1",
    onloadPriorityCode: "OP1",
    regradePriority: "2",
    regradeCabin: "F",
  },
]