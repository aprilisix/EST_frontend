"use client"

import { useState } from "react"
import { useParams } from "next/navigation"
import ActivityLogFilterClient from "./ActivityLogFilterClient"
import ActivityLogTableClient from "./ActivityLogTableClient"
import Pagination from "@/components/reports/shared/Pagination"
import { useQueryState } from "@/hooks/useQueryState"
import {
  mockActivityLogs,
  filterActivityLogs,
  paginateActivityLogs,
  type ActivityLogFilters,
} from "@/data/mockActivityLog"
import type { PaginationMeta } from "@/types/report-types"

const PER_PAGE = 10

const ChevronRight = () => (
  <svg width="6" height="11" viewBox="0 0 6 11" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path fillRule="evenodd" clipRule="evenodd" d="M0.125526 0.612651C0.292893 0.46245 0.56425 0.46245 0.731617 0.612651L5.87447 5.22804C6.04184 5.37824 6.04184 5.62176 5.87447 5.77196L0.731617 10.3873C0.56425 10.5376 0.292893 10.5376 0.125526 10.3873C-0.0418419 10.2371 -0.0418419 9.99362 0.125526 9.84342L4.96534 5.5L0.125526 1.15658C-0.0418419 1.00638 -0.0418419 0.762853 0.125526 0.612651Z" fill="#212529" />
  </svg>
)

export default function ActivityLogClientWrapper() {
  const params = useParams()
  const system = (params?.system as string) ?? "E-Staff"
  const formAction = `/HREST/${system}/Settings/Master/ActivityLog`

  const { currentPage, perPage, goToPage } = useQueryState(PER_PAGE)
  const [filters, setFilters] = useState<ActivityLogFilters>({})

  const filtered = filterActivityLogs(mockActivityLogs, filters)
  const { items, totalPages } = paginateActivityLogs(filtered, currentPage, perPage)
  const pagination: PaginationMeta = { currentPage, perPage, totalPages }

  return (
    <>
      <div className="page-title">
        <div className="container">
          <div>
            <h5>
              <span>Settings</span> <span><ChevronRight /></span>{" "}
              <span>Master Data</span> <span><ChevronRight /></span>{" "}
              <span>Activity Log</span>
            </h5>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="card-container">
          <ActivityLogFilterClient onSearch={setFilters} />

          <div className="table-option">
            <div className="info">Total {totalPages} pages</div>
            <Pagination pagination={pagination} formAction={formAction} onPageChange={goToPage} />
          </div>

          <ActivityLogTableClient items={items} />
        </div>
      </div>
    </>
  )
}