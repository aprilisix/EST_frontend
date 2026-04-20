"use client"

import { useState, useEffect, useRef  } from "react"
import { useParams } from "next/navigation"
import useSelect2Modal from "@/hooks/useSelect2Modal"
import Pagination from "@/components/reports/shared/Pagination"
import {
    filterWorkLocations,
    paginateWorkLocations,
    type WorkLocationItem,
} from "@/data/mockWorkLocation"
import type { PaginationMeta } from "@/types/report-types"

const PER_PAGE = 10
const CURRENT_USER_ROLE = "Super"

const ChevronRight = () => (
    <svg width="6" height="11" viewBox="0 0 6 11" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path fillRule="evenodd" clipRule="evenodd" d="M0.125526 0.612651C0.292893 0.46245 0.56425 0.46245 0.731617 0.612651L5.87447 5.22804C6.04184 5.37824 6.04184 5.62176 5.87447 5.77196L0.731617 10.3873C0.56425 10.5376 0.292893 10.5376 0.125526 10.3873C-0.0418419 10.2371 -0.0418419 9.99362 0.125526 9.84342L4.96534 5.5L0.125526 1.15658C-0.0418419 1.00638 -0.0418419 0.762853 0.125526 0.612651Z" fill="#212529" />
    </svg>
)

