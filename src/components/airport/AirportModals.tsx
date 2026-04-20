"use client"

import { useState, useEffect, useRef, forwardRef } from "react"
import useSelect2Modal from "@/hooks/useSelect2Modal"
import useFormValidator from "@/hooks/useFormValidator"
import type {
  AirportItem,
  CityCodeOption,
  ZoneCodeOption,
  RegionCodeOption,
} from "@/data/mockAirport"

const ModalShell = forwardRef<HTMLDivElement, {
  id: string
  title: string
  onClose: () => void
  footer: React.ReactNode
  children: React.ReactNode
}>(({ id, title, onClose, footer, children }, ref) => {
  return (
    <>
      <div
        className="modal-backdrop fade show"
        style={{ zIndex: 1040 }}
        onClick={onClose}
      />

      <div
        ref={ref}
        className="modal fade show modal-container"
        id={id}
        role="dialog"
        style={{ display: "block", zIndex: 1045 }}
      >
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h1 className="modal-title"><span>{title}</span></h1>
            </div>
            <div className="modal-body">
              <div className="container">
                <div className="row">
                  {children}
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <div className="container">{footer}</div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
})

ModalShell.displayName = "ModalShell"

// ─── Add Modal ────────────────────────────────────────────────────────────────
interface AddModalProps {
  cityCodes: CityCodeOption[]
  zoneCodes: ZoneCodeOption[]
  regionCodes: RegionCodeOption[]
  onClose: () => void
  onSave: (data: Omit<AirportItem, "txid" | "createdDate" | "createdBy" | "modDate" | "modBy">) => void
}

  export function AirportAddModal({ cityCodes, zoneCodes, regionCodes, onClose, onSave }: AddModalProps) {
    const [code, setCode] = useState("")
    const [desc, setDesc] = useState("")
    const [cityCode, setCityCode] = useState("")
    const [tgStation, setTgStation] = useState<"Y" | "N" | "">("")
    const [partZone, setPartZone] = useState<"D" | "I" | "">("")
    const [region, setRegion] = useState("")
    const [zoneCode, setZoneCode] = useState("")
    const [hardship, setHardship] = useState<"Y" | "N" | "">("")

    const modalRef = useRef<HTMLDivElement>(null)

    useSelect2Modal(modalRef)
    const { validate } = useFormValidator()

    const handleSave = () => {
  const isValid = validate([
    { value: code, message: "Please enter Airport Code", type: "required" },
    { value: desc, message: "Please enter Description", type: "required" },
    { value: tgStation, message: "Please select TG Station", type: "required" },
    { value: partZone, message: "Please select Part Zone", type: "required" },
    { value: zoneCode, message: "Please select Zone Code", type: "required" },
    { value: hardship, message: "Please select Hardship", type: "required" },
  ])

  if (!isValid) return

  onSave({
  code: code.toUpperCase(),
  desc,
  cityCode: cityCode || null,
  tgStation: tgStation || "N", 
  partZone: partZone || null,
  region: region || null,
  zoneCode,
  hardship: hardship || "N",
})
}

  return (
    <ModalShell
      ref={modalRef}
      id="addConfigAirportModal"
      title="Add Airport"
      onClose={onClose}
      footer={
        <div className="button-row justify-content-end">
          <button type="button" className="ghost button" onClick={onClose}>Close</button>
          <button type="button" className="primary button" onClick={handleSave}>Save</button>
        </div>
      }
    >
      {/* Airport Code — col-md-6 */}
      <div className="col-12 col-md-6">
        <div className="input-group">
          <label><span>Airport Code</span></label>
          <input
            type="text"
            id="code_new"
            name="code"
            placeholder=""
            value={code}
            onChange={(e) => setCode(e.target.value.toUpperCase())}
            maxLength={5}
            required
          />
        </div>
      </div>

      {/* Description — col-12 full width */}
      <div className="col-12">
        <div className="input-group">
          <label><span>Description</span></label>
          <input
            type="text"
            id="desc_new"
            name="desc"
            placeholder=""
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
            maxLength={100}
            required
          />
        </div>
      </div>

      {/* City Code */}
      <div className="col-12 col-md-6">
        <div className="input-group">
          <label><span>City Code</span></label>
          <select className="select-2" id="citycode_new" name="CityCode" value={cityCode} onChange={(e) => setCityCode(e.target.value)} required>
            <option value="" disabled>Select</option>
            {cityCodes.map((c) => <option key={c.code} value={c.code}>{c.code}</option>)}
          </select>
        </div>
      </div>

      {/* TG Station */}
      <div className="col-12 col-md-6">
        <div className="input-group">
          <label><span>TG Station</span></label>
          <select className="select-2" id="tgstation_new" name="TgStation" value={tgStation} onChange={(e) => setTgStation(e.target.value as "Y" | "N")} required>
            <option value="" disabled>Select</option>
            <option value="N">N</option>
            <option value="Y">Y</option>
          </select>
        </div>
      </div>

      {/* Part Zone */}
      <div className="col-12 col-md-6">
        <div className="input-group">
          <label><span>Part Zone</span></label>
          <select className="select-2" id="partzone_new" name="PartZone" value={partZone} onChange={(e) => setPartZone(e.target.value as "D" | "I")} required>
            <option value="" disabled>Select</option>
            <option value="D">DOM</option>
            <option value="I">INTER</option>
          </select>
        </div>
      </div>

      {/* Region Code */}
      <div className="col-12 col-md-6">
        <div className="input-group">
          <label><span>Region Code</span></label>
          <select className="select-2" id="region_new" name="Region" value={region} onChange={(e) => setRegion(e.target.value)}>
            <option value="">Select</option>
            {regionCodes.map((r) => <option key={r.code} value={r.code}>{r.code}</option>)}
          </select>
        </div>
      </div>

      {/* Zone Code */}
      <div className="col-12 col-md-6">
        <div className="input-group">
          <label><span>Zone Code</span></label>
          <select className="select-2" id="zonecode_new" name="ZoneCode" value={zoneCode} onChange={(e) => setZoneCode(e.target.value)} required>
            <option value="" disabled>Select</option>
            {zoneCodes.map((z) => <option key={z.code} value={z.code}>{z.desc}</option>)}
          </select>
        </div>
      </div>

      {/* Hardship */}
      <div className="col-12 col-md-6">
        <div className="input-group">
          <label><span>Hardship</span></label>
          <select className="select-2" id="hardship_new" name="Hardship" value={hardship} onChange={(e) => setHardship(e.target.value as "Y" | "N")} required>
            <option value="" disabled>Select</option>
            <option value="N">N</option>
            <option value="Y">Y</option>
          </select>
        </div>
      </div>
    </ModalShell>
  )
}

// ─── Edit Modal ───────────────────────────────────────────────────────────────
interface EditModalProps {
  item: AirportItem
  cityCodes: CityCodeOption[]
  zoneCodes: ZoneCodeOption[]
  regionCodes: RegionCodeOption[]
  isSuperAdmin: boolean
  onClose: () => void
  onSave: (data: AirportItem) => void
  onDelete: (txid: string) => void
}

export function AirportEditModal({
  item, cityCodes, zoneCodes, regionCodes,
  isSuperAdmin, onClose, onSave, onDelete,
}: EditModalProps) {
  const [desc, setDesc] = useState(item.desc)
  const [cityCode, setCityCode] = useState(item.cityCode ?? "")
  const [tgStation, setTgStation] = useState<"Y" | "N">(item.tgStation)
  const [partZone, setPartZone] = useState<"D" | "I" | "">(item.partZone ?? "")
  const [region, setRegion] = useState(item.region ?? "")
  const [zoneCode, setZoneCode] = useState(item.zoneCode ?? "")
  const [hardship, setHardship] = useState<"Y" | "N">(item.hardship)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)
  const modalRef = useRef<HTMLDivElement>(null)
  useSelect2Modal(modalRef)

  useEffect(() => {
    setDesc(item.desc)
    setCityCode(item.cityCode ?? "")
    setTgStation(item.tgStation)
    setPartZone(item.partZone ?? "")
    setRegion(item.region ?? "")
    setZoneCode(item.zoneCode ?? "")
    setHardship(item.hardship)
  }, [item])

  if (showDeleteConfirm) {
    return (
      <AirportDeleteModal
        code={item.code}
        onClose={() => setShowDeleteConfirm(false)}
        onConfirm={() => onDelete(item.txid)}
      />
    )
  }

  return (
    <ModalShell
      ref={modalRef}
      id="editConfigAirportModal"
      title="Edit Airport"
      onClose={onClose}
      footer={
        <div className="button-row-group airport-edit-action">
          <div>
            {isSuperAdmin && (
              <button type="button" className="delete button" onClick={() => setShowDeleteConfirm(true)}>
                Delete
              </button>
            )}
          </div>
          <div className="button-row">
            <button type="button" className="ghost button" onClick={onClose}>Close</button>
            <button
              type="button"
              className="primary button"
              onClick={() =>
                onSave({ ...item, desc, cityCode: cityCode || null, tgStation, partZone: partZone || null, region: region || null, zoneCode, hardship })
              }
            >
              Save
            </button>
          </div>
        </div>
      }
    >
      {/* Airport Code — read only */}
      <div className="col-12 col-md-6">
        <div className="input-group">
          <label><span>Airport Code</span></label>
          <span id="code_label_edit">{item.code}</span>
          <input type="hidden" id="code_edit" name="code" value={item.code} />
        </div>
      </div>

      {/* Description */}
      <div className="col-12">
        <div className="input-group">
          <label><span>Description</span></label>
          <input type="text" id="desc_edit" name="desc" value={desc} onChange={(e) => setDesc(e.target.value)} maxLength={100} required />
        </div>
      </div>

      {/* City Code */}
      <div className="col-12 col-md-6">
        <div className="input-group">
          <label><span>City Code</span></label>
          <select className="select-2" id="citycode_edit" name="CityCode" value={cityCode} onChange={(e) => setCityCode(e.target.value)} required>
            <option value="" disabled>Select</option>
            {cityCodes.map((c) => <option key={c.code} value={c.code}>{c.code}</option>)}
          </select>
        </div>
      </div>

      {/* TG Station */}
      <div className="col-12 col-md-6">
        <div className="input-group">
          <label><span>TG Station</span></label>
          <select className="select-2" id="tgstation_edit" name="TgStation" value={tgStation} onChange={(e) => setTgStation(e.target.value as "Y" | "N")} required>
            <option value="" disabled>Select</option>
            <option value="N">N</option>
            <option value="Y">Y</option>
          </select>
        </div>
      </div>

      {/* Part Zone */}
      <div className="col-12 col-md-6">
        <div className="input-group">
          <label><span>Part Zone</span></label>
          <select className="select-2" id="partzone_edit" name="PartZone" value={partZone} onChange={(e) => setPartZone(e.target.value as "D" | "I")} required>
            <option value="" disabled>Select</option>
            <option value="D">DOM</option>
            <option value="I">INTER</option>
          </select>
        </div>
      </div>

      {/* Region Code */}
      <div className="col-12 col-md-6">
        <div className="input-group">
          <label><span>Region Code</span></label>
          <select className="select-2" id="region_edit" name="Region" value={region} onChange={(e) => setRegion(e.target.value)}>
            <option value="">Select</option>
            {regionCodes.map((r) => <option key={r.code} value={r.code}>{r.code}</option>)}
          </select>
        </div>
      </div>

      {/* Zone Code */}
      <div className="col-12 col-md-6">
        <div className="input-group">
          <label><span>Zone Code</span></label>
          <select className="select-2" id="zonecode_edit" name="ZoneCode" value={zoneCode} onChange={(e) => setZoneCode(e.target.value)} required>
            <option value="" disabled>Select</option>
            {zoneCodes.map((z) => <option key={z.code} value={z.code}>{z.desc}</option>)}
          </select>
        </div>
      </div>

      {/* Hardship */}
      <div className="col-12 col-md-6">
        <div className="input-group">
          <label><span>Hardship</span></label>
          <select className="select-2" id="hardship_edit" name="Hardship" value={hardship} onChange={(e) => setHardship(e.target.value as "Y" | "N")} required>
            <option value="" disabled>Select</option>
            <option value="N">N</option>
            <option value="Y">Y</option>
          </select>
        </div>
      </div>

      {/* Created Datetime */}
      <div className="col-12 col-md-6">
        <div className="input-group">
          <label><span>Created Datetime</span></label>
          <strong><span id="created_date_edit">{item.createdDate ?? ""}</span></strong>
        </div>
      </div>

      {/* Created by */}
      <div className="col-12 col-md-6">
        <div className="input-group">
          <label><span>Created by</span></label>
          <strong><span id="created_by_edit">{item.createdBy ?? ""}</span></strong>
        </div>
      </div>

      {/* Changed Datetime */}
      <div className="col-12 col-md-6">
        <div className="input-group">
          <label><span>Changed Datetime</span></label>
          <strong><span id="mod_date_edit">{item.modDate && item.modDate !== "null" ? item.modDate : ""}</span></strong>
        </div>
      </div>

      {/* Changed by */}
      <div className="col-12 col-md-6">
        <div className="input-group">
          <label><span>Changed by</span></label>
          <strong><span id="mod_by_edit">{item.modBy ?? ""}</span></strong>
        </div>
      </div>
    </ModalShell>
  )
}

// ─── Delete Confirm Modal ─────────────────────────────────────────────────────
interface DeleteModalProps {
  code: string
  onClose: () => void
  onConfirm: () => void
}

export function AirportDeleteModal({ code, onClose, onConfirm }: DeleteModalProps) {
  return (
    <>
      <div className="modal-backdrop fade show" style={{ zIndex: 1050 }} onClick={onClose} />
      <div className="modal fade show modal-container" id="confirmDeleteConfigModal" role="dialog" style={{ display: "block", zIndex: 1055 }}>
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h1 className="modal-title"><span>Confirmation</span></h1>
            </div>
            <div className="modal-body">
              <div className="container">
                <br />
                <p>Are you sure to delete <strong>City code <span id="label_del">{code}</span></strong> ?</p>
              </div>
            </div>
            <div className="modal-footer">
              <div className="container">
                <div className="button-row justify-content-end">
                  <button type="button" className="ghost button" onClick={onClose}>Close</button>
                  <button type="button" className="primary button" onClick={onConfirm}>Confirm</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}