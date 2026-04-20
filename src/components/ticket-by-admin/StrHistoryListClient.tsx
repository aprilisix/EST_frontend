"use client"

import { useState, useRef, useEffect } from "react"
import { useParams, useRouter, useSearchParams } from "next/navigation"
import Link from "next/link"
import TicketByAdminHeader from "./TicketByAdminHeader"
import Pagination from "@/components/reports/shared/Pagination"
import { useQueryState } from "@/hooks/useQueryState"
import {findEmployee, filterStrHistory, paginateList, getStrStatusLabel, combineTicketType, type StrHistoryModel,} from "@/data/mockTicketByAdminTabs"
import type { PaginationMeta } from "@/types/report-types"

const PER_PAGE = 10
const CURRENT_USER_ROLE = "Super"

declare const flatpickr: (el: HTMLElement, opts: Record<string, unknown>) => { destroy: () => void }

interface Props { perno: string }

export default function StrHistoryListClient() {
    const searchParams = useSearchParams()
    const perno = searchParams.get("perno") || ""
    const employee = findEmployee(perno.trim())
    const params = useParams()
    const router = useRouter()
    const system = (params?.system as string) ?? "E-Staff"
    const formAction = `/HREST/${system}/Settings/Master/TicketByAdmin/StrHistory`

    const { currentPage, perPage, goToPage } = useQueryState(PER_PAGE)

    const [strNumber, setStrNumber] = useState("")
    const [requestedDate, setRequestedDate] = useState("")
    const [activeStrNumber, setActiveStrNumber] = useState("")
    const [activeRequestedDate, setActiveRequestedDate] = useState("")
    const dateRef = useRef<HTMLInputElement>(null)

    useEffect(() => {
        if (!dateRef.current || typeof flatpickr === "undefined") return
        const fp = flatpickr(dateRef.current, {
            dateFormat: "m/Y",
            maxDate: new Date(),
            onChange: (_: unknown, s: string) => setRequestedDate(s),
        })
        return () => fp.destroy()
    }, [])

    const filtered = perno
        ? filterStrHistory({ perNo: perno, strNumber: activeStrNumber, requestedDate: activeRequestedDate })
        : []
    const { items, totalPages } = paginateList(filtered, currentPage, perPage)
    const pagination: PaginationMeta = { currentPage, perPage, totalPages }

    const handleSearch = () => {
        if (!perno.trim()) return

        setActiveStrNumber(strNumber)
        setActiveRequestedDate(requestedDate)

        router.push(
            `/HREST/${system}/Settings/Master/TicketByAdmin/StrHistory?perno=${encodeURIComponent(perno.trim())}`
        )
    }

    // Search icon (จาก JSP)
    const SearchIcon = () => (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="24" height="24" rx="4" fill="#F7D002" />
            <g clipPath="url(#str_search_clip)">
                <path d="M15.7429 14.3441C16.7112 13.0228 17.1449 11.3846 16.9572 9.75725C16.7695 8.12991 15.9743 6.63344 14.7307 5.56723C13.487 4.50102 11.8866 3.9437 10.2497 4.00678C8.61282 4.06985 7.06008 4.74866 5.90217 5.90741C4.74425 7.06615 4.06655 8.61938 4.00465 10.2563C3.94274 11.8933 4.50121 13.4933 5.56831 14.7361C6.6354 15.979 8.13244 16.7732 9.75992 16.9597C11.3874 17.1462 13.0253 16.7113 14.3459 15.7421H14.3449C14.3749 15.7821 14.4069 15.8201 14.4429 15.8571L18.2929 19.7071C18.4804 19.8947 18.7348 20.0002 19 20.0003C19.2653 20.0004 19.5198 19.8951 19.7074 19.7076C19.895 19.5201 20.0005 19.2657 20.0006 19.0005C20.0007 18.7352 19.8954 18.4807 19.7079 18.2931L15.8579 14.4431C15.8221 14.4069 15.7837 14.3735 15.7429 14.3431V14.3441ZM16.0009 10.5001C16.0009 11.2224 15.8586 11.9376 15.5822 12.6049C15.3058 13.2722 14.9007 13.8785 14.39 14.3892C13.8793 14.8999 13.2729 15.305 12.6057 15.5814C11.9384 15.8578 11.2232 16.0001 10.5009 16.0001C9.77863 16.0001 9.06343 15.8578 8.39614 15.5814C7.72885 15.305 7.12253 14.8999 6.61181 14.3892C6.10109 13.8785 5.69596 13.2722 5.41956 12.6049C5.14316 11.9376 5.0009 11.2224 5.0009 10.5001C5.0009 9.04141 5.58036 7.64246 6.61181 6.61101C7.64326 5.57956 9.04221 5.0001 10.5009 5.0001C11.9596 5.0001 13.3585 5.57956 14.39 6.61101C15.4214 7.64246 16.0009 9.04141 16.0009 10.5001Z" fill="#545454" />
            </g>
            <defs><clipPath id="str_search_clip"><rect width="16" height="16" fill="white" transform="translate(4 4)" /></clipPath></defs>
        </svg>
    )

    return (
        <main className="master-data-container ticket str-report">
            <div id="loading-container" />

            <TicketByAdminHeader
                system={system} perno={perno} employee={employee}
                activeTab="StrHistory" pageTitle="Ticket" userRole={CURRENT_USER_ROLE}
            />

            {employee && (
                <div className="container">
                    <div className="card-container">
                        {/* Filter */}
                        <div className="search-input-group">
                            <div className="input-group">
                                <label><span>Issue Month</span></label>
                                {/* ref แทน className="datepicker" */}
                                <input ref={dateRef} type="text" id="requestedDate" name="requestedDate"
                                    placeholder="" value={requestedDate} onChange={(e) => setRequestedDate(e.target.value)} />
                            </div>
                            <div className="input-group">
                                <label><span>STR Number</span></label>
                                <input type="text" id="strNumber" name="strNumber"
                                    value={strNumber} onChange={(e) => setStrNumber(e.target.value)}
                                    onKeyDown={(e) => e.key === "Enter" && handleSearch()} />
                            </div>
                            <div className="input-group">
                                <button className="link" type="button" onClick={handleSearch}>
                                    <SearchIcon />
                                </button>
                            </div>
                        </div>

                        <Pagination pagination={pagination} formAction={formAction} onPageChange={goToPage} />

                        {/* Table */}
                        <div className="table-wrapper">
                            <div className="table-container">
                                <div className="table-head">
                                    <div className="container">
                                        <div className="row">
                                            <div>STR No.</div>
                                            <div>Sector</div>
                                            <div>Issue Date</div>
                                            <div>Types of Tickets</div>
                                            <div>Refund/Void</div>
                                            <div>STR Status</div>
                                        </div>
                                    </div>
                                </div>
                                <div className="table-body">
                                    <div className="container">
                                        {items.length === 0 ? (
                                            <div className="row" style={{ justifyContent: "center", padding: "24px 0", color: "#6c757d" }}>No data found</div>
                                        ) : items.map((obj) => (
                                            obj.strNo ? (
                                                // row ที่มี strNo → link ไปหน้า form
                                                <Link
                                                    key={obj.txId}
                                                    href={`/HREST/${system}/Settings/Master/TicketByAdmin/StrHistory/form?strNo=${obj.strNo}&perno=${perno}`}
                                                    className="row"
                                                >
                                                    <div>{obj.strNo}</div>
                                                    <div>
                                                        {obj.strHistorySegmentModels.map((seg, i) => (
                                                            <div key={i}>{seg.boardPoint}-{seg.offPoint}</div>
                                                        ))}
                                                    </div>
                                                    <div>{obj.requestedDate}</div>
                                                    <div>{combineTicketType(obj.ticketType.trim(), obj.entitlementClass.trim())}</div>
                                                    <div>{obj.rv}</div>
                                                    <div>{getStrStatusLabel(obj.strStatus ?? "-")}</div>
                                                </Link>
                                            ) : (
                                                <a key={obj.txId} href="#" className="row">
                                                    <div>{obj.strNo ?? ""}</div>
                                                    <div>{obj.routing}</div>
                                                    <div>{obj.requestedDate}</div>
                                                    <div>{obj.ticketType.startsWith("Z") ? obj.ticketType.substring(0, 4) : obj.ticketType}</div>
                                                    <div>{obj.rv}</div>
                                                    <div>{getStrStatusLabel(obj.strStatus ?? "-")}</div>
                                                </a>
                                            )
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </main>
    )
}