"use client"

import { useState } from "react"
import { mockDashboard } from "@/data/mockDashboard"
import MonthlyPerformance from "@/components/dashboard/MonthlyPerformance"
import TicketIssuanceChart from "@/components/dashboard/TicketIssuanceChart"
import RefundStatisticsChart from "@/components/dashboard/RefundStatisticsChart"

export default function DashboardClient() {
  const data = mockDashboard
  const year = "2026"

  const [filterMonth,    setFilterMonth]    = useState(data.filterMonth)
  const [ticketActiveId, setTicketActiveId] = useState("ticket-6month")
  const [refundActiveId, setRefundActiveId] = useState("refund-6month")

  return (
    <main className="dashboard">
      <div className="page-title">
        <div className="container">
          <h5>Dashboard</h5>
        </div>
      </div>

      <MonthlyPerformance
        filterMonth={filterMonth}
        onMonthChange={setFilterMonth}
        data={data}
        year={year}
      />

      <TicketIssuanceChart
        activeId={ticketActiveId}
        onTabChange={setTicketActiveId}
        data={data}
      />

      <RefundStatisticsChart
        activeId={refundActiveId}
        onTabChange={setRefundActiveId}
        data={data}
      />
    </main>
  )
}