// ─── Add Modal ────────────────────────────────────────────────────────────────
function AddModal({ onClose, onSave }: {
    onClose: () => void
    onSave: (data: { perno: string; workLocation: string; status: string }) => void
}) {
    const [perno, setPerno] = useState("")
    const [workLocation, setWorkLocation] = useState("")
    const [status, setStatus] = useState("")
    const modalRef = useRef<HTMLDivElement>(null)
    useSelect2Modal(modalRef)

    return (
        <>
            <div className="modal-backdrop fade show" style={{ zIndex: 1040 }} onClick={onClose} />
            <div ref={modalRef} className="modal fade show modal-container" id="addConfigWorkLocation" role="dialog" style={{ display: "block", zIndex: 1045 }}>
                <div className="modal-dialog">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h1 className="modal-title"><span>Add Work Location</span></h1>
                        </div>
                        <div className="modal-body">
                            <div className="container">
                                <div className="row">
                                    <div className="col-12 col-md-6">
                                        <div className="input-group">
                                            <label><span>Perno</span></label>
                                            <input type="text" id="perno_add" name="perno_add" placeholder=""
                                                value={perno} onChange={(e) => setPerno(e.target.value)} />
                                        </div>
                                        <label><span>Status</span></label>
                                        <select className="select-2" id="status_add" name="status_add" value={status}
                                            onChange={(e) => setStatus(e.target.value)} required>
                                            <option value="" disabled>Select</option>
                                            <option value="N">N</option>
                                            <option value="Y">Y</option>
                                        </select>
                                    </div>
                                    <div className="col-12 col-md-6">
                                        <div className="input-group">
                                            <div className="input-group">
                                                <label><span>Work Location</span></label>
                                                <select className="select-2" id="worklocation_add" name="worklocation_add"
                                                    value={workLocation} onChange={(e) => setWorkLocation(e.target.value)} required>
                                                    <option value="" disabled>Select</option>
                                                    <option value="HKT">HKT</option>
                                                    <option value="KBV">KBV</option>
                                                </select>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="modal-footer">
                            <div className="container">
                                <div className="button-row justify-content-end">
                                    <button type="button" className="ghost button" onClick={onClose}>Close</button>
                                    <button type="button" className="primary button"
                                        onClick={() => {
                                            if (perno && workLocation && status) {
                                                onSave({ perno, workLocation, status })
                                            } else {
                                                alert("Please fill required fields")
                                            }
                                        }}>
                                        Save
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

// ─── Edit Modal ───────────────────────────────────────────────────────────────
function EditModal({ item, onClose, onSave }: {
    item: WorkLocationItem
    onClose: () => void
    onSave: (data: WorkLocationItem) => void
}) {
    const [perno, setPerno] = useState(item.perno)
    const [workLocation, setWorkLocation] = useState(item.workLocation)
    const [status, setStatus] = useState(item.status)

    const modalRef = useRef<HTMLDivElement>(null)
    useSelect2Modal(modalRef)

    useEffect(() => {
        setPerno(item.perno); setWorkLocation(item.workLocation); setStatus(item.status)
    }, [item])

    return (
        <>
            <div className="modal-backdrop fade show" style={{ zIndex: 1040 }} onClick={onClose} />
            <div ref={modalRef} className="modal fade show modal-container" id="editConfigWorkLocation" role="dialog" style={{ display: "block", zIndex: 1045 }}>
                <div className="modal-dialog">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h1 className="modal-title"><span>Edit Work Location</span></h1>
                        </div>
                        <div className="modal-body">
                            <div className="container">
                                <div className="row">
                                    <div className="col-12 col-md-6">
                                        <div className="input-group">
                                            <label><span>Perno</span></label>
                                            <input type="text" id="perno_edit" name="perno_edit" placeholder=""
                                                value={perno} onChange={(e) => setPerno(e.target.value)} />
                                        </div>
                                        <div className="input-group">
                                            <label><span>Status</span></label>
                                            <select className="select-2" value={status}
                                                onChange={(e) => setStatus(e.target.value as "Y" | "N")} required>
                                                <option value="" disabled>Select</option>
                                                <option value="N">N</option>
                                                <option value="Y">Y</option>
                                            </select>
                                        </div>
                                    </div>
                                    <div className="col-12 col-md-6">
                                        <div className="input-group">
                                            <div className="input-group">
                                                <label><span>Work Location</span></label>
                                                <select className="select-2" id="worklocation_edit" name="worklocation_edit"
                                                    value={workLocation} onChange={(e) => setWorkLocation(e.target.value as "HKT" | "KBV")} required>
                                                    <option value="" disabled>Select</option>
                                                    <option value="HKT">HKT</option>
                                                    <option value="KBV">KBV</option>
                                                </select>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="modal-footer">
                            <div className="container">
                                <div className="button-row justify-content-end">
                                    <button type="button" className="ghost button" onClick={onClose}>Close</button>
                                    <button type="button" className="primary button"
                                        onClick={() => onSave({ ...item, perno, workLocation: workLocation as "HKT" | "KBV", status: status as "Y" | "N" })}>
                                        Save
                                    </button>
                                    <input type="hidden" id="txid" name="txid" value={item.txid} />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

// ─── Wrapper ─────────────────────────────────────────────────────────────────
export default function WorkLocationClientWrapper() {
    const params = useParams()
    const system = (params?.system as string) ?? "E-Staff"
    const formAction = `/HREST/${system}/Settings/Configs/WorkLocation`

    const [keyword, setKeyword] = useState("")
    const [currentPage, setCurrentPage] = useState(1)
    const [showAddModal, setShowAddModal] = useState(false)
    const [editItem, setEditItem] = useState<WorkLocationItem | null>(null)

    const filtered = filterWorkLocations({ keyword })
    const { items, totalPages, perPage } = paginateWorkLocations(filtered, currentPage, PER_PAGE)
    const pagination: PaginationMeta = { currentPage, perPage, totalPages }
    const isSuperAdmin = CURRENT_USER_ROLE === "Super"

    const handleSearch = (kw: string) => { setKeyword(kw); setCurrentPage(1) }

    const nullSafe = (v: string | null | undefined) => (!v || v.toUpperCase() === "NULL" ? "" : v)

    return (
        <>
            <div className="page-title">
                <div className="container">
                    <div>
                        <h5>
                            <span>Settings</span> <span><ChevronRight /></span>{" "}
                            <span>Configuration</span> <span><ChevronRight /></span>{" "}
                            <span>WorkLocation(HKT/KBV)</span>
                        </h5>
                    </div>
                    {isSuperAdmin && (
                        <div>
                            <button className="button secondary" type="button" onClick={() => setShowAddModal(true)}>Add New</button>
                        </div>
                    )}
                </div>
            </div>

            <div className="container">
                <div className="card-container">
                    <div className="search-input-container">
                        <div className="input-group">
                            <input type="text" name="keyword" placeholder="" value={keyword}
                                onChange={(e) => setKeyword(e.target.value)}
                                onKeyDown={(e) => e.key === "Enter" && handleSearch(keyword)} />
                        </div>
                        <div className="input-group">
                            <button type="button" className="button primary" onClick={() => handleSearch(keyword)}>Search</button>
                        </div>
                    </div>

                    <Pagination
                        pagination={pagination}
                        onPageChange={(page) => setCurrentPage(page)}
                    />
                    
                    <div className="table-wrapper worklocation-table">
                        <div className="table-container">
                            <div className="table-head">
                                <div className="container">
                                    <div className="row">
                                        <div>Perno</div>
                                        <div>Work Location</div>
                                        <div>Created Datetime</div>
                                        <div>Created by</div>
                                        <div>Changed Datetime</div>
                                        <div>Changed by</div>
                                    </div>
                                </div>
                            </div>
                            <div className="table-body">
                                <div className="container">
                                    {items.length === 0 ? (
                                        <div className="row" style={{ justifyContent: "center", padding: "24px 0", color: "#6c757d" }}>No data found</div>
                                    ) : items.map((item) => (
                                        <div className="row" key={item.txid} style={{ cursor: "pointer" }} onClick={() => setEditItem(item)}>
                                            <div>{item.perno}</div>
                                            <div>{nullSafe(item.workLocation)}</div>
                                            <div>{nullSafe(item.createdTimestamp)}</div>
                                            <div>{nullSafe(item.createdBy)}</div>
                                            <div>{nullSafe(item.modTimestamp)}</div>
                                            <div>{nullSafe(item.modBy)}</div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {showAddModal && (
                <AddModal
                    onClose={() => setShowAddModal(false)}
                    onSave={(data) => { console.log("Add WorkLocation:", data); setShowAddModal(false) }}
                />
            )}
            {editItem && (
                <EditModal
                    item={editItem}
                    onClose={() => setEditItem(null)}
                    onSave={(data) => { console.log("Edit WorkLocation:", data); setEditItem(null) }}
                />
            )}
        </>
    )
}