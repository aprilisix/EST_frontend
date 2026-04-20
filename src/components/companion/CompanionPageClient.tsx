"use client"

import { useState, useMemo, useRef, useEffect } from "react"
import { useRouter, useParams } from "next/navigation"
import Pagination from "@/components/reports/shared/Pagination"
import CompanionTableClient from "@/components/companion/CompanionTableClient"
import { EditStatusModal } from "@/components/companion/CompanionModals"
import { useQueryState } from "@/hooks/useQueryState"
import useSelect2Modal from "@/hooks/useSelect2Modal"

import type { RegisterCompanionItem, RegisterStatus, CompanionStatus } from "@/data/companionData"
import type { PaginationMeta } from "@/types/report-types"

declare const flatpickr: (el: HTMLElement, options: Record<string, unknown>) => { destroy: () => void }

function DateInput({ id, name, placeholder, value, onChange }: {
    id: string; name: string; placeholder: string; value: string; onChange: (v: string) => void
}) {
    const ref = useRef<HTMLInputElement>(null)
    useEffect(() => {
        if (!ref.current || typeof flatpickr === "undefined") return
        const fp = flatpickr(ref.current, {
            enableTime: false, dateFormat: "d/m/Y",
            onChange: (_: unknown, dateStr: string) => onChange(dateStr),
        })
        return () => fp.destroy()
    }, [])
    return (
        <input ref={ref} type="text" id={id} name={name} placeholder={placeholder}
            value={value} onChange={(e) => onChange(e.target.value)} />
    )
}

const BREADCRUMB_SVG = (
    <svg width="6" height="11" viewBox="0 0 6 11" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path fillRule="evenodd" clipRule="evenodd"
            d="M0.125526 0.612651C0.292893 0.46245 0.56425 0.46245 0.731617 0.612651L5.87447 5.22804C6.04184 5.37824 6.04184 5.62176 5.87447 5.77196L0.731617 10.3873C0.56425 10.5376 0.292893 10.5376 0.125526 10.3873C-0.0418419 10.2371 -0.0418419 9.99362 0.125526 9.84342L4.96534 5.5L0.125526 1.15658C-0.0418419 1.00638 -0.0418419 0.762853 0.125526 0.612651Z"
            fill="#212529" />
    </svg>
)

interface Props {
    initialItems: RegisterCompanionItem[]
}

interface FilterState {
    personnelNumber: string
    companionName: string
    registerDateFrom: string
    registerDateTo: string
    registerStatus: RegisterStatus
}

const initialFilter: FilterState = {
    personnelNumber: "",
    companionName: "",
    registerDateFrom: "",
    registerDateTo: "",
    registerStatus: "",
}

