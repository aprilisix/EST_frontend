"use client"

import { useState, useCallback, useEffect } from "react"
import { PassengerModel, FamilyCodeModel } from "@/data/mockMyTripStep2"

// ─── Age helpers ──────────────────────────────────────────────────────────────

function parseAge(birthdate: string): { years: number; display: string } {
  if (!birthdate) return { years: 99, display: "" }
  const parts = birthdate.split("/")
  if (parts.length !== 3) return { years: 99, display: "" }
  const birth = new Date(parseInt(parts[2]), parseInt(parts[1]) - 1, parseInt(parts[0]))
  const now   = new Date()
  let y = now.getFullYear() - birth.getFullYear()
  let m = now.getMonth()    - birth.getMonth()
  let d = now.getDate()     - birth.getDate()
  if (d < 0) { m--; d += 30 }
  if (m < 0) { y--; m += 12 }
  return {
    years:   y,
    display: `${y}y. ${String(m).padStart(2,"0")}m. ${String(d).padStart(2,"0")}d.`,
  }
}

// ─── Component ────────────────────────────────────────────────────────────────

interface PassengerCardProps {
  ticketType:            string
  passengers:            PassengerModel[]
  familyCodes:           FamilyCodeModel[]
  variant:               "R" | "Z"
  onPassengerChange?:    (checkedCount: number) => void
}

export default function PassengerCard({
  ticketType, passengers, familyCodes, variant, onPassengerChange,
}: PassengerCardProps) {
  const [checked, setChecked] = useState<Set<string>>(new Set())

  function getFamilyDesc(code: string) {
    return familyCodes.find((f) => f.code.trim() === code.trim())?.desc ?? ""
  }

  const handleChange = useCallback((id: string) => {
    setChecked((prev) => {
      const next = new Set(prev)
      if (next.has(id)) { next.delete(id) } else { next.add(id) }
      return next
    })
  }, [])

  useEffect(() => {
    onPassengerChange?.(checked.size)
  }, [checked])

  return (
    <div className="card-with-header-container my-trip-select-passenger">
      <div className="header">
        <span>
          {/* passenger shield icon */}
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M18.5002 4.11031L13.5102 2.24031C12.6802 1.93031 11.3202 1.93031 10.4902 2.24031L5.50016 4.11031C4.35016 4.54031 3.41016 5.90031 3.41016 7.12031V14.5503C3.41016 15.7303 4.19016 17.2803 5.14016 17.9903L9.44016 21.2003C10.8502 22.2603 13.1702 22.2603 14.5802 21.2003L18.8802 17.9903C19.8302 17.2803 20.6102 15.7303 20.6102 14.5503V7.12031C20.5902 5.90031 19.6502 4.54031 18.5002 4.11031ZM11.9302 7.03031C13.1102 7.03031 14.0702 7.99031 14.0702 9.17031C14.0702 10.3303 13.1602 11.2603 12.0102 11.3003H11.9102C10.7102 11.2603 9.81016 10.3303 9.81016 9.17031C9.80016 7.99031 10.7602 7.03031 11.9302 7.03031ZM14.1902 16.3603C13.5802 16.7603 12.7902 16.9703 12.0002 16.9703C11.2102 16.9703 10.4102 16.7703 9.81016 16.3603C9.24016 15.9803 8.93016 15.4603 8.92016 14.8903C8.92016 14.3303 9.24016 13.7903 9.81016 13.4103C11.0202 12.6103 12.9902 12.6103 14.2002 13.4103C14.7702 13.7903 15.0902 14.3103 15.0902 14.8803C15.0802 15.4403 14.7602 15.9803 14.1902 16.3603Z" fill="white"/>
          </svg>
        </span>
        <span>Select Passenger for {ticketType}</span>
      </div>

      <div className="body">
        <div className="light-table-container container">
          <div className="light-table">
            {/* thead */}
            <div className="thead">
              <div className="row">
                <div className="col-1"></div>
                <div className="col-3">Passenger</div>
                <div className="col-5">Name</div>
                <div className="col-3">Age</div>
              </div>
            </div>

            {/* tbody */}
            <div className="tbody" id="passenger">
              {passengers.map((p) => {
                const { years, display } = parseAge(p.birthdate)
                const familyDesc         = getFamilyDesc(p.family_code)
                const isChild            = familyDesc === "Child" && years < 2
                const fullName           = [p.salutation_desc_global, p.first_name_global, p.middle_name_global, p.last_name_global]
                  .filter(Boolean).join(" ")

                return (
                  <div key={p.identification_number} className="row">
                    <div className="col-1">
                      {!isChild ? (
                        <input
                          type="checkbox"
                          id="passengers"
                          className="passenger-checkbox"
                          name="passengers"
                          value={p.identification_number}
                          data-age={display}
                          data-citizen={p.identification_number}
                          data-family-code={p.family_code}
                          checked={checked.has(p.identification_number)}
                          onChange={() => handleChange(p.identification_number)}
                        />
                      ) : (
                        <div />
                      )}
                    </div>
                    <div className="col-3">{familyDesc}</div>
                    <div className="col-5">{fullName}</div>
                    <div className="col-3">{display}</div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>

      {/* hidden inputs for checked passengers (for form submit) */}
      {Array.from(checked).map((id) => (
        <input key={id} type="hidden" name="passengers" value={id} />
      ))}
    </div>
  )
}