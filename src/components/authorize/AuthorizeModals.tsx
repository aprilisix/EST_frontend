"use client"

import { useState, useEffect, useRef } from "react"
import useSelect2Modal from "@/hooks/useSelect2Modal"
import useFormValidator from "@/hooks/useFormValidator"
import {
  ROLE_OPTIONS,
  STATUS_OPTIONS,
  type AuthorizeItem,
  type AuthorizeRole,
  type AuthorizeStatus,
} from "@/data/mockAuthorize"

// ─── Add Modal ────────────────────────────────────────────────────────────────
interface AddModalProps {
  onClose: () => void
  onSave: (data: { perNo: string; role: AuthorizeRole; activeStatus: AuthorizeStatus }) => void
}

export function AuthorizeAddModal({ onClose, onSave }: AddModalProps) {
  const [perNo, setPerNo] = useState("")
  const [role, setRole] = useState<AuthorizeRole>("Super")
  const [activeStatus, setActiveStatus] = useState<AuthorizeStatus>("Y")
  const modalRef = useRef<HTMLDivElement>(null)

  useSelect2Modal(modalRef)

  const { validate } = useFormValidator()

  const handleSave = () => {
    const isValid = validate([
      { value: perNo, message: "Please enter Personnel No", type: "required" },
    ])

    if (!isValid) return

    onSave({ perNo: perNo.toUpperCase(), role, activeStatus })
  }

  return (
    <>
      <div className="modal-backdrop fade show" style={{ zIndex: 1040 }} onClick={onClose} />
      <div ref={modalRef} className="modal fade show modal-container" id="addAuthorizeModal" role="dialog" style={{ display: "block", zIndex: 1045 }}>
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h1 className="modal-title"><span>Add Role</span></h1>
            </div>
            <div className="modal-body">
              <div className="container">

                <div className="input-group">
                  <label><span>Personnel No.</span></label>
                  <input
                    type="text"
                    placeholder=""
                    value={perNo}
                    onChange={(e) => setPerNo(e.target.value.toUpperCase())}
                    maxLength={10}
                  />
                </div>

                <div className="input-group" />

                <div className="input-group">
                  <label><span>Role</span></label>
                  <select
                    className="select-2"
                    value={role}
                    onChange={(e) => setRole(e.target.value as AuthorizeRole)}
                  >
                    {ROLE_OPTIONS.map((o) => (
                      <option key={o.value} value={o.value}>{o.label}</option>
                    ))}
                  </select>
                </div>

                <div className="input-group">
                  <label><span>Status</span></label>
                  <select
                    className="select-2"
                    value={activeStatus}
                    onChange={(e) => setActiveStatus(e.target.value as AuthorizeStatus)}
                  >
                    {STATUS_OPTIONS.map((o) => (
                      <option key={o.value} value={o.value}>{o.label}</option>
                    ))}
                  </select>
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
  item: AuthorizeItem
  isSuperAdmin: boolean
  onClose: () => void
  onSave: (data: { perNo: string; role: AuthorizeRole; activeStatus: AuthorizeStatus }) => void
  onDelete: (perNo: string) => void
}

export function AuthorizeEditModal({ item, isSuperAdmin, onClose, onSave, onDelete }: EditModalProps) {
  const [role, setRole] = useState<AuthorizeRole>(item.role)
  const [activeStatus, setActiveStatus] = useState<AuthorizeStatus>(item.activeStatus)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)
  const modalRef = useRef<HTMLDivElement>(null)
  useSelect2Modal(modalRef)

  useEffect(() => {
    setRole(item.role)
    setActiveStatus(item.activeStatus)
  }, [item])

  if (showDeleteConfirm) {
    return (
      <AuthorizeDeleteModal
        perNo={item.perNo}
        onClose={() => setShowDeleteConfirm(false)}
        onConfirm={() => onDelete(item.perNo)}
      />
    )
  }

  return (
    <>
      <div className="modal-backdrop fade show" style={{ zIndex: 1040 }} onClick={onClose} />
      <div ref={modalRef} className="modal fade show modal-container" id="editAuthorizeModal" aria-labelledby="editAuthorizeModal" aria-hidden="true" role="dialog" style={{ display: "block", zIndex: 1045 }}>
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h1 className="modal-title"><span>Edit Role</span></h1>
            </div>
            <div className="modal-body">
              <div className="container">

                <div className="input-group">
                  <label><span>Personnel Number</span></label>
                  <strong><span>{item.perNo}</span></strong>
                  <input type="hidden" name="perno" value={item.perNo} />
                </div>

                <div className="input-group" />

                <div className="input-group">
                  <label><span>Role</span></label>
                  <select
                    className="select-2"
                    value={role}
                    onChange={(e) => setRole(e.target.value as AuthorizeRole)}
                  >
                    {ROLE_OPTIONS.map((o) => (
                      <option key={o.value} value={o.value}>{o.label}</option>
                    ))}
                  </select>
                </div>

                <div className="input-group">
                  <label><span>Status</span></label>
                  <select
                    className="select-2"
                    value={activeStatus}
                    onChange={(e) => setActiveStatus(e.target.value as AuthorizeStatus)}
                  >
                    {STATUS_OPTIONS.map((o) => (
                      <option key={o.value} value={o.value}>{o.label}</option>
                    ))}
                  </select>
                </div>

                <div className="input-group">
                  <label><span>Created Datetime</span></label>
                  <strong><span>{item.createdTimestamp ?? "-"}</span></strong>
                </div>

                <div className="input-group">
                  <label><span>Created by</span></label>
                  <strong><span>{item.createdBy || "-"}</span></strong>
                </div>

                <div className="input-group">
                  <label><span>Changed Datetime</span></label>
                  <strong><span>{item.modTimestamp ?? "-"}</span></strong>
                </div>

                <div className="input-group">
                  <label><span>Changed by</span></label>
                  <strong><span>{item.modBy || "-"}</span></strong>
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
                      onClick={() => onSave({ perNo: item.perNo, role, activeStatus })}
                    >
                      Save
                    </button>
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
  perNo: string
  onClose: () => void
  onConfirm: () => void
}

export function AuthorizeDeleteModal({ perNo, onClose, onConfirm }: DeleteModalProps) {
  return (
    <>
      <div className="modal-backdrop fade show" style={{ zIndex: 1050 }} onClick={onClose} />
      <div className="modal fade show modal-container" role="dialog" style={{ display: "block", zIndex: 1055 }}>
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h1 className="modal-title"><span>Confirmation</span></h1>
            </div>
            <div className="modal-body">
              <div className="container">
                <br />
                <p>Delete this user <strong><span>{perNo}</span></strong>?</p>
                <br />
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