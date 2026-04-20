'use client'

import { useState } from 'react'

// ─── Delete Modal ─────────────────────────────────────────────────────────────
interface DeleteModalProps {
  txId: string
  label: string
  open: boolean
  onClose: () => void
  onConfirm: (txId: string) => void
}

export function DeleteModal({ txId, label, open, onClose, onConfirm }: DeleteModalProps) {
  if (!open) return null
  return (
    <>
      <div
        className="modal fade modal-container show"
        id="deleteModal"
        tabIndex={-1}
        aria-labelledby="deleteModal"
        style={{ display: 'block' }}
      >
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h1 className="modal-title" id="deleteModal">
                <span>Confirmation</span>
              </h1>
            </div>
            <div className="modal-body">
              <br />
              <p>
                Confirm to delete <strong><span id="label_del">{label}</span></strong>?
              </p>
              <br />
            </div>
            <div className="modal-footer">
              <div className="container">
                <div className="button-row justify-content-end">
                  <button type="button" className="ghost button" onClick={onClose}>
                    Close
                  </button>
                  <button
                    type="button"
                    id="btn_confirm"
                    className="primary button"
                    onClick={() => onConfirm(txId)}
                  >
                    Confirm
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="modal-backdrop fade show" onClick={onClose} />
    </>
  )
}

// ─── Preview Modal (Alert) ────────────────────────────────────────────────────
interface PreviewModalProps {
  subject: string
  detail: string
  open: boolean
  onClose: () => void
}

export function PreviewModal({ subject, detail, open, onClose }: PreviewModalProps) {
  if (!open) return null
  return (
    <>
      <div
        className="modal fade modal-container show"
        id="alertModal"
        tabIndex={-1}
        aria-labelledby="alertModal"
        style={{ display: 'block' }}
      >
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h1 className="modal-title" id="alertModal">
                <span>Preview : </span>
                <span id="subject_preview">{subject}</span>
              </h1>
            </div>
            <div className="modal-body">
              <p id="desc_preview">{detail}</p>
            </div>
            <div className="modal-footer">
              <div className="container">
                <div className="button-row justify-content-end">
                  <button className="ghost button" onClick={onClose}>
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="modal-backdrop fade show" onClick={onClose} />
    </>
  )
}

// ─── Hook: useDeleteModal — reuse ใน table ทุกตัว ──────────────────────────
export function useDeleteModal() {
  const [deleteTarget, setDeleteTarget] = useState<{ txId: string; label: string } | null>(null)

  const openDelete = (txId: string, label: string) => setDeleteTarget({ txId, label })
  const closeDelete = () => setDeleteTarget(null)

  return { deleteTarget, openDelete, closeDelete }
}

// ─── Hook: usePreviewModal ────────────────────────────────────────────────────
export function usePreviewModal() {
  const [preview, setPreview] = useState<{ subject: string; detail: string } | null>(null)

  const openPreview = (subject: string, detail: string) => setPreview({ subject, detail })
  const closePreview = () => setPreview(null)

  return { preview, openPreview, closePreview }
}