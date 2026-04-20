"use client"

import { useRouter, usePathname, useSearchParams } from "next/navigation"

export default function Pagination({
  currentPage,
  totalPages,
  perPage,
}: {
  currentPage: number
  totalPages:  number
  perPage:     number
}) {
  const router     = useRouter()
  const pathname   = usePathname()
  const searchParams = useSearchParams()

  const goTo = (page: number) => {
    const params = new URLSearchParams(searchParams.toString())
    params.set("page",    String(page))
    params.set("perPage", String(perPage))
    router.push(`${pathname}?${params.toString()}`)
  }

  // page range — แสดง current ± 1
  const startPage = Math.max(1, currentPage - 1)
  const endPage   = Math.min(totalPages, currentPage + 1)
  const pages     = Array.from({ length: endPage - startPage + 1 }, (_, i) => startPage + i)

  return (
    <nav aria-label="Page navigation" style={{ marginTop: 16 }}>
      <div className="d-flex justify-content-end">
        <ul className="pagination">
          {/* Previous */}
          <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
            <a className="page-link" href="#"
              onClick={(e) => { e.preventDefault(); if (currentPage > 1) goTo(currentPage - 1) }}>
              Previous
            </a>
          </li>

          {/* First page + ellipsis */}
          {startPage > 1 && (
            <>
              <li className="page-item">
                <a className="page-link" href="#" onClick={(e) => { e.preventDefault(); goTo(1) }}>1</a>
              </li>
              {startPage > 2 && (
                <li className="page-item disabled"><span className="page-link">...</span></li>
              )}
            </>
          )}

          {/* Page numbers */}
          {pages.map((p) => (
            <li key={p} className={`page-item ${currentPage === p ? "active" : ""}`}>
              <a className="page-link" href="#"
                onClick={(e) => { e.preventDefault(); goTo(p) }}>
                {p}
              </a>
            </li>
          ))}

          {/* Last page + ellipsis */}
          {endPage < totalPages && (
            <>
              {endPage < totalPages - 1 && (
                <li className="page-item disabled"><span className="page-link">...</span></li>
              )}
              <li className="page-item">
                <a className="page-link" href="#"
                  onClick={(e) => { e.preventDefault(); goTo(totalPages) }}>
                  {totalPages}
                </a>
              </li>
            </>
          )}

          {/* Next */}
          <li className={`page-item ${currentPage === totalPages ? "disabled" : ""}`}>
            <a className="page-link" href="#"
              onClick={(e) => { e.preventDefault(); if (currentPage < totalPages) goTo(currentPage + 1) }}>
              Next
            </a>
          </li>
        </ul>
      </div>
    </nav>
  )
}