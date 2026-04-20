"use client"

import { useState } from "react"

interface CityOption {
  code: string
  cityName: string
}

interface TwoLaneSelectProps {
  name: string
  options: CityOption[]
  value: string[]
  onChange: (v: string[]) => void
}

const listStyle: React.CSSProperties = {
  border: "1px solid #ccc",
  borderRadius: "4px",
  height: "160px",
  overflowY: "auto",
  flex: 1,
  background: "#fff",
}

const itemStyle = (highlighted: boolean): React.CSSProperties => ({
  padding: "5px 10px",
  cursor: "pointer",
  fontSize: "13px",
  background: highlighted ? "#3a6abf" : "transparent",
  color: highlighted ? "#fff" : "#333",
  userSelect: "none",
})

const arrowBtnStyle: React.CSSProperties = {
  padding: "4px 8px",
  cursor: "pointer",
  background: "#f5f5f5",
  border: "1px solid #ccc",
  borderRadius: "4px",
  fontSize: "16px",
  lineHeight: 1,
}

export function TwoLaneSelect({ name, options, value, onChange }: TwoLaneSelectProps) {
  const [leftHighlight, setLeftHighlight] = useState<string[]>([])
  const [rightHighlight, setRightHighlight] = useState<string[]>([])

  const available = options.filter((o) => !value.includes(o.code))
  const selected = options.filter((o) => value.includes(o.code))

  const moveRight = () => {
    onChange([...value, ...leftHighlight])
    setLeftHighlight([])
  }

  const moveLeft = () => {
    onChange(value.filter((v) => !rightHighlight.includes(v)))
    setRightHighlight([])
  }

  const toggleLeft = (code: string) =>
    setLeftHighlight((prev) =>
      prev.includes(code) ? prev.filter((c) => c !== code) : [...prev, code]
    )

  const toggleRight = (code: string) =>
    setRightHighlight((prev) =>
      prev.includes(code) ? prev.filter((c) => c !== code) : [...prev, code]
    )

  return (
    <div className="input-group-multiple-select-two-lane">
      <div className="row label">
        <div className="col-6">City Code</div>
        <div className="col-6">Selected</div>
      </div>

      {/* hidden select สำหรับ form submit */}
      <select multiple name={name} value={value} onChange={() => {}}
        style={{ display: "none" }} suppressHydrationWarning>
        {options.map((c) => (
          <option key={c.code} value={c.code}>{c.code} : {c.cityName}</option>
        ))}
      </select>

      <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
        {/* Left panel — available */}
        <div style={listStyle}>
          {available.map((c) => (
            <div key={c.code} style={itemStyle(leftHighlight.includes(c.code))}
              onClick={() => toggleLeft(c.code)}>
              {c.code} : {c.cityName}
            </div>
          ))}
        </div>

        {/* Arrow buttons */}
        <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
          <button type="button" style={arrowBtnStyle}
            onClick={moveRight} disabled={leftHighlight.length === 0}>⇒</button>
          <button type="button" style={arrowBtnStyle}
            onClick={moveLeft} disabled={rightHighlight.length === 0}>⇐</button>
        </div>

        {/* Right panel — selected */}
        <div style={listStyle}>
          {selected.map((c) => (
            <div key={c.code} style={itemStyle(rightHighlight.includes(c.code))}
              onClick={() => toggleRight(c.code)}>
              {c.code} : {c.cityName}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}