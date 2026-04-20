// ============================================================
// Shared / common
// ============================================================
export interface PaginationMeta {
  currentPage: number;
  perPage: number;
  totalPages: number;
  totalResults?: number;
}

// ============================================================
// STR Report
// ============================================================
export interface StrHistoryModel {
  perNo: string;
  familyCode: string;
  title?: string;
  firstName?: string;
  middleName?: string;
  lastName?: string;
  age?: number;
  pnr?: string;
  requestedDate?: string;
  sector?: string;
  routingZone?: string;
  deductZone?: string;
  ticketType?: string;
  entitlementClass?: string;
  ticketSubType?: string;
  paymentType?: string;
  ticketNo?: string;
  strNo?: string;
  functionName?: string;
  positionName?: string;
  empLevel?: string;
  routing?: string;
  ticketFare?: number;
  strStatus?: string;
  strCancelDate?: string;
  familySequence?: string;
  flightNo?: string;
  flightDate?: string;
  rightOfYear?: string;
  deductRight?: string;
  couponTimestamp?: string;
  couponStatus?: string;
  segmentNumber?: string;
  terminateDate?: string;
  terminateCode?: string;
  empAge?: string;
  empYos?: string;
  createdBy?: string;
  requestedBy?: string;
  // Refund report extra fields
  depArr?: string;
}

export interface StrReportFilters {
  startDate?: string;
  endDate?: string;
  paymentType?: string;
  ticketType?: string;
  couponStatus?: string;
  perNo?: string;
  sector?: string;
  station?: string;
  empLevel?: string;
  activeStaff?: string;

  [key: string]: string | boolean | undefined;
}

// ============================================================
// Summary Ticket Type Report
// ============================================================
export interface SummaryTicketTypeModel {
  ticketType: string;
  activePerNo: string;
  activeCoupon: string;
  activeAmount: string;
  exStaffPerNo: string;
  exStaffCoupon: string;
  exStaffAmount: string;
  totalPerNo: string;
  totalCoupon: string;
  totalAmount: string;
}

export interface SummaryReportFilters {
  startDate?: string;
  endDate?: string;
  ticketType?: string;

  [key: string]: string | boolean | undefined;
}

// ============================================================
// Request Refund Report
// ============================================================
export interface FamilyCodeModel {
  code: string;
  desc: string;
}

export interface RefundReportFilters {
  startDate?: string;
  endDate?: string;
  ticketType?: string;
  perno?: string;

  [key: string]: string | boolean | undefined;
}

// ============================================================
// MyID Travel Register Report
// ============================================================
export interface RegisterExstaffModel {
  txId: string;
  perNo: string;
  employeeNo: string;
  registerDate?: string;
  email?: string;
  sentEmailTimeStamp?: string;
  createdTimestamp: string;
  title?: string;
  lastName?: string;
  middleName?: string;
  firstName?: string;
  doe?: string;
  dot?: string;
  phone?: string;
  sentEmail?: string;
  status?: string;
}

export interface StaffFamilyModel {
  departmentDescGlobal: string;
}

export interface FamilyDetailModel {
  familyCode: string;
  employeeNo: string;
  salutationDescGlobal?: string;
  firstNameGlobal?: string;
  lastNameGlobal?: string;
  middleName?: string;
  birthdate?: string;
  terminateDate?: string;
  departmentDescGlobal?: string;
  joinDate?: string;
  mobileNumber?: string;
  personalEmail?: string;
}

export interface MyIDFilters {
  registerDate?: string;
  perNo?: string;
  function?: string;
  doe?: string;
  dot?: string;
  showOnlyNotRegister?: boolean;

  [key: string]: string | boolean | undefined;
}

export interface FamilyDetailModel {
  familyCode: string;
  employeeNo: string;
  salutationDescGlobal?: string;
  firstNameGlobal?: string;
  lastNameGlobal?: string;
  middleName?: string;
  birthdate?: string;
  terminateDate?: string;
  departmentDescGlobal?: string;
  joinDate?: string;
  mobileNumber?: string;
  personalEmail?: string;
}