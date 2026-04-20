"use client"

interface EmbargoDeleteModalProps {
  onClose: () => void
  onConfirm: () => void
}

export function EmbargoDeleteModal({ onClose, onConfirm }: EmbargoDeleteModalProps) {
  return (
    <>
      <div className="modal-backdrop fade show" style={{ zIndex: 1050 }} onClick={onClose} />
      <div className="modal fade show modal-container" id="confirmDeleteEmbargo"
        role="dialog" style={{ display: "block", zIndex: 1055 }}>
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h1 className="modal-title"><span>Confirmation</span></h1>
            </div>
            <div className="modal-body">
              <div className="container">
                <div className="row">
                  <div className="col-12">Are you sure to delete record ?</div>
                </div>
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