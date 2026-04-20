"use client"

import { useState, useEffect, useRef } from "react"
import { useParams, useRouter } from "next/navigation"
import {
  mockSpecialCodes,
  getSpecialConditionByTxId,
  getFamilyByPerno,
  type FamilyMember,
} from "@/data/mockSpecialCondition"
import { DateInput } from "@/components/shared/DateInput"
import { MultiSelectCheckbox } from "@/components/shared/MultiSelectCheckbox"
import { PersonnelFields } from "./PersonnelFields"
import { FamilyTable } from "./FamilyTable"
import { DeleteModal } from "./DeleteModal"
import useFormValidator from "@/hooks/useFormValidator"

const CURRENT_USER_ROLE = "Super"

const TICKET_TYPE_OPTIONS = [
  { value: "ALL",       label: "ALL" },
  { value: "R1100",     label: "R1 100%" },
  { value: "R2100",     label: "R2 100%" },
  { value: "R2100-MSP", label: "R2 100% MSP" },
  { value: "ZLR1",      label: "ZLR1" },
  { value: "ZLR1C",     label: "ZLR1C" },
  { value: "ZLR1U",     label: "ZLR1U" },
  { value: "ZLR2",      label: "ZLR2" },
  { value: "ZLR2C",     label: "ZLR2C" },
  { value: "ZLR2U",     label: "ZLR2U" },
  { value: "ZHR2",      label: "ZHR2" },
  { value: "ZHR2C",     label: "ZHR2C" },
  { value: "ZHR2U",     label: "ZHR2U" },
]

declare const flatpickr: (el: HTMLElement, opts: Record<string, unknown>) => {
  destroy: () => void; setDate: (d: string, t?: boolean) => void; set: (k: string, v: unknown) => void
}

const ChevronRight = () => (
  <svg width="6" height="11" viewBox="0 0 6 11" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path fillRule="evenodd" clipRule="evenodd" d="M0.125526 0.612651C0.292893 0.46425 0.56425 0.46245 0.731617 0.612651L5.87447 5.22804C6.04184 5.37824 6.04184 5.62176 5.87447 5.77196L0.731617 10.3873C0.56425 10.5376 0.292893 10.5376 0.125526 10.3873C-0.0418419 10.2371 -0.0418419 9.99362 0.125526 9.84342L4.96534 5.5L0.125526 1.15658C-0.0418419 1.00638 -0.0418419 0.762853 0.125526 0.612651Z" fill="#212529" />
  </svg>
)

interface FormProps { action?: string; txid?: string }

