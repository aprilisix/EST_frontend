// ─── Base model ใช้ร่วมกันทุก type ──────────────────────────────────────────
export interface ContentPublishModel {
  txId: string
  contentSubject: string
  contentDetail?: string        // News, Alert
  publishTimestamp: string
  closedTimestamp?: string
  activeStatus: 'Y' | 'N' | 'R'
  publishedSystem?: string      // Alert: ALL | estaff | exstaff
  isNew: 'Y' | 'N'
  isPin: 'Y' | 'N'
  // Circular
  docNo?: string
  file1?: string
  // News
  cover?: string
  fileLabel1?: string; file2?: string; fileLabel2?: string
  file3?: string;      fileLabel3?: string
  file4?: string;      fileLabel4?: string
  file5?: string;      fileLabel5?: string
}

// ─── Pagination ──────────────────────────────────────────────────────────────
export interface PaginationMeta {
  currentPage: number
  perPage: number
  totalPages: number
}

// ─── Role ────────────────────────────────────────────────────────────────────
export type UserRole = 'Super' | 'Admin' | 'User'