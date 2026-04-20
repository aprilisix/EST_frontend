"use client"
import useFormValidator from "@/hooks/useFormValidator"
import { useState, useEffect } from "react"
import type { CodeDescItem } from "@/data/codeDescItem"

// ─── Add Modal ────────────────────────────────────────────────────────────────
interface AddModalProps {
  title: string           // "Add Family Code" | "Add Penalty Code"
  codeLabel: string       // "Family Code" | "Penalty Code"
  codeMaxLength?: number
  descMaxLength?: number
  onClose: () => void
  onSave: (data: { code: string; desc: string }) => void
}

export function CodeDescAddModal({
  title,
  codeLabel,
  codeMaxLength = 10,
  descMaxLength = 100,
  onClose,
  onSave,
}: AddModalProps) {
  const [code, setCode] = useState("")
  const [desc, setDesc] = useState("")

  const { validate } = useFormValidator()
  const handleSave = () => {
  const isValid = validate([
    { value: code, message: "Code is required", type: "required" },
    { value: desc, message: "Description is required", type: "required" },
  ])

  if (!isValid) return

  onSave({
    code: code.trim().toUpperCase(),
    desc: desc.trim(),
  })
}

  return (
    <>
      <div className="modal-backdrop fade show" style={{ zIndex: 1040 }} onClick={onClose} />
      <div
        className="modal fade show modal-container"
        id="addConfigModal"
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
                  <div className="col-12 col-md-6">
                    <div className="input-group">
                      <label><span>{codeLabel}</span></label>
                      <input
                        type="text"
                        id="code_new"
                        name="code"
                        placeholder=""
                        value={code}
                        onChange={(e) => setCode(e.target.value.toUpperCase())}
                        maxLength={codeMaxLength}
                        required
                      />
                    </div>
                  </div>
                </div>
                <div className="row">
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
                        maxLength={descMaxLength}
                        required
                      />
                    </div>
                  </div>
                </div>
              </div>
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
  title: string
  codeLabel: string
  item: CodeDescItem
  descMaxLength?: number
  isSuperAdmin: boolean
  deleteText?: string   // text ใน confirm delete เช่น "Family code" | "Country Code"
  onClose: () => void
  onSave: (data: { txid: string; desc: string }) => void
  onDelete: (txid: string) => void
}

export function CodeDescEditModal({
  title,
  codeLabel,
  item,
  descMaxLength = 100,
  isSuperAdmin,
  deleteText,
  onClose,
  onSave,
  onDelete,
}: EditModalProps) {
  const [desc, setDesc] = useState(item.desc)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)

  useEffect(() => {
    setDesc(item.desc)
  }, [item])

  if (showDeleteConfirm) {
    return (
      <CodeDescDeleteModal
        code={item.code}
        deleteText={deleteText}
        onClose={() => setShowDeleteConfirm(false)}
        onConfirm={() => onDelete(item.txid)}
      />
    )
  }

  return (
    <>
      <div className="modal-backdrop fade show" style={{ zIndex: 1040 }} onClick={onClose} />
      <div
        className="modal fade show modal-container"
        id="editConfigModal"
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

                  {/* Code — read only */}
                  <div className="col-12 col-md-6">
                    <div className="input-group">
                      <label><span>{codeLabel}</span></label>
                      <span id="code_label_edit">{item.code}</span>
                      <input type="hidden" id="code_edit" name="code" value={item.code} />
                    </div>
                  </div>

                  {/* Description */}
                  <div className="col-12">
                    <div className="input-group">
                      <label><span>Description</span></label>
                      <input
                        type="text"
                        id="desc_edit"
                        name="desc"
                        placeholder=""
                        value={desc}
                        onChange={(e) => setDesc(e.target.value)}
                        maxLength={descMaxLength}
                        required
                      />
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
                      <strong>
                        <span id="mod_date_edit">
                          {item.modDate && item.modDate !== "null" ? item.modDate : ""}
                        </span>
                      </strong>
                    </div>
                  </div>

                  {/* Changed by */}
                  <div className="col-12 col-md-6">
                    <div className="input-group">
                      <label><span>Changed by</span></label>
                      <strong>
                        <span id="mod_by_edit">
                          {item.modBy && item.modBy !== "null" ? item.modBy : ""}
                        </span>
                      </strong>
                    </div>
                  </div>

                </div>
              </div>
            </div>
            <div className="modal-footer">
              <div className="container">
                <div className="button-row-group">
                  <div>
                    {isSuperAdmin && (
                      <button
                        type="button"
                        className="delete button"
                        onClick={() => setShowDeleteConfirm(true)}
                      >
                        Delete
                      </button>
                    )}
                  </div>
                  <div className="button-row">
                    <button type="button" className="ghost button" onClick={onClose}>Close</button>
                    <button
                      type="button"
                      className="primary button"
                      onClick={() => onSave({ txid: item.txid, desc })}
                    >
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
interface DeleteModalProps {
  code: string
  deleteText?: string   // "Family code" | "Penalty Code" | ฯลฯ
  onClose: () => void
  onConfirm: () => void
}

export function CodeDescDeleteModal({
  code,
  deleteText = "code",
  onClose,
  onConfirm,
}: DeleteModalProps) {
  return (
    <>
      <div className="modal-backdrop fade show" style={{ zIndex: 1050 }} onClick={onClose} />
      <div
        className="modal fade show modal-container"
        id="confirmDeleteConfigModal"
        role="dialog"
        style={{ display: "block", zIndex: 1055 }}
      >
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h1 className="modal-title"><span>Confirmation</span></h1>
            </div>
            <div className="modal-body">
              <div className="container">
                <br />
                <p>
                  Are you sure to delete {deleteText}{" "}
                  <span id="label_del"><strong>{code}</strong></span> ?
                </p>
              </div>
            </div>
            <div className="modal-footer">
              <div className="container">
                <div className="button-row justify-content-end">
                  <button type="button" className="ghost button" onClick={onClose}>Close</button>
                  <button type="button" id="btn_confirm" className="primary button" onClick={onConfirm}>
                    Confirm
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