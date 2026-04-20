"use client"
import { useState, useCallback,  } from "react"
import type { RequisitionPassenger, FamilyCodeItem } from "@/data/mockTicketRequisition"

function calculateAge(birthdate: string): string {
  if (!birthdate) return ""
  const [d, m, y] = birthdate.split("/").map(Number)
  const birth = new Date(y, m - 1, d)
  const now   = new Date()
  let years = now.getFullYear() - birth.getFullYear()
  let months = now.getMonth() - birth.getMonth()
  let days   = now.getDate() - birth.getDate()
  if (days < 0)   { months--; days += 30 }
  if (months < 0) { years--;  months += 12 }
  return `${years}y. ${String(months).padStart(2, "0")}m. ${String(days).padStart(2, "0")}d.`
}

interface Props {
  passengers: RequisitionPassenger[]
  familyCodes: FamilyCodeItem[]
  checkedIds: Set<string>
  onToggle: (id: string) => void
}

export default function PassengerSelectTable({ passengers, familyCodes, checkedIds, onToggle }: Props) {
  const getFamilyDesc = (code: string) =>
    familyCodes.find((f) => f.code.trim() === code.trim())?.desc ?? code

  return (
    <div className="table-wrapper">
      <div className="table-container">
        <div className="table-epic select2-like">Select Passenger</div>
        <div className="table-head">
          <div className="container">
            <div className="row">
              <div></div>
              <div>Passenger</div>
              <div>Seq No</div>
              <div>Name</div>
              <div>Date of Birth</div>
              <div>Age</div>
              <div>Remark</div>
            </div>
          </div>
        </div>
        <div className="table-body">
          <div className="container" id="passenger">
            {passengers.length === 0 ? (
              <div className="row" style={{ justifyContent: "center", padding: "16px 0", color: "#6c757d" }}>
                Please select ticket type first
              </div>
            ) : passengers.map((p) => {
              const age        = calculateAge(p.birthdate)
              const familyDesc = getFamilyDesc(p.family_code)
              const fullName   = [p.salutation_desc_global, p.first_name_global, p.middle_name_global, p.last_name_global]
                .filter(Boolean).join(" ")
              return (
                <div key={p.identification_number} className="row">
                  <div>
                    <input
                      type="checkbox"
                      className="passenger-checkbox"
                      id="passengers"
                      name="passengers"
                      value={p.identification_number}
                      checked={checkedIds.has(p.identification_number)}
                      onChange={() => onToggle(p.identification_number)}
                    />
                  </div>
                  <div>{familyDesc}</div>
                  <div>{p.family_sequence}</div>
                  <div>{fullName}</div>
                  <div>{p.birthdate}</div>
                  <div>{age}</div>
                  <div>{p.remark ?? "-"}</div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}