"use client"

import { useParams, useRouter, useSearchParams } from "next/navigation"
import RequestRefundFilterClient from "./RequestRefundFilterClient"
import RequestRefundTableClient from "./RequestRefundTableClient"
import Pagination from "@/components/reports/shared/Pagination"
import {
  filterRefundItems,
  paginateItems,
} from "@/data/mockRequestRefund"
import type { PaginationMeta } from "@/types/report-types"
import { useQueryState } from "@/hooks/useQueryState"

const PER_PAGE = 10

export default function RequestRefundClientWrapper() {
  const params = useParams()
  const router = useRouter()
  const searchParams = useSearchParams()

  const systemParam = params?.system
  const system =
    typeof systemParam === "string" && systemParam !== ""
      ? systemParam
      : "E-Staff"
  const formAction = `/HREST/${system}/RequestRefund`

  // ── Query State (แทน useState) ─────────────────────────────
  const { currentPage, perPage } = useQueryState(PER_PAGE)

  // ── Filters from URL ───────────────────────────────────────
  const perno = searchParams.get("perno") || ""
  const ticketNo = searchParams.get("ticketNo") || ""
  const date = searchParams.get("date") || ""

  // ── Derive displayed data ──────────────────────────────────
  const filtered = filterRefundItems({ perno, ticketNo, date })

  const { items, totalPages } = paginateItems(
    filtered,
    currentPage,
    perPage
  )

  const pagination: PaginationMeta = {
    currentPage,
    perPage,
    totalPages,
  }

  // ── Handlers ───────────────────────────────────────────────
  const handleSearch = (filters: { perno: string; ticketNo: string; date: string }) => {
    const params = new URLSearchParams()

    params.set("currentPage", "1")
    params.set("perPage", String(PER_PAGE))

    if (filters.perno) params.set("perno", filters.perno)
    if (filters.ticketNo) params.set("ticketNo", filters.ticketNo)
    if (filters.date) params.set("date", filters.date)

    router.push(`${formAction}?${params.toString()}`)
  }

  const handleDelete = (ticketNumbers: string[]) => {
    // TODO: call API
    console.log("Delete tickets:", ticketNumbers)
  }

  const handleExport = (filters: { perno: string; ticketNo: string; date: string }) => {
    // TODO: trigger Excel download
    console.log("Export with params:", filters)
  }

  return (
    <>
      <RequestRefundFilterClient
        perPage={perPage}
        onSearch={handleSearch}
        onExport={handleExport}
        initialPerno={perno}
        initialTicketNo={ticketNo}
        initialDate={date}
      />

      <Pagination
        pagination={pagination}
        formAction={formAction}
        extraParams={{ perno, ticketNo, date }}
      />

      <RequestRefundTableClient
        items={items}
        onDelete={handleDelete}
      />
    </>
  )
}