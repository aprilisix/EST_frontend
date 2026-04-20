"use client"

import { useEffect, useRef } from "react"
import type { DashboardMockData } from "@/data/mockDashboard"

declare const Chart: any
declare const ChartDataLabels: any

const TABS = [
  { id: "refund-6month", label: "6 Months" },
  { id: "refund-1year",  label: "1 Year"   },
  { id: "refund-3year",  label: "3 Years"  },
]

export default function RefundStatisticsChart({
  activeId,
  onTabChange,
  data,
}: {
  activeId: string
  onTabChange: (id: string) => void
  data: DashboardMockData
}) {
  const lineRef = useRef<any>(null)

  useEffect(() => {
    if (typeof Chart === "undefined") return
    Chart.register(ChartDataLabels)

    const canvas = document.getElementById("chart-refund-statistics") as HTMLCanvasElement
    if (!canvas) return
    if (lineRef.current) lineRef.current.destroy()

    lineRef.current = new Chart(canvas, {
      type: "line",
      data: { labels: data.chartLabels, datasets: data.chartDataRefund },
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
            font: { size: 7 },
            formatter: (v: number) => (v / 1000).toFixed(1),
          },
          tooltip: { enabled: false },
        },
      },
    })

    return () => { if (lineRef.current) lineRef.current.destroy() }
  }, [activeId])

  return (
    <div className="container">
      <div className="ticket-statistics">
        <div className="title">
          <h3>Refund Statistics</h3>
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
          <canvas id="chart-refund-statistics" />
        </div>
      </div>
    </div>
  )
}