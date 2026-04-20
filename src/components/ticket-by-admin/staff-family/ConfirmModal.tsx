interface Props {
    onClose: () => void
    onConfirm: () => void
}

export function ConfirmModal({ onClose, onConfirm }: Props) {
    return (
        <>
            <div className="modal-backdrop fade show" style={{ zIndex: 1040 }} onClick={onClose} />
            <div className="modal fade show modal-container" id="confirmStaffForm" role="dialog" style={{ display: "block", zIndex: 1045 }}>
                <div className="modal-dialog">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h1 className="modal-title">
                                <span style={{ color: "white" }}>Confirmation</span>
                            </h1>
                        </div>
                        <div className="modal-body">
                            <div className="container">
                                <p>Ex-Staff information will be updated after you click Confirm.</p>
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