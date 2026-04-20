// ─── TicketByAdmin — search result (mock employee info) ──────────────────────
export type EmployeeInfo = {
  employeeNo: string
  firstNameGlobal: string
  lastNameGlobal: string
  departmentDescGlobal: string
  success: boolean
}

export const mockEmployees: Record<string, EmployeeInfo> = {
  "10001": { employeeNo: "10001", firstNameGlobal: "KUNANONT", lastNameGlobal: "PHROMMALHA", departmentDescGlobal: "BKKIS-B", success: true },
  "10002": { employeeNo: "10002", firstNameGlobal: "PORN-NI",  lastNameGlobal: "BOONPIT",    departmentDescGlobal: "BKKIS-C", success: true },
  "10003": { employeeNo: "10003", firstNameGlobal: "WIRAT",    lastNameGlobal: "SUKHOTHAI",  departmentDescGlobal: "ENGR-A",  success: true },
  "BAD01": { employeeNo: "BAD01", firstNameGlobal: "",          lastNameGlobal: "",            departmentDescGlobal: "",        success: false }, // disciplinary code
}

export function searchEmployee(perNo: string): EmployeeInfo | null {
  return mockEmployees[perNo.trim().toUpperCase()] ?? null
}