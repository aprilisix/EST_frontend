"use client"

import { useEffect, useRef } from "react"
import type { DashboardMockData } from "@/data/mockDashboard"
import { FULL_MONTH_LIST } from "@/data/mockDashboard"

declare const Chart: any
declare const ChartDataLabels: any
declare const $: any

function InfoBox({ title, items }: { title: string; items: { label: string; count: number }[] }) {
    return (
        <div className="info-box">
            <div className="title">{title}</div>
            {items.map((item, i) => (
                <div className="item" key={i}>
                    <label>{i + 1}. {item.label}</label>
                    <div>{item.count}</div>
                </div>
            ))}
        </div>
    )
}

export default function MonthlyPerformance({
    filterMonth,
    onMonthChange,
    data,
    year,
}: {
    filterMonth: number
    onMonthChange: (month: number) => void
    data: DashboardMockData
    year: string
}) {
    const pieRef = useRef<any>(null)

    // select2 init
    useEffect(() => {
        if (typeof window === "undefined") return
        const $sel = $("#filter-month")
        if (!$sel.length || !$.fn?.select2) return

        $sel.select2()
        $sel.on("change", (e: any) => onMonthChange(Number(e.target.value)))

        return () => {
            if ($sel.data("select2")) $sel.select2("destroy")
            $sel.off("change")
        }
    }, [])

    // Pie chart
    useEffect(() => {
        if (typeof Chart === "undefined") return
        Chart.register(ChartDataLabels)

        const canvas = document.getElementById("chart-ticket-use") as HTMLCanvasElement
        if (!canvas) return
        if (pieRef.current) pieRef.current.destroy()

        const total = data.pieChart[0].data.reduce((a: number, b: number) => a + b, 0)
        const pct = data.pieChart[0].data.map((v: number) => +((v / total) * 100).toFixed(2))

        pieRef.current = new Chart(canvas, {
            type: "pie",
            data: { datasets: [{ ...data.pieChart[0], data: pct }] },
            options: {
                plugins: {
                    datalabels: {
                        color: "white",
                        font: { weight: "bold", size: 12 },
                        formatter: (v: number) => `${v} %`,
                    },
                    tooltip: { enabled: false },
                },
            },
        })

        return () => { if (pieRef.current) pieRef.current.destroy() }
    }, [])

    return (
        <div className="container">
            <div className="monthly-performance">
                <div
                    className="title"
                    
                >
                    <h3>
                        <strong>{FULL_MONTH_LIST[filterMonth - 1]} {year}</strong> - Monthly Performance
                    </h3>
                    <div suppressHydrationWarning>
                        <select
                            id="filter-month"
                            className="select-2"
                            defaultValue={filterMonth}
                            suppressHydrationWarning
                        >
                            <option disabled value={0}>Select Month</option>
                            {FULL_MONTH_LIST.map((m, i) => (
                                <option key={i} value={i + 1}>{m}</option>
                            ))}
                        </select>
                    </div>
                </div>

                <div className="info-group">
                    <InfoBox
                        title="Top 5 Route (Coupon)"
                        items={data.routings_all.map((r) => ({ label: r.ROUTING, count: r.TOTAL_ROUTING }))}
                    />
                    <InfoBox
                        title="Top 5 Domestic Route (Coupon)"
                        items={data.routings_domestic.map((r) => ({ label: r.ROUTING, count: r.TOTAL_ROUTING }))}
                    />
                    <InfoBox
                        title="Top 5 International Route (Coupon)"
                        items={data.routings_inter.map((r) => ({ label: r.ROUTING, count: r.TOTAL_ROUTING }))}
                    />
                    <div className="info-box">
                        <div className="title">Ticket Usage</div>
                        <div className="chart-group">
                            <canvas id="chart-ticket-use" />
                            <div className="label">
                                <div className="item">
                                    <div className="color" style={{ backgroundColor: "#351964" }} />
                                    <div className="name-group">
                                        <div className="name">EX-Staff</div>
                                        <div className="count">{data.ex_staff} Coupon</div>
                                    </div>
                                </div>
                                <div className="item">
                                    <div className="color" style={{ backgroundColor: "#ac016e" }} />
                                    <div className="name-group">
                                        <div className="name">Active Staff</div>
                                        <div className="count">{data.e_staff} Coupon</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}