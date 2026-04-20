"use client"

import dynamic from "next/dynamic"
import type { StrHistorySegmentModel, TicketByAdminEmployee } from "@/data/mockTicketByAdminFlight"
import { getTicketByAdminTabs } from "@/data/mockTicketByAdminFlight"
import PersonnelSearchForm from "../shared/PersonnelSearchForm"
import TabList             from "../shared/TabList"

const ChangeFlightFormClient = dynamic(
  () => import("@/components/flight/Change/ChangeFlightFormClient"),
  { ssr: false }
)

interface Props {
  system:           string
  pnr:              string
  txid:             string
  perNo:            string
  employee:         TicketByAdminEmployee
  html:             string
  segments:         StrHistorySegmentModel[]
  strStatus:        string
  email:            string
  ticketType:       string
  entitlementClass: string
  formAction:       string
  // backUrl / successUrl ส่งต่อไปให้ ChangeFlightFormClient
  backUrl?:     string
  successUrl?:  string
}

export default function TBAChangeFlightFormWrapper({
  system, pnr, txid, perNo, employee, html, segments,
  strStatus, email, ticketType, entitlementClass, formAction,
  backUrl, successUrl,
}: Props) {
  const tabs = getTicketByAdminTabs(system, "Change Flight")

  return (
    <main className="master-data-container ticket cancel-flight">
      <div id="loading-container" />

      {/* Breadcrumb */}
      <div className="page-title">
        <div className="container">
          <div>
            <h5>
              <span>Settings</span><span> › </span>
              <span>Master Data</span><span> › </span>
              <span>Ticket</span>
            </h5>
          </div>
        </div>
      </div>

      <div className="container">
        <PersonnelSearchForm system={system} employee={employee} defaultPerno={employee.perno} />
        <TabList tabs={tabs} isClose={employee.isClose} isSuper={true} />
      </div>

      {/* Reuse Flight/Change form (it handles its own container/card layout) */}
      <ChangeFlightFormClient
        system={system}
        pnr={pnr}
        txid={txid}
        perNo={perNo}
        email={email}
        ticketType={ticketType}
        entitlementClass={entitlementClass}
        strStatus={strStatus}
        segments={segments}
        formAction={formAction}
        backUrl={backUrl ?? `/HREST/${system}/Settings/Master/TicketByAdmin/ChangeFlight?perNo=${perNo}`}
        successUrl={successUrl ?? `/HREST/${system}/Settings/Master/TicketByAdmin/ChangeFlight/Success`}
      />
    </main>
  )
}