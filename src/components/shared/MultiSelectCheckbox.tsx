"use client"

import { useState, useEffect, useRef } from "react"

interface Option {
  value: string
  label: string
}

interface MultiSelectCheckboxProps {
  name: string
  label?: string
  options: Option[]
  value: string[]
  onChange: (v: string[]) => void
  disabled?: boolean
}

export function MultiSelectCheckbox({
  name, label = "Ticket Type", options, value, onChange, disabled,
}: MultiSelectCheckboxProps) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener("mousedown", handler)
    return () => document.removeEventListener("mousedown", handler)
  }, [])

  const toggle = (val: string) => {
    if (disabled) return
    onChange(value.includes(val) ? value.filter((v) => v !== val) : [...value, val])
  }

  const remove = (val: string, e: React.MouseEvent) => {
    if (disabled) return
    e.stopPropagation()
    onChange(value.filter((v) => v !== val))
  }

  const selectedLabels = options.filter((o) => value.includes(o.value))

  return (
    <div className="input-group-multiple-select" ref={ref}>
      <label><span>{label}</span></label>

      {/* hidden select สำหรับ form submit */}
      <select
        multiple
        name={name}
        value={value}
        onChange={() => {}}
        style={{ display: "none" }}
        suppressHydrationWarning
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>

      <div
        className="multiselect-dropdown"
        style={{
          border: "1px solid #ced4da",
          borderRadius: "4px",
          padding: "4px 32px 4px 6px",
          minHeight: "38px",
          cursor: disabled ? "not-allowed" : "pointer",
          position: "relative",
          background: disabled ? "#e9ecef" : "#fff",
          display: "flex",
          flexWrap: "wrap",
          gap: "4px",
          alignItems: "center",
          opacity: disabled ? 0.65 : 1,
        }}
        onClick={() => { if (!disabled) setOpen((o) => !o) }}
      >
        {selectedLabels.length === 0 && (
          <span style={{ color: "#aaa", fontSize: "14px" }}>Select</span>
        )}
        {selectedLabels.map((o) => (
          <span
            key={o.value}
            style={{
              display: "inline-flex", alignItems: "center", gap: "4px",
              background: "#fff", border: "1px solid #ccc",
              borderRadius: "4px", padding: "2px 6px", fontSize: "13px",
            }}
          >
            {o.label}
            {!disabled && (
              <span
                style={{ cursor: "pointer", fontWeight: "bold", lineHeight: 1 }}
                onMouseDown={(e) => remove(o.value, e)}
              >
                ×
              </span>
            )}
          </span>
        ))}
        {/* chevron */}
        <span style={{
          position: "absolute", right: "8px", top: "50%", transform: "translateY(-50%)",
          pointerEvents: "none", fontSize: "12px", color: "#555",
        }}>▾</span>
      </div>

      {open && !disabled && (
        <div style={{
          position: "absolute", zIndex: 1100,
          background: "#fff", border: "1px solid #ccc",
          borderRadius: "4px", width: "100%", maxHeight: "200px",
          overflowY: "auto", boxShadow: "0 2px 8px rgba(0,0,0,.15)",
        }}>
          {options.map((o) => (
            <div
              key={o.value}
              style={{
                padding: "6px 10px", cursor: "pointer", fontSize: "14px",
                background: value.includes(o.value) ? "#f0f0f0" : "#fff",
                display: "flex", alignItems: "center", gap: "8px",
              }}
              onMouseDown={(e) => { e.preventDefault(); toggle(o.value) }}
            >
              <input
                type="checkbox"
                readOnly
                checked={value.includes(o.value)}
                style={{ pointerEvents: "none" }}
              />
              {o.label}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}