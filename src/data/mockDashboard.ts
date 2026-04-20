// ─── Types ────────────────────────────────────────────────────────────────────
export interface RoutingItem {
  ROUTING: string
  TOTAL_ROUTING: number
}

export interface ChartDataset {
  label: string
  data: number[]
  backgroundColor: string | string[]
  borderColor?: string
}

export interface DashboardMockData {
  filterMonth: number
  routings_all: RoutingItem[]
  routings_domestic: RoutingItem[]
  routings_inter: RoutingItem[]
  ex_staff: number
  e_staff: number
  // Bar chart — Ticket Issuance
  chartMonths: string[]
  chartData: ChartDataset[]
  // Line chart — Refund Statistics
  chartLabels: string[]
  chartDataRefund: ChartDataset[]
  // Pie chart
  pieChart: ChartDataset[]
}

// ─── Mock Data ────────────────────────────────────────────────────────────────
export const mockDashboard: DashboardMockData = {
  filterMonth: 3, // March

  routings_all: [
    { ROUTING: "BKK-CNX", TOTAL_ROUTING: 1240 },
    { ROUTING: "BKK-HKT", TOTAL_ROUTING: 980 },
    { ROUTING: "BKK-USM", TOTAL_ROUTING: 740 },
    { ROUTING: "BKK-NRT", TOTAL_ROUTING: 620 },
    { ROUTING: "BKK-SIN", TOTAL_ROUTING: 510 },
  ],

  routings_domestic: [
    { ROUTING: "BKK-CNX", TOTAL_ROUTING: 1240 },
    { ROUTING: "BKK-HKT", TOTAL_ROUTING: 980 },
    { ROUTING: "BKK-USM", TOTAL_ROUTING: 740 },
    { ROUTING: "BKK-HDY", TOTAL_ROUTING: 480 },
    { ROUTING: "BKK-UTP", TOTAL_ROUTING: 320 },
  ],

  routings_inter: [
    { ROUTING: "BKK-NRT", TOTAL_ROUTING: 620 },
    { ROUTING: "BKK-SIN", TOTAL_ROUTING: 510 },
    { ROUTING: "BKK-HKG", TOTAL_ROUTING: 430 },
    { ROUTING: "BKK-LHR", TOTAL_ROUTING: 390 },
    { ROUTING: "BKK-CDG", TOTAL_ROUTING: 280 },
  ],

  ex_staff: 320,
  e_staff: 890,

  // Bar chart: 6 months ending March 2026
  chartMonths: ["Oct 2025", "Nov 2025", "Dec 2025", "Jan 2026", "Feb 2026", "Mar 2026"],
  chartData: [
    { label: "R1 100%", data: [320, 290, 410, 380, 350, 420], backgroundColor: "#F0DAEA" },
    { label: "R2 100%", data: [510, 480, 620, 590, 540, 610], backgroundColor: "#E9B7E3" },
    { label: "R2 75%",  data: [280, 260, 340, 310, 290, 330], backgroundColor: "#EFAFFD" },
    { label: "ZLR1",    data: [720, 680, 890, 840, 780, 920], backgroundColor: "#C38ADE" },
    { label: "ZLR2",    data: [390, 360, 470, 440, 410, 480], backgroundColor: "#A24ECA" },
    { label: "ZHR2",    data: [180, 160, 220, 200, 185, 210], backgroundColor: "#4D1469" },
  ],

  // Line chart: labels = ticket types, datasets = years
  chartLabels: ["R1 100%", "R2 100%", "R2 75%", "ZLR1", "ZLR2", "ZHR2"],
  chartDataRefund: [
    { label: "2026", data: [420, 610, 330, 920, 480, 210], backgroundColor: "#6F5B90", borderColor: "#6F5B90" },
    { label: "2025", data: [380, 570, 295, 860, 440, 190], backgroundColor: "#C6007E", borderColor: "#C6007E" },
    { label: "2024", data: [350, 530, 270, 800, 400, 170], backgroundColor: "#F7D002", borderColor: "#F7D002" },
  ],

  // Pie chart
  pieChart: [
    {
      label: "Ticket Usage",
      data: [320, 890], // ex_staff, e_staff
      backgroundColor: ["#351964", "#AC016E"],
    },
  ],
}

export const FULL_MONTH_LIST = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
]