// D:\EST_FE\eticket-frontend\src\data\generalData.ts

export interface GeneralSettingItem {
  key: string
  label: string
  showPersonalId: boolean
  superAdminOnly: boolean
  jobType?: string
  inputId?: string
  buttonId?: string
}

export interface RightsOfYearData {
  txid: string
  year: string
  endDate: string
  activeStatus: "Y" | "N" | ""
}

export interface AdminEmailData {
  txid: string
  email: string
  activeStatus: "Y" | "N" | ""
}

export const mockRightsOfYear: RightsOfYearData = {
  txid: "txid-001",
  year: "2025",
  endDate: "31/12/2025",
  activeStatus: "Y",
}

export const mockAdminEmail: AdminEmailData = {
  txid: "txid-002",
  email: "admin@company.com,hr@company.com",
  activeStatus: "Y",
}

export const generalSettingRows: GeneralSettingItem[] = [
  {
    key: "RIGHTS_OF_YEAR",
    label: "RIGHTS_OF_YEAR",
    showPersonalId: false,
    superAdminOnly: true,
  },
  {
    key: "ADMIN_EMAIL",
    label: "ADMIN_EMAIL",
    showPersonalId: false,
    superAdminOnly: true,
  },
  {
    key: "SyncExStaff",
    label: "SyncExStaff",
    showPersonalId: false,
    superAdminOnly: true,
    jobType: "SyncExStaff",
  },
  {
    key: "RegisterChild",
    label: "RegisterChild",
    showPersonalId: true,
    superAdminOnly: false,
    jobType: "RegisterChild",
    inputId: "register-child",
  },
  {
    key: "RemoveChildActive",
    label: "Remove Child > 3 (Active)",
    showPersonalId: true,
    superAdminOnly: true,
    jobType: "RemoveChildActive",
    inputId: "remove-child-active",
  },
  {
    key: "RemoveChildExStaff",
    label: "Remove Child > 3 (Ex-Staff)",
    showPersonalId: true,
    superAdminOnly: true,
    jobType: "RemoveChildExStaff",
    inputId: "remove-child-ex-staff",
  },
  {
    key: "UpdateFamilyPerno",
    label: "UpdateFamilyPerno",
    showPersonalId: false,
    superAdminOnly: true,
    jobType: "UpdateFamilyPerno",
  },
  {
    key: "GenerateTicketEStaff",
    label: "Generate Ticket Rights for E-Staff",
    showPersonalId: true,
    superAdminOnly: true,
    jobType: "GenerateTicketE-Staff",
    inputId: "generate-ticket-rights-e-staff",
    buttonId: "btn-e-staff",
  },
  {
    key: "GenerateTicketExStaff",
    label: "Generate Ticket Rights for EX-Staff",
    showPersonalId: true,
    superAdminOnly: true,
    jobType: "GenerateTicketEx-Staff",
    inputId: "generate-ticket-rights-ex-staff",
    buttonId: "btn-ex-staff",
  },
]