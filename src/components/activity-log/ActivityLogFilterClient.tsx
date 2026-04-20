"use client"

import { useState, useRef, useEffect } from "react"
import type { ActivityLogFilters } from "@/data/mockActivityLog"

declare const flatpickr: (el: HTMLElement, options: Record<string, unknown>) => { destroy: () => void }


function DateInput({ id, name, value, onChange }: {
  id: string; name: string; value: string; onChange: (v: string) => void
}) {
  const ref = useRef<HTMLInputElement>(null)
  useEffect(() => {
    if (!ref.current || typeof flatpickr === "undefined") return
    const fp = flatpickr(ref.current, {
      enableTime: false, dateFormat: "d/m/Y",
      onChange: (_: unknown, dateStr: string) => onChange(dateStr),
    })
    return () => fp.destroy()
  }, [])
  return (
    <input ref={ref} type="text" id={id} name={name} value={value}
      onChange={(e) => onChange(e.target.value)} />
  )
}

interface Props {
  onSearch: (filters: ActivityLogFilters) => void
}

export default function ActivityLogFilterClient({ onSearch }: Props) {
  const [f, setF] = useState<ActivityLogFilters>({})
  const set = (key: keyof ActivityLogFilters, val: string) =>
    setF((prev) => ({ ...prev, [key]: val || undefined }))

  const [showExtra, setShowExtra] = useState(false)

  const resultTypeRef = useRef<HTMLSelectElement>(null)
const paymentTypeRef = useRef<HTMLSelectElement>(null)

  const textFields: { id: string; name: string; label: string; key: keyof ActivityLogFilters }[] = [
    { id: "filter-str",        name: "str",        label: "STR",           key: "str" },
    { id: "filter-ticketNo",   name: "ticketNo",   label: "Ticket Number", key: "ticketNo" },
    { id: "filter-pnr",        name: "pnr",        label: "PNR",           key: "pnr" },
    { id: "filter-epNo",       name: "epNo",       label: "EP Number",     key: "epNo" },
    { id: "filter-appName",    name: "appName",    label: "App name",      key: "appName" },
    { id: "filter-serverName", name: "serverName", label: "Server name",   key: "serverName" },
    { id: "filter-ssid",       name: "ssid",       label: "SV.SSID",       key: "ssid" },
    { id: "filter-aip",        name: "aip",        label: "AIP",           key: "aip" },
    { id: "filter-createBy",   name: "createBy",   label: "Created by",    key: "createBy" },
    { id: "filter-txId",       name: "txId",       label: "TXID",          key: "txId" },

  ]

  useEffect(() => {
  const $ = (window as any).$
  if (!resultTypeRef.current || !$) return

  const el = $(resultTypeRef.current)

  el.select2({ width: "100%" })
  el.on("change", (e: any) => set("resultType", e.target.value))

  return () => el.select2("destroy")
}, [])

useEffect(() => {
  const $ = (window as any).$
  if (!paymentTypeRef.current || !$) return

  const el = $(paymentTypeRef.current)

  el.select2({ width: "100%" })
  el.on("change", (e: any) => set("paymentType", e.target.value))

  return () => el.select2("destroy")
}, [])

  return (
    <div className="extra-search-input">

      {/* Row 1 — always visible */}
      <div className="row">
        <div className="col-12 col-sm-6 col-md-3">
          <div className="input-group">
            <label><span>Created Timestamp</span></label>
            <DateInput id="filter-createTimestamp" name="createTimestamp"
              value={f.createTimestamp ?? ""} onChange={(v) => set("createTimestamp", v)} />
          </div>
        </div>
        <div className="col-12 col-sm-6 col-md-3">
          <div className="input-group ">
            <label><span>Pers No.</span></label>
            <input type="text" id="filter-perNo" name="perNo"
              value={f.perNo ?? ""} onChange={(e) => set("perNo", e.target.value)} />
          </div>
        </div>
        <div className="col-12 col-sm-6 col-md-3">
          <div className="input-group">
            <label><span>Result type</span></label>
            <select ref={resultTypeRef} id="filter-resultType" name="resultType"
              value={f.resultType ?? ""} onChange={(e) => set("resultType", e.target.value)}>
              <option value="" disabled>Select</option>
              <option value="">All</option>
              <option value="W">Waiting for Payment</option>
              <option value="Y">Success</option>
              <option value="E">Failed</option>
            </select>
          </div>
        </div>
        <div className="col-12 col-sm-6 col-md-3">
          <div className="input-group">
            <label><span>Status code</span></label>
            <input type="text" id="filter-statusCode" name="statusCode"
              value={f.statusCode ?? ""} onChange={(e) => set("statusCode", e.target.value)} />
          </div>
        </div>
      </div>

      <div className="extra-group" style={{ display: showExtra ? "block" : "none" }}>
        <div className="row">
          {textFields.map(({ id, name, label, key }) => (
            <div key={id} className="col-12 col-sm-6 col-md-3">
              <div className="input-group">
                <label><span>{label}</span></label>
                <input type="text" id={id} name={name}
                  value={(f[key] as string) ?? ""} onChange={(e) => set(key, e.target.value)} />
              </div>
            </div>
          ))}

          <div className="col-12 col-sm-6 col-md-3">
            <div className="input-group">
              <label><span>Payment Type</span></label>
              <select ref={paymentTypeRef} id="filter-paymentType" name="paymentType"
                value={f.paymentType ?? ""} onChange={(e) => set("paymentType", e.target.value)}>
                <option value="" disabled>Select</option>
                <option value="CC">CC</option>
                <option value="M1">M1</option>
              </select>
            </div>
          </div>

          <div className="col-12 col-sm-6 col-md-3">
            <div className="input-group">
              <label><span>Issue Timestamp</span></label>
              <DateInput id="filter-issueTimestamp" name="issueTimestamp"
                value={f.issueTimestamp ?? ""} onChange={(v) => set("issueTimestamp", v)} />
            </div>
          </div>
        </div>
      </div>

      {/* Search + Show all filters */}
      <div className="row">
        <div className="col-12 col-sm-6 col-md-3">
          <div className="input-group">
            <button type="button" className="button primary" onClick={() => onSearch(f)}>
              Search
            </button>
          </div>
        </div>
        <div className="col-12 col-sm-6 col-md-3">
          <div className="input-group show-all">
            <button type="button" className="link" onClick={() => setShowExtra((v) => !v)}>
              Show all filters
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}