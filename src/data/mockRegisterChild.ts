// ─── Types ────────────────────────────────────────────────────────────────────

export interface ThaiTouchModel {
  family_sequence:       string
  first_name_global:     string
  last_name_global:      string
  employee_no:           string
  identification_number: string
  birthdate:             string | null
  AGE:                   string
  alive_status:          string   // "Y" | "N"
}

// ─── Mock Data ────────────────────────────────────────────────────────────────

/** หน้า index — selected children ของ staff */
export const MOCK_SELECTED_CHILDREN: ThaiTouchModel[] = [
  {
    family_sequence:       "1",
    first_name_global:     "SOMCHAI",
    last_name_global:      "ROMAYASUWAROJ",
    employee_no:           "PER34145",
    identification_number: "1234567890001",
    birthdate:             "15/06/2015",
    AGE:                   "9",
    alive_status:          "Y",
  },
  {
    family_sequence:       "2",
    first_name_global:     "SOMSRI",
    last_name_global:      "ROMAYASUWAROJ",
    employee_no:           "PER34145",
    identification_number: "1234567890002",
    birthdate:             "20/03/2018",
    AGE:                   "6",
    alive_status:          "N",   // alive=N → แสดงปุ่ม Change
  },
]

/** หน้า select — all eligible children */
export const MOCK_ALL_CHILDREN: ThaiTouchModel[] = [
  {
    family_sequence:       "1",
    first_name_global:     "SOMCHAI",
    last_name_global:      "ROMAYASUWAROJ",
    employee_no:           "PER34145",
    identification_number: "1234567890001",
    birthdate:             "15/06/2015",
    AGE:                   "9",
    alive_status:          "Y",
  },
  {
    family_sequence:       "2",
    first_name_global:     "SOMSRI",
    last_name_global:      "ROMAYASUWAROJ",
    employee_no:           "PER34145",
    identification_number: "1234567890002",
    birthdate:             "20/03/2018",
    AGE:                   "6",
    alive_status:          "N",
  },
  {
    family_sequence:       "3",
    first_name_global:     "SOMSAK",
    last_name_global:      "ROMAYASUWAROJ",
    employee_no:           "PER34145",
    identification_number: "1234567890003",
    birthdate:             "01/01/2020",
    AGE:                   "4",
    alive_status:          "Y",
  },
]

export const MOCK_PERNO            = "PER34145"
export const MOCK_MSG              = ""       // ข้อความแสดงเมื่อไม่มีข้อมูล
export const MOCK_SHOW_SELECT_BTN  = true     // แสดงปุ่ม Select
export const MOCK_SHOW_CHANGE_BTN  = true     // แสดงปุ่ม Change (alive=N)