export default function SpecialConditionFormClient({ action, txid = "" }: FormProps) {
  const params = useParams()
  const router = useRouter()
  const system = (params?.system as string) ?? "E-Staff"
  const listUrl = `/HREST/${system}/Settings/Master/SpecialID`

  const isAdd        = action === "add"
  const isView       = action === "view"
  const isUpdate     = action === "update"
  const isDisabled   = action === "view"
  const isSuperAdmin = CURRENT_USER_ROLE === "Super"
  const header       = isAdd ? "Add" : isUpdate ? "Edit" : "View"

  const existing = txid ? getSpecialConditionByTxId(txid) : undefined

  const [perNo, setPerNo]               = useState(existing?.perNo ?? "")
  const [staffName, setStaffName]       = useState(existing?.staffName ?? "")
  const [functionName, setFunctionName] = useState(existing?.function ?? "")
  const [specialCode, setSpecialCode]   = useState(existing?.specialCode ?? "")
  const [startDate, setStartDate]       = useState(existing?.startDate ?? "")
  const [endDate, setEndDate]           = useState(existing?.endDate ?? "")
  const [selectedTicketTypes, setSelectedTicketTypes] = useState<string[]>(
    existing?.ticketType ? existing.ticketType.split(",") : []
  )
  const [selectedFamilyIds, setSelectedFamilyIds] = useState<string[]>(
    existing?.familyId ? existing.familyId.split(",").filter(Boolean) : []
  )
  const [specialRemark, setSpecialRemark]     = useState(existing?.specialRemark ?? "")
  const [familyMembers, setFamilyMembers]     = useState<FamilyMember[]>(
    existing ? getFamilyByPerno(existing.perNo) : []
  )
  const [showTable, setShowTable]             = useState(false)
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const endFpRef = useRef<ReturnType<typeof flatpickr> | null>(null)
  const specialCodeRef = useRef<HTMLSelectElement>(null)

  useEffect(() => {
  const $ = (window as any).$
  if (!specialCodeRef.current || !$) return

  const el = $(specialCodeRef.current)

  el.select2({
    width: "100%",
  })

  el.on("change", function (e: any) {
    setSpecialCode(e.target.value)
  })

  return () => {
    el.select2("destroy")
  }
}, [])

  useEffect(() => {
    if (existing && (isUpdate || isView)) {
      setShowTable(familyMembers.filter((f) => f.familyCode === "Child").length > 0)
    }
  }, [])

  const handleSearchPerno = () => {
    if (!perNo.trim()) return
    setStaffName(`STAFF/${perNo}`)
    setFunctionName("Staff Function")
    const members = getFamilyByPerno(perNo)
    setFamilyMembers(members)
    setSelectedFamilyIds([])
    setShowTable(members.filter((f) => f.familyCode === "Child").length > 0)
  }

const { validate } = useFormValidator()

const handleSave = () => {
  const isValid = validate([
    { value: specialCode, message: "Special Code is required", type: "required" },
    { value: startDate, message: "Start Date is required", type: "required" },

    {
      value: { startDate, endDate },
      message: "End Date must be after Start Date",
      custom: ({ startDate, endDate }) =>
        !endDate || endDate >= startDate,
    },

    {
      value: selectedTicketTypes,
      message: "Please select at least 1 ticket type",
      custom: (val) => Array.isArray(val) && val.length > 0,
    },
  ])

  if (!isValid) return

  console.log(isAdd ? "Add:" : "Edit:", {
    txId: txid || undefined,
    perNo,
    staffName,
    function: functionName,
    specialCode,
    startDate,
    endDate,
    ticketType: selectedTicketTypes.join(","),
    familyId: selectedFamilyIds.join(","),
    specialRemark,
  })

  router.push(listUrl)
}

  const handleDelete = () => { console.log("Delete txId:", txid); router.push(listUrl) }

  const childMembers = familyMembers.filter((f) => f.familyCode === "Child")

  return (
    <>
      <form id="manage_form" method="POST">
        <main className="master-data-special-condition edit">

          {/* ── Page Title ── */}
          <div className="page-title">
            <div className="container">
              <h5>
                <span>Settings</span> <span><ChevronRight /></span>{" "}
                <span>Master Data</span> <span><ChevronRight /></span>{" "}
                <span>Special ID</span> <span><ChevronRight /></span>{" "}
                <span>{header}</span>
              </h5>
            </div>
          </div>

          <div className="container">
            <div className="card-container">
              <div><h2>{header} Special ID</h2></div>

              {/* ── Personnel Number / Name / Function ── */}
              <PersonnelFields
                perNo={perNo} staffName={staffName} functionName={functionName}
                isAdd={isAdd} isDisabled={isDisabled}
                onPerNoChange={setPerNo} onSearch={handleSearchPerno}
              />

              {/* ── Special Code + Dates + Ticket Type ── */}
              <div className="row">
                <div className="col-12 col-md-4">
                  <div className="input-group">
                    <label><span>Special Code</span></label>
                    <select ref={specialCodeRef} id="specialCode" name="specialCode"
                      required value={specialCode}
                      onChange={(e) => setSpecialCode(e.target.value)}
                      disabled={isDisabled} suppressHydrationWarning>
                      <option value="" disabled>Select</option>
                      {mockSpecialCodes.map((s) => (
                        <option key={s.code} value={s.code}>{s.code} : {s.desc}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="col-12 col-md-4">
                  <DateInput id="startDate" name="startDate" label="Start Date"
                    value={startDate}
                    onChange={(v) => { setStartDate(v); endFpRef.current?.set("minDate", v || null) }}
                    required disabled={isDisabled} />
                </div>

                <div className="col-12 col-md-4">
                  <DateInput id="endDate" name="endDate" label="End Date"
                    value={endDate} onChange={setEndDate} disabled={isDisabled}
                    onReady={(fp) => { endFpRef.current = fp }} />
                </div>

                <div className="col-12 col-md-4" style={{ position: "relative" }}>
                  <MultiSelectCheckbox
                    name="ticketType" label="Ticket type"
                    options={TICKET_TYPE_OPTIONS}
                    value={selectedTicketTypes}
                    onChange={setSelectedTicketTypes}
                    disabled={isDisabled}
                  />
                </div>
              </div>

              {/* ── table-wrapper ── */}
              <div className="table-wrapper">

                {/* ── Family Table ── */}
                {showTable && (
                  <FamilyTable
                    members={childMembers}
                    selectedIds={selectedFamilyIds}
                    isDisabled={isDisabled}
                    onToggle={(id, checked) =>
                      setSelectedFamilyIds((prev) =>
                        checked ? [...prev, id] : prev.filter((v) => v !== id)
                      )
                    }
                  />
                )}

                {/* ── Remark ── */}
                <div className="row">
                  <div className="col-12">
                    <div className="input-group">
                      <label><span>Remark</span></label>
                      <input type="text" id="specialRemark" name="specialRemark"
                        value={specialRemark}
                        onChange={(e) => setSpecialRemark(e.target.value)}
                        disabled={isDisabled} />
                    </div>
                  </div>
                </div>

                {/* ── Audit fields (update only) ── */}
                {isUpdate && existing && (
                  <div className="row">
                    <div className="col-6">
                      <div className="input-group">
                        <label><span>Created Date</span></label>
                        <strong><span id="created_date">{existing.createdTimestamp ?? ""}</span></strong>
                      </div>
                    </div>
                    <div className="col-6">
                      <div className="input-group">
                        <label><span>Created By</span></label>
                        <strong><span id="created_by">{existing.createdBy ?? ""}</span></strong>
                      </div>
                    </div>
                    <div className="col-6">
                      <div className="input-group">
                        <label><span>Updated Date</span></label>
                        <strong>{existing.modTimestamp ?? ""}</strong>
                      </div>
                    </div>
                    <div className="col-6">
                      <div className="input-group">
                        <label><span>Updated By</span></label>
                        <strong><span id="mod_by">{existing.modBy ?? ""}</span></strong>
                      </div>
                    </div>
                  </div>
                )}

                {/* ── Buttons ── */}
                <div className="button-row justify-content-between">
                  {isUpdate && isSuperAdmin && (
                    <div className="button-row w-100">
                      <button className="delete button" type="button"
                        disabled={isDisabled} onClick={() => setShowDeleteModal(true)}>
                        Delete
                      </button>
                    </div>
                  )}
                  <div className="button-row w-100">
                    <a href={listUrl} className="button ghost">Cancel</a>
                    {!isView && (
                      <button type="button" className="primary button"
                        disabled={isDisabled} onClick={handleSave}>
                        Save
                      </button>
                    )}
                    <input type="hidden" id="txid" name="txid" value={txid} />
                    <input type="hidden" name="action" value={action} />
                  </div>
                </div>

              </div>{/* /table-wrapper */}
            </div>
          </div>
        </main>
      </form>

      {showDeleteModal && (
        <DeleteModal
          perNo={perNo}
          onClose={() => setShowDeleteModal(false)}
          onConfirm={handleDelete}
        />
      )}
    </>
  )
}