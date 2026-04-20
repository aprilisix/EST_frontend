"use client"

import { useState, useEffect, useRef } from "react"
import type { TerminationItem } from "@/data/mockTerminationCode"
import useSelect2Modal from "@/hooks/useSelect2Modal"
import useFormValidator from "@/hooks/useFormValidator"
type StatusUI = "" | "Y" | "N"

function TicketTypeRow({
    id, label, checked, onCheck,
    showDomInter = false, dom = "", inter = "", onDom, onInter,
}: {
    id: string; label: string; checked: boolean; onCheck: (v: boolean) => void
    showDomInter?: boolean; dom?: string; inter?: string
    onDom?: (v: string) => void; onInter?: (v: string) => void
}) {
    return (
        <div className="row termination-ticket-type">
            <div className="col-6 col-md-4">
                <div>
                    <label>
                        <input type="checkbox" id={id} name={id.replace(/_new|_edit/, "")} value="Y"
                            checked={checked} onChange={(e) => onCheck(e.target.checked)} />
                        {" "}<span>{label}</span>
                    </label>
                </div>
            </div>
            {showDomInter && (
                <>
                    <div className="col-6 col-md-4">
                        <div className="input-group">
                            <div className="terminatecode-inputcount">
                                <label>DOM</label>
                                <input type="text" id={`r2100-msp-dom_${id.includes("_new") ? "new" : "edit"}`}
                                    name="r2100MSPDom" placeholder="count of Dom"
                                    value={dom} onChange={(e) => onDom?.(e.target.value)} />
                            </div>
                        </div>
                    </div>
                    <div className="col-6 col-md-4">
                        <div className="input-group">
                            <div className="terminatecode-inputcount">
                                <label>Inter</label>
                                <input type="text" id={`r2100-msp-inter_${id.includes("_new") ? "new" : "edit"}`}
                                    name="r2100MSPInter" placeholder="count of Inter"
                                    value={inter} onChange={(e) => onInter?.(e.target.value)} />
                            </div>
                        </div>
                    </div>
                </>
            )}
        </div>
    )
}

