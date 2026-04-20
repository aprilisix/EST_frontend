"use client"

import { useParams, useSearchParams } from "next/navigation"
import TicketByAdminHeader from "./TicketByAdminHeader"
import Pagination from "@/components/reports/shared/Pagination"
import { useQueryState } from "@/hooks/useQueryState"
import CancelButton from "@/components/ticket-on-hand/CancelButton"
import {
    findEmployee,
    mockTicketOnHandAdmin,
    paginateList,
} from "@/data/mockTicketByAdminTabs"
import type { PaginationMeta } from "@/types/report-types"

const PER_PAGE = 10
const CURRENT_USER_ROLE = "Super"

interface Props { perno: string }

export default function TicketOnHandAdminClient() {
    const searchParams = useSearchParams()
    const perno = searchParams.get("perno") || ""
    const employee = findEmployee(perno.trim())
    const params = useParams()
    const system = (params?.system as string) ?? "E-Staff"
    const formAction = `/HREST/${system}/Settings/Master/TicketByAdmin/TicketOnHand`

    const { currentPage, perPage, goToPage } = useQueryState(PER_PAGE)

    const allTickets = perno ? mockTicketOnHandAdmin : []
    const { items, totalPages } = paginateList(allTickets, currentPage, perPage)
    const pagination: PaginationMeta = { currentPage, perPage, totalPages }

    return (
        <main className="master-data-container ticket">
            <div id="loading-container" />

            <TicketByAdminHeader
                system={system} perno={perno} employee={employee}
                activeTab="TicketOnHand" pageTitle="Ticket On Hand" userRole={CURRENT_USER_ROLE}
            />

            {employee && (
                <div className="container">
                    <div className="card-container">
                        <Pagination pagination={pagination} formAction={formAction} onPageChange={goToPage} />

                        <div className="table-wrapper ticket-on-hand-table">
                            <div className="table-container">
                                <div className="table-head">
                                    <div className="container">
                                        <div className="row">
                                            <div>Ticket No</div>
                                            <div>Passenger Name</div>
                                            <div>Routing</div>
                                            <div>Action</div>
                                        </div>
                                    </div>
                                </div>
                                <div className="table-body">
                                    <div className="container">
                                        {items.length === 0 ? (
                                            <div className="row" style={{ justifyContent: "center", padding: "24px 0", color: "#6c757d" }}>No data found</div>
                                        ) : items.map((ticket) => (
                                            <div key={ticket.ticketNo} className="row">
                                                <div>{ticket.ticketNo}</div>
                                                <div>{ticket.passengerName}</div>
                                                <div>{ticket.routing}</div>
                                                <div>
                                                    {/* Reuse CancelButton จาก ticket-on-hand */}
                                                    <CancelButton
                                                        ticketNo={ticket.ticketNo}
                                                        passengerName={ticket.passengerName}
                                                        system={system}
                                                    />
                                                </div>
                                            </div>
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