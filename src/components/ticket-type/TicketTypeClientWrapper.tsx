"use client"

import { useState, useEffect } from "react"
import { useParams } from "next/navigation"
import Pagination from "@/components/reports/shared/Pagination"
import {
  filterTicketTypes,
  paginateTicketTypes,
  type TicketTypeItem,
} from "@/data/mockTicketType"
import type { PaginationMeta } from "@/types/report-types"

const PER_PAGE = 10
const CURRENT_USER_ROLE = "Super"

const ChevronRight = () => (
  <svg width="6" height="11" viewBox="0 0 6 11" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path fillRule="evenodd" clipRule="evenodd" d="M0.125526 0.612651C0.292893 0.46245 0.56425 0.46245 0.731617 0.612651L5.87447 5.22804C6.04184 5.37824 6.04184 5.62176 5.87447 5.77196L0.731617 10.3873C0.56425 10.5376 0.292893 10.5376 0.125526 10.3873C-0.0418419 10.2371 -0.0418419 9.99362 0.125526 9.84342L4.96534 5.5L0.125526 1.15658C-0.0418419 1.00638 -0.0418419 0.762853 0.125526 0.612651Z" fill="#212529" />
  </svg>
)

// ─── Edit Modal — 
function EditModal({ item, onClose, onSave }: {
  item: TicketTypeItem
  onClose: () => void
  onSave: (data: TicketTypeItem) => void
}) {
  const [empDom, setEmpDom] = useState(item.empDom)
  const [empInter, setEmpInter] = useState(item.empInter)
  const [empTotal, setEmpTotal] = useState(item.empTotal)
  const [childDom, setChildDom] = useState(item.childDom)
  const [childInter, setChildInter] = useState(item.childInter)
  const [childTotal, setChildTotal] = useState(item.childTotal)
  const [spDom, setSpDom] = useState(item.spDom)
  const [spInter, setSpInter] = useState(item.spInter)
  const [spTotal, setSpTotal] = useState(item.spTotal)
  const [fatherDom, setFatherDom] = useState(item.fatherDom)
  const [fatherInter, setFatherInter] = useState(item.fatherInter)
  const [fatherTotal, setFatherTotal] = useState(item.fatherTotal)
  const [motherDom, setMotherDom] = useState(item.motherDom)
  const [motherInter, setMotherInter] = useState(item.motherInter)
  const [motherTotal, setMotherTotal] = useState(item.motherTotal)
  const [comDom, setComDom] = useState(item.comDom)
  const [comInter, setComInter] = useState(item.comInter)
  const [comTotal, setComTotal] = useState(item.comTotal)

  useEffect(() => {
    setEmpDom(item.empDom); setEmpInter(item.empInter); setEmpTotal(item.empTotal)
    setChildDom(item.childDom); setChildInter(item.childInter); setChildTotal(item.childTotal)
    setSpDom(item.spDom); setSpInter(item.spInter); setSpTotal(item.spTotal)
    setFatherDom(item.fatherDom); setFatherInter(item.fatherInter); setFatherTotal(item.fatherTotal)
    setMotherDom(item.motherDom); setMotherInter(item.motherInter); setMotherTotal(item.motherTotal)
    setComDom(item.comDom); setComInter(item.comInter); setComTotal(item.comTotal)
  }, [item])

  return (
    <>
      <div className="modal-backdrop fade show" style={{ zIndex: 1040 }} onClick={onClose} />
      <div
        className="modal fade show modal-container"
        id="editConfigModal"
        role="dialog"
        style={{ display: "block", zIndex: 1045 }}
      >
        {/* class="modal-dialog-ticket-type" ตรงตาม JSP */}
        <div className="modal-dialog modal-dialog-ticket-type">
          <div className="modal-content">
            <div className="modal-header">
              <h1 className="modal-title"><span>Edit Ticket Type</span></h1>
            </div>
            <div className="modal-body">
              <div className="container">
                <div className="row">

                  {/* Ticket Type — read only */}
                  <div className="col-12 col-md-6">
                    <div className="input-group">
                      <label><span>Ticket Type</span></label>
                      <span id="label_edit">{item.ticketType}</span>
                      <input type="hidden" id="ticket-type" name="ticketType" value={item.ticketType} />
                    </div>
                  </div>

                  {/* Ticket Subtype — read only */}
                  <div className="col-12 col-md-6">
                    <div className="input-group">
                      <label><span>Ticket Subtype</span></label>
                      <span id="label_subtype_edit">{item.subType}</span>
                      <input type="hidden" id="sub-type" name="subType" value={item.subType} />
                    </div>
                  </div>

                  {/* Emp quota */}
                  <div className="col-12 col-md-4">
                    <div className="input-group">
                      <label><span>Emp Dom</span></label>
                      <input type="text" id="emp-dom" name="empDom" value={empDom} onChange={(e) => setEmpDom(e.target.value)} />
                    </div>
                  </div>
                  <div className="col-12 col-md-4">
                    <div className="input-group">
                      <label><span>Emp Inter</span></label>
                      <input type="text" id="emp-inter" name="empInter" value={empInter} onChange={(e) => setEmpInter(e.target.value)} />
                    </div>
                  </div>
                  <div className="col-12 col-md-4">
                    <div className="input-group">
                      <label><span>Emp Total Quota</span></label>
                      <input type="text" id="emp-total" name="empTotal" value={empTotal} onChange={(e) => setEmpTotal(e.target.value)} />
                    </div>
                  </div>

                  {/* Child quota */}
                  <div className="col-12 col-md-4">
                    <div className="input-group">
                      <label><span>Child Dom</span></label>
                      <input type="text" id="child-dom" name="childDom" value={childDom} onChange={(e) => setChildDom(e.target.value)} />
                    </div>
                  </div>
                  <div className="col-12 col-md-4">
                    <div className="input-group">
                      <label><span>Child Inter</span></label>
                      <input type="text" id="child-inter" name="childInter" value={childInter} onChange={(e) => setChildInter(e.target.value)} />
                    </div>
                  </div>
                  <div className="col-12 col-md-4">
                    <div className="input-group">
                      <label><span>Child Total Quota</span></label>
                      <input type="text" id="child-total" name="childTotal" value={childTotal} onChange={(e) => setChildTotal(e.target.value)} />
                    </div>
                  </div>

                  {/* Spouse quota */}
                  <div className="col-12 col-md-4">
                    <div className="input-group">
                      <label><span>Spouse Dom</span></label>
                      <input type="text" id="spouse-dom" name="spouseDom" value={spDom} onChange={(e) => setSpDom(e.target.value)} />
                    </div>
                  </div>
                  <div className="col-12 col-md-4">
                    <div className="input-group">
                      <label><span>Spouse Inter</span></label>
                      <input type="text" id="spouse-inter" name="spouseInter" value={spInter} onChange={(e) => setSpInter(e.target.value)} />
                    </div>
                  </div>
                  <div className="col-12 col-md-4">
                    <div className="input-group">
                      <label><span>Spouse Total Quota</span></label>
                      <input type="text" id="spouse-total" name="spouseTotal" value={spTotal} onChange={(e) => setSpTotal(e.target.value)} />
                    </div>
                  </div>

                  {/* Father quota */}
                  <div className="col-12 col-md-4">
                    <div className="input-group">
                      <label><span>Father Dom</span></label>
                      <input type="text" id="father-dom" name="fatherDom" value={fatherDom} onChange={(e) => setFatherDom(e.target.value)} />
                    </div>
                  </div>
                  <div className="col-12 col-md-4">
                    <div className="input-group">
                      <label><span>Father Inter</span></label>
                      <input type="text" id="father-inter" name="fatherInter" value={fatherInter} onChange={(e) => setFatherInter(e.target.value)} />
                    </div>
                  </div>
                  <div className="col-12 col-md-4">
                    <div className="input-group">
                      <label><span>Father Total Quota</span></label>
                      <input type="text" id="father-total" name="fatherTotal" value={fatherTotal} onChange={(e) => setFatherTotal(e.target.value)} />
                    </div>
                  </div>

                  {/* Mother quota */}
                  <div className="col-12 col-md-4">
                    <div className="input-group">
                      <label><span>Mother Dom</span></label>
                      <input type="text" id="mother-dom" name="motherDom" value={motherDom} onChange={(e) => setMotherDom(e.target.value)} />
                    </div>
                  </div>
                  <div className="col-12 col-md-4">
                    <div className="input-group">
                      <label><span>Mother Inter</span></label>
                      <input type="text" id="mother-inter" name="motherInter" value={motherInter} onChange={(e) => setMotherInter(e.target.value)} />
                    </div>
                  </div>
                  <div className="col-12 col-md-4">
                    <div className="input-group">
                      <label><span>Mother Total Quota</span></label>
                      <input type="text" id="mother-total" name="motherTotal" value={motherTotal} onChange={(e) => setMotherTotal(e.target.value)} />
                    </div>
                  </div>

                  {/* Companion quota */}
                  <div className="col-12 col-md-4">
                    <div className="input-group">
                      <label><span>Companion Dom</span></label>
                      <input type="text" id="companion-dom" name="companionDom" value={comDom} onChange={(e) => setComDom(e.target.value)} />
                    </div>
                  </div>
                  <div className="col-12 col-md-4">
                    <div className="input-group">
                      <label><span>Companion Inter</span></label>
                      <input type="text" id="companion-inter" name="companionInter" value={comInter} onChange={(e) => setComInter(e.target.value)} />
                    </div>
                  </div>
                  <div className="col-12 col-md-4">
                    <div className="input-group">
                      <label><span>Companion Total Quota</span></label>
                      <input type="text" id="companion-total" name="companionTotal" value={comTotal} onChange={(e) => setComTotal(e.target.value)} />
                    </div>
                  </div>

                </div>
              </div>
            </div>
            <div className="modal-footer">
              <div className="container">
                <div className="button-row-group">
                  <div />
                  <div className="button-row">
                    <button type="button" className="ghost button" onClick={onClose}>Close</button>
                    <button
                      type="button"
                      className="primary button"
                      onClick={() =>
                        onSave({ ...item, empDom, empInter, empTotal, childDom, childInter, childTotal, spDom, spInter, spTotal, fatherDom, fatherInter, fatherTotal, motherDom, motherInter, motherTotal, comDom, comInter, comTotal })
                      }
                    >
                      Save
                    </button>
                    <input type="hidden" id="txid" name="txid" value={item.txid} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

// ─── Wrapper ──────────────────────────────────────────────────────────────────
export default function TicketTypeClientWrapper() {
  const params = useParams()
  const system = (params?.system as string) ?? "E-Staff"
  const formAction = `/HREST/${system}/Settings/Configs/TicketType`

  const [keyword, setKeyword] = useState("")
  const [currentPage, setCurrentPage] = useState(1)
  const [editItem, setEditItem] = useState<TicketTypeItem | null>(null)

  const filtered = filterTicketTypes({ keyword })
  const { items, totalPages, perPage } = paginateTicketTypes(filtered, currentPage, PER_PAGE)
  const pagination: PaginationMeta = { currentPage, perPage, totalPages }

  const handleSearch = (kw: string) => { setKeyword(kw); setCurrentPage(1) }

  const safe = (v: string | null | undefined) => (!v || v === "" ? "-" : v)

  const COLUMNS = [
    "Ticket Type", "Sub Type", "Ticket Name", "Category", "Cargo",
    "Employee Type", "Job Status", "Employee Status", "Work Location",
    "Child", "Child Min", "Child Max", "Marital",
    "Is Employee", "Is Spouse", "Is Father", "Is Mother", "Is Companion",
    "Start Date", "End Date", "Year Min", "Year Max",
    "Employee Total Quota", "Employee Domestic Quota", "Employee International Quota",
    "Child Total Quota", "Child Domestic Quota", "Child International Quota",
    "Spouse Total Quota", "Spouse Domestic Quota", "Spouse International Quota",
    "Father Total Quota", "Father Domestic Quota", "Father International Quota",
    "Mother Total Quota", "Mother Domestic Quota", "Mother International Quota",
    "Companion Total Quota", "Companion Domestic Quota", "Companion International Quota",
    "Repeat Day", "Is Append", "Ticket Type 1A",
    "Created Timestamp", "Modified Timestamp", "Created By", "Modified By", "Active Status",
  ]

  return (
    <>
      <div className="page-title">
        <div className="container">
          <div>
            <h5>
              <span>Settings</span> <span><ChevronRight /></span>{" "}
              <span>Configuration</span> <span><ChevronRight /></span>{" "}
              <span>Ticket Type</span>
            </h5>
          </div>
          {/* Add New is commented out in original JSP */}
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
            onPageChange={setCurrentPage}
          />

          <div className="table-wrapper ticket-type-table">
            <div className="table-container">
              <div className="table-head">
                <div className="container">
                  <div className="row">
                    {COLUMNS.map((col) => <div key={col}>{col}</div>)}
                  </div>
                </div>
              </div>
              <div className="table-body">
                <div className="container">
                  {items.length === 0 ? (
                    <div className="row" style={{ justifyContent: "center", padding: "24px 0", color: "#6c757d" }}>
                      No data found
                    </div>
                  ) : (
                    items.map((item) => (
                      <div
                        className="row"
                        key={item.txid}
                        style={{ cursor: "pointer" }}
                        onClick={() => setEditItem(item)}
                      >
                        <div>{safe(item.ticketType)}</div>
                        <div>{safe(item.subType)}</div>
                        <div>{safe(item.desc)}</div>
                        <div>{safe(item.category)}</div>
                        <div>{safe(item.cargo)}</div>
                        <div>{safe(item.employeeType)}</div>
                        <div>{safe(item.issue)}</div>
                        <div>{safe(item.status)}</div>
                        <div>-</div>
                        <div>{safe(item.child)}</div>
                        <div>{safe(item.childMin)}</div>
                        <div>{safe(item.childMax)}</div>
                        <div>{safe(item.marital)}</div>
                        <div>-</div>
                        <div>{safe(item.spouse)}</div>
                        <div>{safe(item.father)}</div>
                        <div>{safe(item.mother)}</div>
                        <div>-</div>
                        <div>{safe(item.startDate)}</div>
                        <div>{safe(item.endDate)}</div>
                        <div>{safe(item.yearMin)}</div>
                        <div>{safe(item.yearMax)}</div>
                        <div>{safe(item.empTotal)}</div>
                        <div>{safe(item.empDom)}</div>
                        <div>{safe(item.empInter)}</div>
                        <div>{safe(item.childTotal)}</div>
                        <div>{safe(item.childDom)}</div>
                        <div>{safe(item.childInter)}</div>
                        <div>{safe(item.spTotal)}</div>
                        <div>{safe(item.spDom)}</div>
                        <div>{safe(item.spInter)}</div>
                        <div>{safe(item.fatherTotal)}</div>
                        <div>{safe(item.fatherDom)}</div>
                        <div>{safe(item.fatherInter)}</div>
                        <div>{safe(item.motherTotal)}</div>
                        <div>{safe(item.motherDom)}</div>
                        <div>{safe(item.motherInter)}</div>
                        <div>{safe(item.comTotal)}</div>
                        <div>{safe(item.comDom)}</div>
                        <div>{safe(item.comInter)}</div>
                        <div>{safe(item.repeatDay)}</div>
                        <div>{safe(item.isAppend)}</div>
                        <div>{safe(item.ticketType1A)}</div>
                        <div>{safe(item.createdTimestamp)}</div>
                        <div>{safe(item.modTimestamp)}</div>
                        <div>{safe(item.createdBy)}</div>
                        <div>{safe(item.modBy)}</div>
                        <div>{safe(item.status)}</div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {editItem && (
        <EditModal
          item={editItem}
          onClose={() => setEditItem(null)}
          onSave={(data) => { console.log("Edit TicketType:", data); setEditItem(null) }}
        />
      )}
    </>
  )
}