"use client"
import { useRef, useState } from "react"
import { SYSTEM_ESTAFF, SYSTEM_EXSTAFF } from "@/data/priorityData"

const CHEVRON_SVG = (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
    <g clipPath="url(#clip0_1316_15564)">
      <rect width="12" height="12" fill="white" fillOpacity="0.01" />
      <path d="M1.5 3.75L6 8.25L10.5 3.75" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </g>
    <defs>
      <clipPath id="clip0_1316_15564">
        <rect width="12" height="12" fill="white" />
      </clipPath>
    </defs>
  </svg>
)

interface Props {
  currentSystem: string
  onImport: (systemName: string, file: File) => void
  onExport: () => void
}

export default function PriorityActionsDropdown({ currentSystem, onImport, onExport }: Props) {
  const [showDropdown, setShowDropdown] = useState(false)
  const eStaffFileRef = useRef<HTMLInputElement>(null)
  const exStaffFileRef = useRef<HTMLInputElement>(null)

  const handleFileChange = (systemName: string, file: File) => {
    onImport(systemName, file)
    setShowDropdown(false)
  }

  return (
    <div className="button-row justify-content-end">
      <a href="/files/priority_template.xlsx" className="button secondary">
        Download Template
      </a>

      <div className="button-dropdown-group">
        <button
          className="button dropdown"
          style={{ height: "40px" }}
          onClick={() => setShowDropdown((p) => !p)}
        >
          <span>Actions</span> <span>{CHEVRON_SVG}</span>
        </button>

        {showDropdown && (
          <ul>
            {/* Import E-Staff */}
            <li>
              <input
                type="file"
                id="fileInput-e-staff"
                ref={eStaffFileRef}
                name="file"
                accept=".xlsx"
                style={{ display: "none" }}
                onChange={(e) => {
                  const file = e.target.files?.[0]
                  if (file) handleFileChange(SYSTEM_ESTAFF, file)
                }}
              />
              <input type="hidden" id="e-staff-value" name="system-name" value={SYSTEM_ESTAFF} readOnly />
              <input type="hidden" id="e-staff-action" name="action" value="upload" readOnly />
              <button
                type="button"
                className="button ghost"
                onClick={() => eStaffFileRef.current?.click()}
              >
                Import E-Staff
              </button>
            </li>

            {/* Import EX-Staff */}
            <li>
              <input
                type="file"
                id="fileInput-ex-staff"
                ref={exStaffFileRef}
                name="file"
                accept=".xlsx"
                style={{ display: "none" }}
                onChange={(e) => {
                  const file = e.target.files?.[0]
                  if (file) handleFileChange(SYSTEM_EXSTAFF, file)
                }}
              />
              <input type="hidden" id="ex-staff-value" name="system-name" value={SYSTEM_EXSTAFF} readOnly />
              <input type="hidden" id="ex-staff-action" name="action" value="upload" readOnly />
              <button
                type="button"
                className="button ghost"
                onClick={() => exStaffFileRef.current?.click()}
              >
                Import EX-Staff
              </button>
            </li>

            {/* Export */}
            <li>
              <input type="hidden" id="export-action" name="action" value="export" readOnly />
              <input type="hidden" id="export-system" name="export-system" value={currentSystem} readOnly />
              <button
                className="button ghost"
                onClick={() => {
                  onExport()
                  setShowDropdown(false)
                }}
              >
                Export Excel
              </button>
            </li>
          </ul>
        )}
      </div>
    </div>
  )
}