// ─── Shared form body (Add & Edit share same structure) ───────────────────────
function TerminationFormBody({
    suffix,
    code, desc, yosMin, yosMax, status,
    r1100d, r2100msp, r2100MSPDom, r2100MSPInter,
    zed, zLR1, zLR2, zHR2,
    zedCount, zLR1Count,
    showZedCountSector, showZLR1CountSector,
    setCode, setDesc, setYosMin, setYosMax, setStatus,
    setR1100d, setR2100msp, setR2100MSPDom, setR2100MSPInter,
    setZed, setZLR1, setZLR2, setZHR2,
    setZedCount, setZLR1Count,
    setShowZedCountSector, setShowZLR1CountSector,
    codeReadOnly,
    auditFields,
}: {
    suffix: "new" | "edit"
    code: string; desc: string; yosMin: string; yosMax: string; status: StatusUI
    r1100d: boolean; r2100msp: boolean; r2100MSPDom: string; r2100MSPInter: string
    zed: boolean; zLR1: boolean; zLR2: boolean; zHR2: boolean
    zedCount: string; zLR1Count: string
    showZedCountSector: boolean; showZLR1CountSector: boolean
    setCode: (v: string) => void; setDesc: (v: string) => void
    setYosMin: (v: string) => void; setYosMax: (v: string) => void; setStatus: (v: StatusUI) => void
    setR1100d: (v: boolean) => void; setR2100msp: (v: boolean) => void
    setR2100MSPDom: (v: string) => void; setR2100MSPInter: (v: string) => void
    setZed: (v: boolean) => void; setZLR1: (v: boolean) => void
    setZLR2: (v: boolean) => void; setZHR2: (v: boolean) => void
    setZedCount: (v: string) => void; setZLR1Count: (v: string) => void
    setShowZedCountSector: (v: boolean) => void; setShowZLR1CountSector: (v: boolean) => void
    codeReadOnly?: boolean
    auditFields?: React.ReactNode
}) {
    // ZED onChange — mirrors handleCheckZEDChange in JS
    const handleZEDChange = (checked: boolean) => {
        setZed(checked)
        if (checked) {
            setZLR1(true); setZLR2(true); setZHR2(true)
            setShowZLR1CountSector(false); setShowZedCountSector(true)
        } else {
            setZLR1(false); setZLR2(false); setZHR2(false)
            setShowZLR1CountSector(true); setShowZedCountSector(false)
        }
    }

    // ZLR1/ZLR2/ZHR2 onChange — mirrors handleCheckAllZED in JS
    const handleZSubChange = (setter: (v: boolean) => void, checked: boolean) => {
        setter(checked)
        if (!checked) {
            setZed(false); setShowZedCountSector(false); setShowZLR1CountSector(true)
        }
    }

    return (
        <div className="container">
            <div className="row">
                <div className="col-12 col-md-6">
                    <div className="input-group">
                        <label><span>Code</span></label>
                        {codeReadOnly
                            ? <><span id={`label_edit`}>{code}</span><input type="hidden" id={`code_${suffix}`} name="code" value={code} /></>
                            : <input type="text" id={`code_${suffix}`} name="code" placeholder="" value={code}
                                onChange={(e) => setCode(e.target.value.toUpperCase())} required />
                        }
                    </div>
                </div>
            </div>
            <div className="row">
                <div className="col-12">
                    <div className="input-group">
                        <label><span>Description</span></label>
                        <input type="text" id={`desc_${suffix}`} name="desc" placeholder="" value={desc}
                            onChange={(e) => setDesc(e.target.value)} required />
                    </div>
                </div>
            </div>
            <div className="row">
                <div className="col-6 col-md-4">
                    <div className="input-group">
                        <label><span>YOS Min &gt;=</span></label>
                        <input type="text" id={`yos_min_${suffix}`} name="yos_min" placeholder=""
                            value={yosMin} onChange={(e) => setYosMin(e.target.value)} required />
                    </div>
                </div>
                <div className="col-6 col-md-4">
                    <div className="input-group">
                        <label><span>YOS &lt; Max</span></label>
                        <input type="text" id={`yos_max_${suffix}`} name="yos_max" placeholder=""
                            value={yosMax} onChange={(e) => setYosMax(e.target.value)} required />
                    </div>
                </div>
            </div>

            {/* Ticket Type checkboxes */}
            <div className="row">
                <div className="input-group"><label>Ticket Type</label></div>
                <div className="checkbox-list">

                    {/* R1 100% D */}
                    <TicketTypeRow id={`r1100d_${suffix}`} label="R1 100% D"
                        checked={r1100d} onCheck={setR1100d} />

                    {/* R2 100% MSP */}
                    <TicketTypeRow id={`r2100msp_${suffix}`} label="R2 100% MSP"
                        checked={r2100msp} onCheck={setR2100msp}
                        showDomInter dom={r2100MSPDom} inter={r2100MSPInter}
                        onDom={setR2100MSPDom} onInter={setR2100MSPInter} />

                    {/* ZED */}
                    <div className="row termination-ticket-type">
                        <div className="col-6 col-md-4">
                            <div>
                                <label>
                                    <input type="checkbox" id={`zed_${suffix}`} name="zed" value="Y"
                                        checked={zed} onChange={(e) => handleZEDChange(e.target.checked)} />
                                    {" "}<span>ZED</span>
                                </label>
                            </div>
                        </div>
                        {showZedCountSector && (
                            <div className="col-6 col-md-4" id={`zed-count_${suffix}_sector`}>
                                <div className="input-group">
                                    <input type="text" id={`zed-count_${suffix}`} name="zedCount"
                                        placeholder="count of ZED" value={zedCount} onChange={(e) => setZedCount(e.target.value)} />
                                </div>
                            </div>
                        )}
                    </div>

                    {/* ZLR1 */}
                    <div className="row termination-ticket-type">
                        <div className="col-6 col-md-4 terminate-code-sub-type-zed">
                            <div>
                                <label>
                                    <input type="checkbox" id={`zLR1_${suffix}`} name="zLR1" value="Y"
                                        checked={zLR1} onChange={(e) => handleZSubChange(setZLR1, e.target.checked)} />
                                    {" "}<span>ZLR1</span>
                                </label>
                            </div>
                        </div>
                        {showZLR1CountSector && (
                            <div className="col-6 col-md-4" id={`zlr1-count_${suffix}_sector`}>
                                <div className="input-group">
                                    <input type="text" id={`zlr1-count_${suffix}`} name="zlr1Count"
                                        placeholder="count of ZLR1" value={zLR1Count} onChange={(e) => setZLR1Count(e.target.value)} />
                                </div>
                            </div>
                        )}
                    </div>

                    {/* ZLR2 */}
                    <div className="row termination-ticket-type">
                        <div className="col-6 col-md-4 terminate-code-sub-type-zed">
                            <div>
                                <label>
                                    <input type="checkbox" id={`zLR2_${suffix}`} name="zLR2" value="Y"
                                        checked={zLR2} onChange={(e) => handleZSubChange(setZLR2, e.target.checked)} />
                                    {" "}<span>ZLR2</span>
                                </label>
                            </div>
                        </div>
                    </div>

                    {/* ZHR2 */}
                    <div className="row termination-ticket-type">
                        <div className="col-6 col-md-4 terminate-code-sub-type-zed">
                            <div>
                                <label>
                                    <input type="checkbox" id={`zHR2_${suffix}`} name="zHR2" value="Y"
                                        checked={zHR2} onChange={(e) => handleZSubChange(setZHR2, e.target.checked)} />
                                    {" "}<span>ZHR2</span>
                                </label>
                            </div>
                        </div>
                    </div>

                </div>
            </div>

            {/* Remark */}
            <div className="row remark-msg">
                <span>Remark Please enter -1 if unilimited</span>
            </div>

            {/* Status */}
            <div className="row">
                <div className="col-12 col-md-8">
                    <div className="input-group">
                        <label><span>Status</span></label>
                        <select className="select-2" id={`status_${suffix}`} name="status" value={status}
                            onChange={(e) => setStatus(e.target.value as StatusUI)} required>
                            <option value="" disabled>Select</option>
                            <option value="N">N</option>
                            <option value="Y">Y</option>
                        </select>
                    </div>
                </div>
            </div>

            {/* Audit fields (edit only) */}
            {auditFields}
        </div>
    )
}

