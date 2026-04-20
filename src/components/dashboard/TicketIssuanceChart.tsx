"use client"

import { useEffect, useRef } from "react"
import type { DashboardMockData } from "@/data/mockDashboard"

declare const Chart: any
declare const ChartDataLabels: any

type FilterType = "6month" | "1year" | "3year"

const TABS: { id: string; label: string; filter: FilterType }[] = [
  { id: "ticket-6month", label: "6 Months", filter: "6month" },
  { id: "ticket-1year",  label: "1 Year",   filter: "1year"  },
  { id: "ticket-3year",  label: "3 Years",  filter: "3year"  },
]

export default function TicketIssuanceChart({
  activeId,
  onTabChange,
  data,
}: {
  activeId: string
  onTabChange: (id: string) => void
  data: DashboardMockData
}) {
  const barRef = useRef<any>(null)

  useEffect(() => {
    if (typeof Chart === "undefined") return
    Chart.register(ChartDataLabels)

    const canvas = document.getElementById("chart-ticket-issuance") as HTMLCanvasElement
    if (!canvas) return
    if (barRef.current) barRef.current.destroy()

    const count    = activeId.includes("6month") ? 6 : activeId.includes("1year") ? 12 : 18
    const months   = data.chartMonths.slice(-Math.min(count, data.chartMonths.length))
    const datasets = data.chartData.map((ds) => ({
      ...ds,
      data: ds.data.slice(-Math.min(count, ds.data.length)),
    }))

    barRef.current = new Chart(canvas, {
      type: "bar",
      data: { labels: months, datasets },
      options: {
        maintainAspectRatio: false,
        responsive: true,
        layout: { padding: { top: 20 } },
        plugins: {
          legend: { position: "bottom" },
          datalabels: {
            color: "#4F4F4F",
            anchor: "end",
            align: "top",
            font: { size: 10 },
            formatter: (v: number) => v,
          },
          tooltip: { enabled: false },
        },
      },
    })

    return () => { if (barRef.current) barRef.current.destroy() }
  }, [activeId])

  return (
    <div className="container">
      <div className="ticket-statistics">
        <div className="title">
          <h3>Ticket Issuance Statistics by Type of Ticket</h3>
          <div className="action">
            <div className="tab-row">
              {TABS.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  className={activeId === t.id ? "active" : ""}
                  onClick={() => onTabChange(t.id)}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className="chart-title">Coupon</div>
        <div className="chart-container">
          <canvas id="chart-ticket-issuance" />
        </div>
      </div>
    </div>
  )
}