export default function CompanionPageClient({ initialItems }: Props) {
    const router = useRouter()
    const params = useParams()
    const system = (params?.system as string) ?? ""
    const { currentPage, perPage, goToPage } = useQueryState(10)

    const [filter, setFilter] = useState<FilterState>(initialFilter)
    const [applied, setApplied] = useState<FilterState>(initialFilter)
    const [editItem, setEditItem] = useState<RegisterCompanionItem | null>(null)
    const modalRef = useRef<HTMLDivElement>(null)
    useSelect2Modal(modalRef)

    const handleChange = (field: keyof FilterState, value: string) => {
        setFilter((prev) => ({ ...prev, [field]: value }))
    }

    const handleSearch = () => {
        setApplied(filter)
        goToPage(1)
    }

    const handleReset = () => {
        setFilter(initialFilter)
        setApplied(initialFilter)
        goToPage(1)
    }

    const handleView = (txId: string) => {
        router.push(`/HREST/${system}/Settings/Companion/form?txId=${txId}`)
    }

    const handleEditStatus = (txId: string, status: CompanionStatus) => {
        console.log("Edit companion status", { txId, status })
        setEditItem(null)
    }

    const filtered = useMemo(() => {
        return initialItems.filter((item) => {
            if (applied.personnelNumber && !item.perno.includes(applied.personnelNumber)) return false
            if (applied.companionName) {
                const fullName = [item.firstname, item.middlename, item.lastname].join(" ").toLowerCase()
                if (!fullName.includes(applied.companionName.toLowerCase())) return false
            }
            if (applied.registerStatus && item.status !== applied.registerStatus) return false
            return true
        })
    }, [initialItems, applied])

    const totalPages = Math.max(1, Math.ceil(filtered.length / perPage))
    const paginated = filtered.slice((currentPage - 1) * perPage, currentPage * perPage)
    const pagination: PaginationMeta = { currentPage, perPage, totalPages }

    return (
        <>
            <form id="filter-form">
                <main className="setting-companion">
                    {/* Breadcrumb */}
                    <div className="page-title">
                        <div className="container">
                            <div>
                                <h5>
                                    <span>Settings</span> <span>{BREADCRUMB_SVG}</span>{" "}
                                    <span>Companion</span>
                                </h5>
                            </div>
                        </div>
                    </div>

                    <div ref={modalRef} className="container">
                        <div className="card-container">
                            {/* Search */}
                            <div className="search-input-container">
                                <div className="input-group">
                                    <label><span>Personnel Number</span></label>
                                    <input
                                        type="text"
                                        name="personnelNumber"
                                        value={filter.personnelNumber}
                                        placeholder=""
                                        onChange={(e) => handleChange("personnelNumber", e.target.value)}
                                    />
                                </div>
                                <div className="input-group">
                                    <label><span>Companion's Name</span></label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={filter.companionName}
                                        placeholder=""
                                        onChange={(e) => handleChange("companionName", e.target.value)}
                                    />
                                </div>
                                <div className="input-group">
                                    <label><span>Register Date</span></label>
                                    <div className="date-group">
                                        <div className="from">
                                            <DateInput
                                                id="registerDateFrom"
                                                name="registerDateFrom"
                                                placeholder="From"
                                                value={filter.registerDateFrom}
                                                onChange={(v) => handleChange("registerDateFrom", v)}
                                            />
                                        </div>
                                        <div className="to">
                                            <DateInput
                                                id="registerDateTo"
                                                name="registerDateTo"
                                                placeholder="To"
                                                value={filter.registerDateTo}
                                                onChange={(v) => handleChange("registerDateTo", v)}
                                            />
                                        </div>
                                    </div>
                                </div>
                                <div className="input-group">
                                    <label><span>Register Status</span></label>
                                    <select
                                        name="registerStatus"
                                        className="select-2 destination"
                                        value={filter.registerStatus}
                                        onChange={(e) => handleChange("registerStatus", e.target.value as RegisterStatus)}
                                    >
                                        <option disabled value="">Select Status</option>
                                        <option value="W">Processing</option>
                                        <option value="Y">Approved</option>
                                        <option value="R">Rejected</option>
                                        <option value="N">Inactive</option>
                                    </select>
                                </div>
                                <div className="input-group">
                                    <button type="button" className="button primary" onClick={handleSearch}>
                                        Search
                                    </button>
                                </div>
                                <div className="input-group">
                                    <button type="button" className="button ghost" onClick={handleReset}>
                                        Reset
                                    </button>
                                </div>
                            </div>

                            <input type="hidden" id="currentPage" name="currentPage" value={currentPage} readOnly />
                            <input type="hidden" id="perPage" name="perPage" value={perPage} readOnly />

                            <div className="table-option"></div>
                        </div>

                        {/* Companion table section */}
                        <div className="companion-table">
                            <div>
                                <div className="d-flex justify-content-end align-items-center">
                                    <div className="info me-3 mb-3">
                                        Total {totalPages} pages
                                    </div>
                                    <Pagination pagination={pagination} onPageChange={goToPage} />
                                </div>
                            </div>

                            <CompanionTableClient
                                items={paginated}
                                onView={handleView}
                                onEdit={setEditItem}
                            />
                        </div>
                    </div>
                </main>
            </form>

            {/* Edit Status Modal */}
            {editItem && (
                <EditStatusModal
                    item={editItem}
                    onClose={() => setEditItem(null)}
                    onSave={handleEditStatus}
                />
            )}
        </>
    )
}