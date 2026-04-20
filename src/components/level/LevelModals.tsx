"use client"

import { useState, useRef } from "react"
import useSelect2Modal from "@/hooks/useSelect2Modal"

// ─── Import Level Modal ───────────────────────────────────────────────────────
interface ImportLevelModalProps {
  typeOptions: string[]
  onClose: () => void
  onImport: (type: string, file: File) => void
}

export function ImportLevelModal({ typeOptions, onClose, onImport }: ImportLevelModalProps) {
  const [selectedType, setSelectedType] = useState("")
  const [file, setFile] = useState<File | null>(null)
  const [showConfirm, setShowConfirm] = useState(false)

  const modalRef = useRef<HTMLDivElement>(null)
  useSelect2Modal(modalRef)


  const handleImportClick = () => {
    if (!file) return
    setShowConfirm(true)
  }

  if (showConfirm && file) {
    return (
      <ConfirmImportModal
        fileName={file.name}
        onClose={() => setShowConfirm(false)}
        onConfirm={() => {
          if (file && selectedType) onImport(selectedType, file)
        }}
      />
    )
  }

  return (
    <>
      <div className="modal-backdrop fade show" style={{ zIndex: 1040 }} onClick={onClose} />
      <div
        ref={modalRef}
        className="modal fade show modal-container"
        id="importLevelModal"
        role="dialog"
        tabIndex={-1}
        aria-labelledby="importLevelModalLabel"
        style={{ display: "block", zIndex: 1045 }}
      >
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h1 className="modal-title" id="importLevelModalLabel">
                <span>Import Level</span>
              </h1>
            </div>
            <div className="modal-body">
              <div className="container">
                <div className="row">
                  <div className="col-12 col-md-6">
                    <div className="input-group">
                      <label><span>Type</span></label>
                      <select
                        className="select-2"
                        name="type"
                        value={selectedType}
                        onChange={(e) => setSelectedType(e.target.value)}
                      >
                        <option disabled value="">Select</option>
                        {typeOptions.map((t) => (
                          <option key={t} value={t}>{t}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div className="col-12">
                    <div className="input-group">
                      <input
                        type="file"
                        name="file"
                        id="file"
                        accept=".xlsx"
                        onChange={(e) => setFile(e.target.files?.[0] ?? null)}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <div className="container">
                <div className="button-row justify-content-end">
                  <input type="hidden" name="action" value="upload" />
                  <button className="ghost button" type="button" onClick={onClose}>Close</button>
                  <button
                    className="primary button"
                    type="button"
                    onClick={handleImportClick}
                    disabled={!file}
                  >
                    Import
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

// ─── Confirm Import Modal ─────────────────────────────────────────────────────
interface ConfirmImportModalProps {
  fileName: string
  onClose: () => void
  onConfirm: () => void
}

export function ConfirmImportModal({ fileName, onClose, onConfirm }: ConfirmImportModalProps) {
  return (
    <>
      <div className="modal-backdrop fade show" style={{ zIndex: 1050 }} onClick={onClose} />
      <div
        className="modal fade show modal-container"
        id="confirmImportModal"
        role="dialog"
        tabIndex={-1}
        aria-labelledby="confirmImportModalLabel"
        style={{ display: "block", zIndex: 1055 }}
      >
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h1 className="modal-title" id="confirmImportModalLabel">
                <span>Confirmation</span>
              </h1>
            </div>
            <div className="modal-body">
              <div className="container">
                <br />
                <p>
                  Are you sure to import <strong id="fileName">{fileName}</strong> record?
                </p>
                <p className="text-alert">
                  Please back up data before import new data
                </p>
              </div>
            </div>
            <div className="modal-footer">
              <div className="container">
                <div className="button-row justify-content-end">
                  <button className="ghost button" type="button" onClick={onClose}>Close</button>
                  <button className="primary button" type="button" onClick={onConfirm}>Confirm</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}