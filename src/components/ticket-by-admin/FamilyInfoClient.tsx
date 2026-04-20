"use client"
import { useParams } from "next/navigation"
import Link from "next/link"
import TicketByAdminHeader from "./TicketByAdminHeader"
import EmployeeInfoCard from "./family-info/EmployeeInfoCard"
import { SpouseTable, ChildrenTable, FatherMotherTable, CompanionTable } from "./family-info/FamilyTables"
import { findEmployee } from "@/data/mockTicketByAdminTabs"
import { getFamilyInfo } from "@/data/mockFamilyInfo"

const CURRENT_USER_ROLE = "Super"
const IS_EXSTAFF_SYSTEM = false  // mock — ปรับตาม system param (E-Staff vs Ex-Staff)

interface Props { perno: string }

export default function FamilyInfoClient({ perno }: Props) {
  const params     = useParams()
  const system     = (params?.system as string) ?? "E-Staff"
  const employee   = findEmployee(perno)
  const familyData = perno ? getFamilyInfo(perno) : null

  const canEdit    = ["Super", "HR", "Outstation"].includes(CURRENT_USER_ROLE)
  // Ex-Staff system ถึงจะแสดง edit icon 
  const isExStaff  = system.toLowerCase().includes("ex") || IS_EXSTAFF_SYSTEM

  // E-Staff แสดง Companion table
  const isEStaff   = !isExStaff

  return (
    <main className="master-data-container ticket family-info">
      <div id="loading-container" />

      {/* shared header + tab-list (reuse TicketByAdminHeader) */}
      <TicketByAdminHeader
        system={system} perno={perno} employee={employee}
        activeTab="FamilyInfo" pageTitle="Ticket" userRole={CURRENT_USER_ROLE}
      />

      {employee && familyData && (
        <div className="container">
          {/* ── Employee Info Card ──────────────────────────────────────── */}
          <EmployeeInfoCard
            employee={familyData.employee}
            isExStaff={isExStaff}
            canEdit={canEdit}
            system={system}
          />

          {/* ── Spouse ──────────────────────────────────────────────────── */}
          <SpouseTable
            members={familyData.members}
            isExStaff={isExStaff} canEdit={canEdit} system={system}
          />

          {/* ── Children ────────────────────────────────────────────────── */}
          <ChildrenTable
            members={familyData.members}
            isExStaff={isExStaff} canEdit={canEdit} system={system}
          />

          {/* ── Father/Mother ────────────────────────────────────────────── */}
          <FatherMotherTable
            members={familyData.members}
            isExStaff={isExStaff} canEdit={canEdit} system={system}
          />

          {/* ── Companion (E-Staff system only) ─────────────────────────── */}
          {isEStaff && (
            <CompanionTable companions={familyData.companionList} />
          )}
        </div>
      )}
    </main>
  )
}