// ─── Add Modal ────────────────────────────────────────────────────────────────
interface AddModalProps {
    onClose: () => void
    onSave: (data: Omit<TerminationItem, "txid" | "createdDate" | "createdBy" | "modDate" | "modBy" | "r1100" | "r1100Count" | "r1100DCount" | "r2100" | "r2100Dom" | "r2100Inter" | "zLR2Count" | "zHR2Count">) => void
}

export function TerminationAddModal({ onClose, onSave }: AddModalProps) {
    const [code, setCode] = useState("")
    const [desc, setDesc] = useState("")
    const [yosMin, setYosMin] = useState("")
    const [yosMax, setYosMax] = useState("")
    const [status, setStatus] = useState<StatusUI>("")
    const [r1100d, setR1100d] = useState(false)
    const [r2100msp, setR2100msp] = useState(false)
    const [r2100MSPDom, setR2100MSPDom] = useState("")
    const [r2100MSPInter, setR2100MSPInter] = useState("")
    const [zed, setZed] = useState(false)
    const [zLR1, setZLR1] = useState(false)
    const [zLR2, setZLR2] = useState(false)
    const [zHR2, setZHR2] = useState(false)
    const [zedCount, setZedCount] = useState("")
    const [zLR1Count, setZLR1Count] = useState("")
    const [showZedCountSector, setShowZedCountSector] = useState(false)
    const [showZLR1CountSector, setShowZLR1CountSector] = useState(true)
    const modalRef = useRef<HTMLDivElement>(null)
    useSelect2Modal(modalRef)

    const { validate } = useFormValidator()
    const handleSave = () => {
        const isValid = validate([
            { value: code, message: "Code is required", type: "required" },
            { value: yosMin, message: "YOS Min is required", type: "required" },
            { value: yosMax, message: "YOS Max is required", type: "required" },
            { value: status, message: "Status is required", type: "required" },
            {
                value: { yosMin, yosMax },
                message: "Min value must be less than Max value",
                custom: ({ yosMin, yosMax }) =>
                    parseInt(yosMin) <= parseInt(yosMax),
            },
        ])

        if (!isValid) return

        onSave({
            code: code.trim(),
            desc,
            yosMin,
            yosMax,
            status: status as "Y" | "N",
            r1100d: r1100d ? "Y" : "N",
            r2100msp: r2100msp ? "Y" : "N",
            r2100MSPDom,
            r2100MSPInter,
            zLR1: zLR1 ? "Y" : "N",
            zLR2: zLR2 ? "Y" : "N",
            zHR2: zHR2 ? "Y" : "N",
            zLR1Count,
        })
    }

    return (
        <>
            <div className="modal-backdrop fade show" style={{ zIndex: 1040 }} onClick={onClose} />
            <div ref={modalRef} className="modal fade show modal-container" id="addConfigModal" role="dialog" style={{ display: "block", zIndex: 1045 }}>
                <div className="modal-dialog modal-xl">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h1 className="modal-title"><span>Add Termination Code</span></h1>
                        </div>
                        <div className="modal-body">
                            <TerminationFormBody suffix="new"
                                code={code} desc={desc} yosMin={yosMin} yosMax={yosMax} status={status}
                                r1100d={r1100d} r2100msp={r2100msp} r2100MSPDom={r2100MSPDom} r2100MSPInter={r2100MSPInter}
                                zed={zed} zLR1={zLR1} zLR2={zLR2} zHR2={zHR2} zedCount={zedCount} zLR1Count={zLR1Count}
                                showZedCountSector={showZedCountSector} showZLR1CountSector={showZLR1CountSector}
                                setCode={setCode} setDesc={setDesc} setYosMin={setYosMin} setYosMax={setYosMax} setStatus={setStatus}
                                setR1100d={setR1100d} setR2100msp={setR2100msp} setR2100MSPDom={setR2100MSPDom} setR2100MSPInter={setR2100MSPInter}
                                setZed={setZed} setZLR1={setZLR1} setZLR2={setZLR2} setZHR2={setZHR2}
                                setZedCount={setZedCount} setZLR1Count={setZLR1Count}
                                setShowZedCountSector={setShowZedCountSector} setShowZLR1CountSector={setShowZLR1CountSector}
                            />
                        </div>
                        <div className="modal-footer">
                            <div className="container">
                                <div className="button-row justify-content-end">
                                    <button type="button" className="ghost button" onClick={onClose}>Close</button>
                                    <button type="button" className="primary button" onClick={handleSave}>Save</button>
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
interface EditModalProps {
    item: TerminationItem
    isSuperAdmin: boolean
    onClose: () => void
    onSave: (data: TerminationItem) => void
    onDelete: (txid: string) => void
}

export function TerminationEditModal({ item, isSuperAdmin, onClose, onSave, onDelete }: EditModalProps) {
    const [code, setCode] = useState(item.code)
    const [desc, setDesc] = useState(item.desc)
    const [yosMin, setYosMin] = useState(item.yosMin)
    const [yosMax, setYosMax] = useState(item.yosMax)
    const [status, setStatus] = useState<StatusUI>(item.status)
    const [r1100d, setR1100d] = useState(item.r1100d === "Y")
    const [r2100msp, setR2100msp] = useState(item.r2100msp === "Y")
    const [r2100MSPDom, setR2100MSPDom] = useState(item.r2100MSPDom)
    const [r2100MSPInter, setR2100MSPInter] = useState(item.r2100MSPInter)
    const [zed, setZed] = useState(false)
    const [zLR1, setZLR1] = useState(item.zLR1 === "Y")
    const [zLR2, setZLR2] = useState(item.zLR2 === "Y")
    const [zHR2, setZHR2] = useState(item.zHR2 === "Y")
    const [zedCount, setZedCount] = useState("")
    const [zLR1Count, setZLR1Count] = useState(item.zLR1Count)
    const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)

    // ZED logic: if all Z checked and counts equal → ZED mode
    const isZEDMode = item.zLR1 === "Y" && item.zLR2 === "Y" && item.zHR2 === "Y"
        && item.zLR1Count === item.zLR2Count && item.zLR1Count === item.zHR2Count
    const [showZedCountSector, setShowZedCountSector] = useState(isZEDMode)
    const [showZLR1CountSector, setShowZLR1CountSector] = useState(!isZEDMode && item.zLR1 === "Y")

    const modalRef = useRef<HTMLDivElement>(null)
    useSelect2Modal(modalRef)

    useEffect(() => {
        setCode(item.code); setDesc(item.desc); setYosMin(item.yosMin); setYosMax(item.yosMax)
        setStatus(item.status); setR1100d(item.r1100d === "Y"); setR2100msp(item.r2100msp === "Y")
        setR2100MSPDom(item.r2100MSPDom); setR2100MSPInter(item.r2100MSPInter)
        setZLR1(item.zLR1 === "Y"); setZLR2(item.zLR2 === "Y"); setZHR2(item.zHR2 === "Y")
        setZLR1Count(item.zLR1Count)
        const zedMode = item.zLR1 === "Y" && item.zLR2 === "Y" && item.zHR2 === "Y" && item.zLR1Count === item.zLR2Count && item.zLR1Count === item.zHR2Count
        setZed(zedMode); setShowZedCountSector(zedMode)
        setShowZLR1CountSector(!zedMode && item.zLR1 === "Y")
        if (zedMode) setZedCount(item.zLR1Count)
    }, [item])

    if (showDeleteConfirm) {
        return (
            <TerminationDeleteModal
                code={item.code}
                onClose={() => setShowDeleteConfirm(false)}
                onConfirm={() => onDelete(item.txid)}
            />
        )
    }

    return (
        <>
            <div className="modal-backdrop fade show" style={{ zIndex: 1040 }} onClick={onClose} />
            <div ref={modalRef} className="modal fade show modal-container" id="editConfigModal" role="dialog" style={{ display: "block", zIndex: 1045 }}>
                <div className="modal-dialog modal-xl">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h1 className="modal-title"><span id="label_edit">{item.code}</span></h1>
                        </div>
                        <div className="modal-body">
                            <TerminationFormBody suffix="edit" codeReadOnly
                                code={code} desc={desc} yosMin={yosMin} yosMax={yosMax} status={status}
                                r1100d={r1100d} r2100msp={r2100msp} r2100MSPDom={r2100MSPDom} r2100MSPInter={r2100MSPInter}
                                zed={zed} zLR1={zLR1} zLR2={zLR2} zHR2={zHR2} zedCount={zedCount} zLR1Count={zLR1Count}
                                showZedCountSector={showZedCountSector} showZLR1CountSector={showZLR1CountSector}
                                setCode={setCode} setDesc={setDesc} setYosMin={setYosMin} setYosMax={setYosMax} setStatus={setStatus}
                                setR1100d={setR1100d} setR2100msp={setR2100msp} setR2100MSPDom={setR2100MSPDom} setR2100MSPInter={setR2100MSPInter}
                                setZed={setZed} setZLR1={setZLR1} setZLR2={setZLR2} setZHR2={setZHR2}
                                setZedCount={setZedCount} setZLR1Count={setZLR1Count}
                                setShowZedCountSector={setShowZedCountSector} setShowZLR1CountSector={setShowZLR1CountSector}
                                auditFields={
                                    <div className="row">
                                        <div className="col-12 col-md-6"><div className="input-group"><label><span>Created Datetime</span></label><strong><span id="created_date_edit">{item.createdDate ?? ""}</span></strong></div></div>
                                        <div className="col-12 col-md-6"><div className="input-group"><label><span>Created by</span></label><strong><span id="created_by_edit">{item.createdBy ?? ""}</span></strong></div></div>
                                        <div className="col-12 col-md-6"><div className="input-group"><label><span>Changed Datetime</span></label><strong><span id="mod_date_edit">{item.modDate && item.modDate !== "null" ? item.modDate : ""}</span></strong></div></div>
                                        <div className="col-12 col-md-6"><div className="input-group"><label><span>Changed by</span></label><strong><span id="mod_by_edit">{item.modBy && item.modBy !== "null" ? item.modBy : ""}</span></strong></div></div>
                                    </div>
                                }
                            />
                        </div>
                        <div className="modal-footer">
                            <div className="container">
                                <div className="button-row-group">
                                    <div>
                                        {isSuperAdmin && (
                                            <button type="button" className="delete button" onClick={() => setShowDeleteConfirm(true)}>Delete</button>
                                        )}
                                    </div>
                                    <div className="button-row">
                                        <button type="button" className="ghost button" onClick={onClose}>Close</button>
                                        <button type="button" className="primary button"
                                            onClick={() => {
                                                if (parseInt(yosMin) > parseInt(yosMax)) { alert("Min value must be less than Max value."); return }
                                                onSave({ ...item, code, desc, yosMin, yosMax, status: status as "Y" | "N", r1100d: r1100d ? "Y" : "N", r2100msp: r2100msp ? "Y" : "N", r2100MSPDom, r2100MSPInter, zLR1: zLR1 ? "Y" : "N", zLR2: zLR2 ? "Y" : "N", zHR2: zHR2 ? "Y" : "N", zLR1Count })
                                            }}>
                                            Save
                                        </button>
                                        <input type="hidden" id="txid_edit" name="txid" value={item.txid} />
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

// ─── Delete Confirm Modal ─────────────────────────────────────────────────────
export function TerminationDeleteModal({ code, onClose, onConfirm }: {
    code: string; onClose: () => void; onConfirm: () => void
}) {
    return (
        <>
            <div className="modal-backdrop fade show" style={{ zIndex: 1050 }} onClick={onClose} />
            <div className="modal fade show modal-container" id="confirmDeleteConfigModal" role="dialog" style={{ display: "block", zIndex: 1055 }}>
                <div className="modal-dialog">
                    <div className="modal-content">
                        <div className="modal-header"><h1 className="modal-title"><span>Confirmation</span></h1></div>
                        <div className="modal-body">
                            <div className="container">
                                <br />
                                <p>Are you sure to delete Termination Code : <span id="label_del"><strong>{code}</strong></span> ?</p>
                            </div>
                        </div>
                        <div className="modal-footer">
                            <div className="container">
                                <div className="button-row justify-content-end">
                                    <button type="button" className="ghost button" onClick={onClose}>Close</button>
                                    <button type="button" id="btn_confirm" className="primary button" onClick={onConfirm}>Confirm</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}