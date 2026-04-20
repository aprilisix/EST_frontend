"use client"

import { type FamilyMember } from "@/data/mockSpecialCondition"

interface FamilyTableProps {
  members: FamilyMember[]
  selectedIds: string[]
  isDisabled: boolean
  onToggle: (id: string, checked: boolean) => void
}

export function FamilyTable({ members, selectedIds, isDisabled, onToggle }: FamilyTableProps) {
  if (members.length === 0) return null

  return (
    <div className="table-container" id="tableWrapper">
      <div className="table-head">
        <div className="container">
          <div className="row">
            <div className="checkbox"><input type="checkbox" readOnly /></div>
            <div>Name</div>
            <div>Family Code</div>
            <div>TG ID</div>
          </div>
        </div>
      </div>
      <div className="table-body">
        <div className="container">
          {members.map((fam, i) => (
            <div key={fam.identification} className="row">
              <div className="checkbox">
                <input
                  type="checkbox"
                  id={`fams_${i}`}
                  name="fams"
                  className="family"
                  value={fam.identification}
                  checked={selectedIds.includes(fam.identification)}
                  onChange={(e) => onToggle(fam.identification, e.target.checked)}
                  disabled={isDisabled}
                />
              </div>
              <div>{[fam.firstName, fam.middleName, fam.lastName].filter(Boolean).join(" ")}</div>
              <div>{fam.familyCode}</div>
              <div>{fam.employeeNo}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}