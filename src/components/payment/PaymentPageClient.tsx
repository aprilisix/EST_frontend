"use client"

import { useState, useMemo } from "react"
import Pagination from "@/components/reports/shared/Pagination"
import PaymentSearchForm from "@/components/payment/PaymentSearchForm"
import PaymentTableClient from "@/components/payment/PaymentTableClient"
import { useQueryState } from "@/hooks/useQueryState"
import type { PaymentItem, ResultStatus, Channel, PaymentType } from "@/data/paymentData"
import type { PaginationMeta } from "@/types/report-types"

export interface SearchState {
  createdTimeStamp: string
  perNo: string
  epNumber: string
  resultStatus: ResultStatus
  str: string
  pnr: string
  ticketNumber: string
  channel: Channel
  paidTimeStamp: string
  amount: string
  paymentType: PaymentType
  refId: string
  txId: string
}

const initialSearch: SearchState = {
  createdTimeStamp: "",
  perNo: "",
  epNumber: "",
  resultStatus: "",
  str: "",
  pnr: "",
  ticketNumber: "",
  channel: "",
  paidTimeStamp: "",
  amount: "",
  paymentType: "",
  refId: "",
  txId: "",
}

const BREADCRUMB_SVG = (
  <svg width="6" height="11" viewBox="0 0 6 11" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M0.125526 0.612651C0.292893 0.46245 0.56425 0.46245 0.731617 0.612651L5.87447 5.22804C6.04184 5.37824 6.04184 5.62176 5.87447 5.77196L0.731617 10.3873C0.56425 10.5376 0.292893 10.5376 0.125526 10.3873C-0.0418419 10.2371 -0.0418419 9.99362 0.125526 9.84342L4.96534 5.5L0.125526 1.15658C-0.0418419 1.00638 -0.0418419 0.762853 0.125526 0.612651Z"
      fill="#212529"
    />
  </svg>
)

interface Props {
  initialItems: PaymentItem[]
}

export default function PaymentPageClient({ initialItems }: Props) {
  const { currentPage, perPage, goToPage } = useQueryState(10)

  const [search, setSearch] = useState<SearchState>(initialSearch)
  const [applied, setApplied] = useState<SearchState>(initialSearch)

  const handleChange = (field: keyof SearchState, value: string) => {
    setSearch((prev) => ({ ...prev, [field]: value }))
  }

  const handleSearch = () => {
    setApplied(search)
    goToPage(1)
  }

  const filtered = useMemo(() => {
    return initialItems.filter((item) => {
      if (applied.perNo && !item.perNo.includes(applied.perNo)) return false
      if (applied.epNumber && !(item.epNumber ?? "").includes(applied.epNumber)) return false
      if (applied.resultStatus && item.resultStatus !== applied.resultStatus) return false
      if (applied.str && !(item.str ?? "").includes(applied.str)) return false
      if (applied.pnr && !(item.pnr ?? "").includes(applied.pnr)) return false
      if (applied.ticketNumber && !(item.ticketNumber ?? "").includes(applied.ticketNumber)) return false
      if (applied.channel && item.channel !== applied.channel) return false
      if (applied.amount && !item.amount.includes(applied.amount)) return false
      if (applied.paymentType && item.paymentType !== applied.paymentType) return false
      if (applied.refId && !(item.refId ?? "").includes(applied.refId)) return false
      if (applied.txId && !(item.txId ?? "").includes(applied.txId)) return false
      return true
    })
  }, [initialItems, applied])

  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage))
  const paginated = filtered.slice((currentPage - 1) * perPage, currentPage * perPage)

  const pagination: PaginationMeta = { currentPage, perPage, totalPages }

  return (
    <main className="master-data-container">
      {/* Breadcrumb */}
      <div className="page-title">
        <div className="container">
          <div>
            <h5>
              <span>Settings</span> <span>{BREADCRUMB_SVG}</span>{" "}
              <span>Master Data</span> <span>{BREADCRUMB_SVG}</span>{" "}
              <span>Payment</span>
            </h5>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="card-container">
          {/* Search */}
          <PaymentSearchForm
            search={search}
            onChange={handleChange}
            onSearch={handleSearch}
          />

          {/* Pagination */}
          <Pagination
            pagination={pagination}
            onPageChange={goToPage}
          />
          <input type="hidden" id="perPage" name="perPage" value={perPage} readOnly />
          <input type="hidden" id="currentPage" name="currentPage" value={currentPage} readOnly />

          {/* Table */}
          <PaymentTableClient items={paginated} />
        </div>
      </div>
    </main>
  )
}