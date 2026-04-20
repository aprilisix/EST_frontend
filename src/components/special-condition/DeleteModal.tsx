"use client"

interface DeleteModalProps {
  perNo: string
  onClose: () => void
  onConfirm: () => void
}

export function DeleteModal({ perNo, onClose, onConfirm }: DeleteModalProps) {
  return (
    <>
      <div className="modal-backdrop fade show" style={{ zIndex: 1040 }} onClick={onClose} />
      <div className="modal fade show modal-container" id="confirmDeleteSpacialCondition"
        role="dialog" style={{ display: "block", zIndex: 1045 }}>
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h1 className="modal-title"><span>Confirmation</span></h1>
            </div>
            <div className="modal-body">
              <div className="container">
                <br />
                <p>
                  Are you sure to Delete{" "}
                  <span id="delete-lebel"><strong>{perNo}</strong></span> ?
                </p>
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