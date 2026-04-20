"use client"
import { useState, useRef, useEffect } from "react"
import type { SearchState } from "@/components/payment/PaymentPageClient"
import useSelect2Modal from "@/hooks/useSelect2Modal"
import { resultStatusOptions, channelOptions, paymentTypeOptions } from "@/data/paymentData"


declare const flatpickr: (el: HTMLElement, options: Record<string, unknown>) => { destroy: () => void }

function DateInput({ id, name, value, onChange }: {
  id: string
  name: string
  value: string
  onChange: (v: string) => void
}) {
  const ref = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (!ref.current || typeof flatpickr === "undefined") return
    const fp = flatpickr(ref.current, {
      enableTime: false,
      dateFormat: "d/m/Y",
      onChange: (_: unknown, dateStr: string) => onChange(dateStr),
    })
    return () => fp.destroy()
  }, [])

  return (
    <input
      ref={ref}
      type="text"
      id={id}
      name={name}
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  )
}

// ─── Props ────────────────────────────────────────────────────────────────────
interface Props {
  search: SearchState
  onChange: (field: keyof SearchState, value: string) => void
  onSearch: () => void
}

// ─── Component ────────────────────────────────────────────────────────────────
export default function PaymentSearchForm({ search, onChange, onSearch }: Props) {
  const [showExtra, setShowExtra] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  useSelect2Modal(containerRef)

  return (
    <div ref={containerRef} className="extra-search-input">

      {/* ── Always visible filters ── */}
      <div className="row">
        <div className="col-12 col-sm-6 col-md-3">
          <div className="input-group">
            <label><span>Created Timestamp</span></label>
            <DateInput
              id="filter-createdTimeStamp"
              name="createdTimeStamp"
              value={search.createdTimeStamp}
              onChange={(v) => onChange("createdTimeStamp", v)}
            />
          </div>
        </div>
        <div className="col-12 col-sm-6 col-md-3">
          <div className="input-group">
            <label><span>Pers No.</span></label>
            <input type="text" name="perNo" value={search.perNo}
              onChange={(e) => onChange("perNo", e.target.value)} />
          </div>
        </div>
        <div className="col-12 col-sm-6 col-md-3">
          <div className="input-group">
            <label><span>EP Number</span></label>
            <input type="text" name="epNumber" value={search.epNumber}
              onChange={(e) => onChange("epNumber", e.target.value)} />
          </div>
        </div>
        <div className="col-12 col-sm-6 col-md-3">
          <div className="input-group">
            <label><span>Result Status</span></label>
            <select className="select-2" name="resultStatus" value={search.resultStatus}
              onChange={(e) => onChange("resultStatus", e.target.value)}>
              {resultStatusOptions.map((o) => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
          </div>
        </div>
        <div className="col-12 col-sm-6 col-md-3">
          <div className="input-group">
            <label><span>STR</span></label>
            <input type="text" name="str" value={search.str}
              onChange={(e) => onChange("str", e.target.value)} />
          </div>
        </div>
        <div className="col-12 col-sm-6 col-md-3">
          <div className="input-group">
            <label><span>PNR</span></label>
            <input type="text" name="pnr" value={search.pnr}
              onChange={(e) => onChange("pnr", e.target.value)} />
          </div>
        </div>
        <div className="col-12 col-sm-6 col-md-3">
          <div className="input-group">
            <label><span>Ticket number</span></label>
            <input type="text" name="ticketNumber" value={search.ticketNumber}
              onChange={(e) => onChange("ticketNumber", e.target.value)} />
          </div>
        </div>
        <div className="col-12 col-sm-6 col-md-3">
          <div className="input-group">
            <label><span>Channel</span></label>
            <select className="select-2" name="channel" value={search.channel}
              onChange={(e) => onChange("channel", e.target.value)}>
              {channelOptions.map((o) => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* ── Extra filters
           ใช้ display:none แทน conditional render ({showExtra && (...)})
           เพื่อไม่ให้ Select2/Flatpickr ถูก destroy แล้ว init ใหม่ทุกครั้งที่ toggle ── */}
      <div className="extra-group" style={{ display: showExtra ? "block" : "none" }}>
        <div className="row">
          <div className="col-12 col-sm-6 col-md-3">
            <div className="input-group">
              <label><span>Paid Timestamp</span></label>
              <DateInput
                id="filter-paidTimeStamp"
                name="paidTimeStamp"
                value={search.paidTimeStamp}
                onChange={(v) => onChange("paidTimeStamp", v)}
              />
            </div>
          </div>
          <div className="col-12 col-sm-6 col-md-3">
            <div className="input-group">
              <label><span>Amount</span></label>
              <input type="text" name="amount" value={search.amount}
                onChange={(e) => onChange("amount", e.target.value)} />
            </div>
          </div>
          <div className="col-12 col-sm-6 col-md-3">
            <div className="input-group">
              <label><span>Payment type</span></label>
              <select className="select-2" name="paymentType" value={search.paymentType}
                onChange={(e) => onChange("paymentType", e.target.value)}>
                {paymentTypeOptions.map((o) => (
                  <option key={o.value} value={o.value}>{o.label}</option>
                ))}
              </select>
            </div>
          </div>
          <div className="col-12 col-sm-6 col-md-3">
            <div className="input-group">
              <label><span>Ref ID</span></label>
              <input type="text" name="refId" value={search.refId}
                onChange={(e) => onChange("refId", e.target.value)} />
            </div>
          </div>
          <div className="col-12 col-sm-6 col-md-3">
            <div className="input-group">
              <label><span>TXID</span></label>
              <input type="text" name="txId" value={search.txId}
                onChange={(e) => onChange("txId", e.target.value)} />
            </div>
          </div>
        </div>
      </div>

      {/* ── Search + Show all filters ── */}
      <div className="row">
        <div className="col-12 col-sm-6 col-md-3">
          <div className="input-group">
            <button type="button" className="button primary" onClick={onSearch}>
              Search
            </button>
            <input type="hidden" name="action" value="search" />
          </div>
        </div>
        <div className="col-12 col-sm-6 col-md-3">
          <div className="input-group show-all">
            <button type="button" className="link" onClick={() => setShowExtra((v) => !v)}>
              {showExtra ? "Hide filters" : "Show all filters"}
            </button>
          </div>
        </div>
      </div>

    </div>
  )
}