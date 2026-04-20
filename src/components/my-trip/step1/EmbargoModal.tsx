"use client"

export default function EmbargoModal() {
  return (
    <div className="modal fade modal-container show" id="consentModal" tabIndex={-1}
      aria-modal="true" role="dialog" style={{ display: "block", paddingLeft: 0 }}>
      <div className="modal-dialog">
        <div className="modal-content">
          <div className="modal-body">
            <div className="title"><strong>โปรดทราบ</strong></div>
            <div className="detail">
              บริษัทฯ ระงับการใช้ (Embargo) บัตรโดยสารพนักงานประเภทสำรองที่นั่งได้ (R1)
              ในเส้นทางบินดังกล่าว เดือน มกราคม เมษายน และธันวาคม
            </div>
            <div className="title"><strong>Announcement</strong></div>
            <div className="detail">
              The Company has placed an embargo on this route for bookable ticket (R1)
              on January, April and December.
            </div>
            <div className="button-row">
              <button type="button" className="primary button" data-bs-dismiss="modal">OK</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}