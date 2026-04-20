"use client"

import { useState, useEffect, useRef } from "react"

declare const flatpickr: (
  el: HTMLElement,
  options: Record<string, unknown>
) => { destroy: () => void }

interface Props {
  initialPerno?: string
  initialTicketNo?: string
  initialDate?: string
  perPage: number
  onSearch: (params: { perno: string; ticketNo: string; date: string }) => void
  onExport: (params: { perno: string; ticketNo: string; date: string }) => void
}

export default function RequestRefundFilterClient({
  initialPerno = "",
  initialTicketNo = "",
  initialDate = "",
  perPage,
  onSearch,
  onExport,
}: Props) {
  const [perno, setPerno] = useState(initialPerno)
  const [ticketNo, setTicketNo] = useState(initialTicketNo)
  const [date, setDate] = useState(initialDate)

  const dateRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (!dateRef.current || typeof flatpickr === "undefined") return
    const fp = flatpickr(dateRef.current, {
      dateFormat: "d/m/Y",
      allowInput: true,
      onChange: (selectedDates: Date[], dateStr: string) => {
        setDate(dateStr)
      },
    })
    return () => fp.destroy()
  }, [])

  const handleSearch = () => {
    onSearch({ perno, ticketNo, date })
  }

  return (
    <div className="search-input-container" style={{ marginBottom: 16 }}>
      <div className="input-group">
        <input
          type="text"
          id="perno"
          name="perno"
          placeholder="Perno"
          value={perno}
          onChange={(e) => setPerno(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSearch()}
        />
      </div>
      <div className="input-group">
        <input
          type="text"
          id="ticketNo"
          name="ticketNo"
          placeholder="Ticket No."
          value={ticketNo}
          onChange={(e) => setTicketNo(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSearch()}
        />
      </div>
      <div className="input-group">
        {/* ไม่ใส่ className="datepicker" — ใช้ ref แทนให้ flatpickr init เอง */}
        <input
          ref={dateRef}
          type="text"
          placeholder="Date"
          id="date"
          name="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
      </div>
      <div className="input-group">
        <button type="button" className="button primary" onClick={handleSearch}>
          Search
        </button>
      </div>
    </div>
  )
}