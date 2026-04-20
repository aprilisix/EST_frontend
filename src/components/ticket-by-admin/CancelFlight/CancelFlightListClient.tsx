"use client"
import { useRouter } from "next/navigation"
import type { StrHistoryListModel, TicketByAdminEmployee } from "@/data/mockTicketByAdminFlight"
import { getTicketByAdminTabs } from "@/data/mockTicketByAdminFlight"
import PersonnelSearchForm        from "../shared/PersonnelSearchForm"
import TabList                    from "../shared/TabList"
import FlightListSearchFormWrapper from "@/components/flight/shared/FlightListSearchFormWrapper"
import FlightListTable             from "@/components/flight/shared/FlightListTable"
import PaginationWrapper           from "@/components/my-trip-history/PaginationWrapper"

interface Props {
  system:             string
  employee:           TicketByAdminEmployee
  items:              StrHistoryListModel[]
  currentPage:        number
  totalPages:         number
  perPage:            number
  defaultIssueMonth?: string
  defaultStrNo?:      string
}

export default function CancelFlightListClient({
  system, employee, items, currentPage, totalPages, perPage,
  defaultIssueMonth, defaultStrNo,
}: Props) {
  const tabs = getTicketByAdminTabs(system, "Cancel Flight")

  return (
    <main className="master-data-container ticket cancel-flight">
      <div id="loading-container" />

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

        <div className="card-container">
          <div className="change-flight-table">
            <FlightListSearchFormWrapper
              defaultIssueMonth={defaultIssueMonth}
              defaultStrNo={defaultStrNo}
            />
            <PaginationWrapper
              currentPage={currentPage}
              totalPages={totalPages}
              perPage={perPage}
            />
            <FlightListTable
              items={items}
              system={system}
              mode="cancel"
              formActionBase={`/HREST/${system}/Settings/Master/TicketByAdmin/CancelFlight/Form`}
            />
          </div>
        </div>
      </div>
    </main>
  )
}