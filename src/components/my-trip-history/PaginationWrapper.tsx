"use client"
import dynamic from "next/dynamic"

const Pagination = dynamic(() => import("./Pagination"), { ssr: false })

export default function PaginationWrapper({
  currentPage,
  totalPages,
  perPage,
}: {
  currentPage: number
  totalPages:  number
  perPage:     number
}) {
  return (
    <Pagination
      currentPage={currentPage}
      totalPages={totalPages}
      perPage={perPage}
    />
  )
}