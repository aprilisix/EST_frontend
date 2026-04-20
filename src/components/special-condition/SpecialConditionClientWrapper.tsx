"use client"

import { useState } from "react"
import { useParams } from "next/navigation"
import Link from "next/link"
import SpecialConditionFilterClient from "./SpecialConditionFilterClient"
import SpecialConditionTableClient from "./SpecialConditionTableClient"
import Pagination from "@/components/reports/shared/Pagination"
import { useQueryState } from "@/hooks/useQueryState"
import {
  filterSpecialConditions,
  paginateSpecialConditions,
} from "@/data/mockSpecialCondition"
import type { PaginationMeta } from "@/types/report-types"

const PER_PAGE = 10
const CURRENT_USER_ROLE = "Super"

const ChevronRight = () => (
  <svg width="6" height="11" viewBox="0 0 6 11" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path fillRule="evenodd" clipRule="evenodd" d="M0.125526 0.612651C0.292893 0.46245 0.56425 0.46245 0.731617 0.612651L5.87447 5.22804C6.04184 5.37824 6.04184 5.62176 5.87447 5.77196L0.731617 10.3873C0.56425 10.5376 0.292893 10.5376 0.125526 10.3873C-0.0418419 10.2371 -0.0418419 9.99362 0.125526 9.84342L4.96534 5.5L0.125526 1.15658C-0.0418419 1.00638 -0.0418419 0.762853 0.125526 0.612651Z" fill="#212529" />
  </svg>
)

export default function SpecialConditionClientWrapper() {
  const params = useParams()
  const system = (params?.system as string) ?? "E-Staff"
  const formAction = `/HREST/${system}/Settings/Master/SpecialID`

  const { currentPage, perPage, goToPage } = useQueryState(PER_PAGE)

  const [keyword, setKeyword] = useState("")
  const [specialCode, setSpecialCode] = useState("")
  const [activeFilters, setActiveFilters] = useState({ keyword: "", specialCode: "" })

  const isSuperAdmin = CURRENT_USER_ROLE === "Super"

  const filtered = filterSpecialConditions(activeFilters)
  const { items, totalPages } = paginateSpecialConditions(filtered, currentPage, perPage)
  const pagination: PaginationMeta = { currentPage, perPage, totalPages }

  const handleSearch = () => setActiveFilters({ keyword, specialCode })

  return (
    <main className="master-data-special-condition">
      <div className="page-title">
        <div className="container">
          <div>
            <h5>
              <span>Settings</span> <span><ChevronRight /></span>{" "}
              <span>Master Data</span> <span><ChevronRight /></span>{" "}
              <span>Special ID</span>
            </h5>
          </div>
          {isSuperAdmin && (
            <div className="button-row justify-content-end">
              {/* Add New → navigate to form page */}
              <Link href={`${formAction}?action=add`} className="button primary">Add New</Link>
              {/* Export */}
              <button type="button" className="button secondary"
                onClick={() => console.log("Export Excel:", activeFilters)}>
                Export to Excel
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="container">
        <div className="card-container">
          <SpecialConditionFilterClient
            keyword={keyword}
            specialCode={specialCode}
            onKeywordChange={setKeyword}
            onSpecialCodeChange={setSpecialCode}
            onSearch={handleSearch}
          />

          <Pagination
            pagination={pagination}
            formAction={formAction}
            onPageChange={goToPage}
          />

          <SpecialConditionTableClient
            items={items}
            isSuperAdmin={isSuperAdmin}
            baseUrl={formAction}
          />
        </div>
      </div>
    </main>
  )
}