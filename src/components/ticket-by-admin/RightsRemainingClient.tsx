"use client"
import { useState } from "react"
import { useParams } from "next/navigation"
import TicketByAdminHeader from "./TicketByAdminHeader"
import { R1100SectionAdmin } from "./rights-remaining/R1100SectionAdmin"
import { R2100SectionAdmin, R2100MSPSectionAdmin } from "./rights-remaining/R2100SectionAdmin"
import { ZEDSectionAdmin, CompanionSectionAdmin, S1100SectionAdmin, S2100SectionAdmin } from "./rights-remaining/OtherSectionsAdmin"
import { UpdateCitizenModal } from "./rights-remaining/UpdateCitizenModal"
import { findEmployee } from "@/data/mockTicketByAdminTabs"
import { getRightsRemaining, getCitizenRights, type TicketRightsModel } from "@/data/mockRightsRemaining"

const CURRENT_USER_ROLE = "Super"

interface Props { perno: string }

export default function RightsRemainingClient({ perno }: Props) {
  const params   = useParams()
  const system   = (params?.system as string) ?? "E-Staff"
  const isSuperAdmin = CURRENT_USER_ROLE === "Super"

  const employee = findEmployee(perno)
  const rights   = perno ? getRightsRemaining(perno) : null

  const [showUpdateCitizen, setShowUpdateCitizen] = useState(false)
  const citizenRows = perno ? getCitizenRights(perno) : []

  // local state สำหรับ R1100 (กรณี save ใน mock)
  const [r1100, setR1100] = useState<TicketRightsModel[]>(rights?.R1100 ?? [])

  return (
    <main className="master-data-container ticket ticket-remaining">
      <div id="loading-container" />

      {/* shared header + tab-list (reuse TicketByAdminHeader) */}
      <TicketByAdminHeader
        system={system} perno={perno} employee={employee}
        activeTab="RightsRemaining" pageTitle="Ticket" userRole={CURRENT_USER_ROLE}
      />

      {employee && rights && (
        <div className="container">
          <div className="card-container">

            {/* isUnlimited → แสดง message แทน tables */}
            {rights.isUnlimited ? (
              <p style={{ textAlign: "center", fontSize: 25 }}>
                ZLR1 Unlimited for this Personnel Number
              </p>
            ) : (
              <>
                {/* Update Citizen button — Super only, element-right */}
                {isSuperAdmin && (
                  <div className="element-right">
                    <button type="button" className="button primary"
                      onClick={() => setShowUpdateCitizen(true)}>
                      Update Citizen
                    </button>
                  </div>
                )}

                {/* ── R1 100% ───────────────────────────────────────────── */}
                <R1100SectionAdmin
                  items={r1100}
                  isSuperAdmin={isSuperAdmin}
                  onSave={(updated) => { console.log("Save R1100:", updated); setR1100(updated) }}
                />

                {/* ── R2 100% — E-Staff only, with year selector ────────── */}
                {employee.isActive === "Y" && (
                  <R2100SectionAdmin
                    data={rights.R2100}
                    rightsOfYears={rights.rightsOfYears}
                    isSuperAdmin={isSuperAdmin}
                  />
                )}

                {/* ── ZED ───────────────────────────────────────────────── */}
                <ZEDSectionAdmin items={rights.ZED} isSuperAdmin={isSuperAdmin} />

                {/* ── R2 100% MSP — Ex-Staff only ───────────────────────── */}
                {employee.isActive === "N" && (
                  <R2100MSPSectionAdmin items={rights.R2100MSP} isSuperAdmin={isSuperAdmin} />
                )}

                {/* ── Companion ─────────────────────────────────────────── */}
                {employee.isActive === "N" && (
                  <CompanionSectionAdmin items={rights.Companion} isSuperAdmin={isSuperAdmin} />
                )}

                {/* ── S1100 / S2100 — E-Staff only (not exstaff system) ── */}
                {employee.isActive === "Y" && (
                  <>
                    <S1100SectionAdmin items={rights.S1100} isSuperAdmin={isSuperAdmin} />
                    <S2100SectionAdmin items={rights.S2100} isSuperAdmin={isSuperAdmin} />
                  </>
                )}
              </>
            )}
          </div>
        </div>
      )}

      {/* Update Citizen Modal */}
      {showUpdateCitizen && (
        <UpdateCitizenModal
          rows={citizenRows}
          onClose={() => setShowUpdateCitizen(false)}
          onConfirm={(updated) => { console.log("Update Citizen:", updated); setShowUpdateCitizen(false) }}
        />
      )}
    </main>
  )
}