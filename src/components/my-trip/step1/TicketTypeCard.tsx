"use client"
// components step 1
import type { Step1Flags } from "@/data/mockMyTrip"

// Business detail modal content
const TICKET_DETAILS: Record<string, string> = {
  R2100:    "บัตรโดยสารประเภทสำรองที่นั่งไม่ได้ในเส้นทางบินของบริษัทฯในชั้นประหยัด ที่บริษัทให้สิทธิแก่พนักงาน คู่สมรสและบุตรที่อายุต่ำกว่า 25 ปีที่ยังมิได้สมรส",
  "R2100-MSP": "บัตรโดยสารประเภทสำรองที่นั่งไม่ได้ในเส้นทางบินของบริษัทในชั้นประหยัดที่บริษัทให้สิทธิเฉพาะอดีตพนักงานที่เข้าร่วมโครงการร่วมใจจากองค์กร คู่สมรสและบุตร",
  ZLR2:     "บัตรโดยสารประเภท ZED ประเภทสำรองที่นั่งไม่ได้ในเส้นทางบินของบริษัท ในชั้นประหยัด ชั้นประหยัดพรีเมียม (เฉพาะเส้นทางบินต่างประเทศ) และชั้นธุรกิจ",
  ZHR2:     "บัตรโดยสารประเภท ZED ประเภทสำรองที่นั่งไม่ได้ในเส้นทางบินของบริษัท ในชั้นประหยัด ชั้นประหยัดพรีเมียม (เฉพาะเส้นทางบินต่างประเทศ) และชั้นธุรกิจ สำหรับบุตรอายุ 25 ปีขึ้นไป บิดามารดา และเพื่อนเดินทาง",
  R1100:    "บัตรโดยสารประเภทสำรองที่นั่งได้ในเส้นทางบินของบริษัทฯ ในชั้นประหยัดที่บริษัทฯ ให้สิทธิแก่พนักงานที่ปฏิบัติงานครบ 15 ปีขึ้นไป",
  ZLR1:     "บัตรโดยสารประเภท ZED ประเภทสำรองที่นั่งได้ในเส้นทางบินของบริษัท ในชั้นประหยัด ชั้นประหยัดพรีเมียม (เฉพาะเส้นทางบินต่างประเทศ) และชั้นธุรกิจ",
}

export default function TicketTypeCard({
  flags,
  onDetailClick,
}: {
  flags: Step1Flags

  //ส่งข้อมูลไปเปิด modal แสดงรายละเอียด
  onDetailClick: (value: string, label: string, detail: string) => void
}) {
  return (
    <div className="card-with-header-container">
      <div className="header">
        <span>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M20.19 4H4C2.9 4 2.01 4.9 2.01 6V10C3.11 10 4 10.9 4 12C4 13.1 3.11 14 2 14V18C2 19.1 2.9 20 4 20H20C21.1 20 22 19.1 22 18V6C22 4.9 21.19 4 20.19 4ZM20 18H4V15.46C5.19 14.77 6 13.47 6 12C6 10.52 5.2 9.23 4.01 8.54L4 6H20V18ZM8.87 15.66L7.21 12.78L8.14 12.53L9.4 13.52L11.79 12.88L9.39 8.72L10.79 8.34L14.8 12.08L17.24 11.43C17.75 11.29 18.28 11.6 18.42 12.11C18.55 12.62 18.25 13.15 17.73 13.3L8.87 15.66Z"
              fill="white" />
          </svg>
        </span>
        <span>Select Ticket Type</span>
      </div>
      <div className="body">
        <div className="my-trip-select-group">

          {/* ── Standby ─────────────────────────────────────────── */}
          <div className="my-trip-type standby">
            <div className="title-group">
              <div className="icon">🚶</div>
              <div className="detail">
                <div className="name">Standby</div>
                <div className="desc">สำรองที่นั่งไม่ได้</div>
              </div>
            </div>
            <div className="item-group">
              {flags.isShowR2100 && (
                <TicketItem value="R2100" label="R2 100%"
                  onDetailClick={() => onDetailClick("R2100", "R2 100%", TICKET_DETAILS.R2100)} />
              )}
              {!flags.isShowR2100 && flags.isShowR2100MSP && (
                <TicketItem value="R2100-MSP" label="R2 100% MSP"
                  onDetailClick={() => onDetailClick("R2100-MSP", "R2 100% MSP", TICKET_DETAILS["R2100-MSP"])} />
              )}
              {flags.isShowZLR2 && (
                <TicketItem value="ZLR2" label="ZLR2"
                  onDetailClick={() => onDetailClick("ZLR2", "ZLR2", TICKET_DETAILS.ZLR2)} />
              )}
              {flags.isShowZHR2 && (
                <TicketItem value="ZHR2" label="ZHR2"
                  onDetailClick={() => onDetailClick("ZHR2", "ZHR2", TICKET_DETAILS.ZHR2)} />
              )}
            </div>
          </div>

          {/* ── Bookable ─────────────────────────────────────────── */}
          <div className="my-trip-type bookable">
            <div className="title-group">
              <div className="icon">💺</div>
              <div className="detail">
                <div className="name">Bookable</div>
                <div className="desc">สำรองที่นั่งได้</div>
              </div>
            </div>
            <div className="item-group">
              {flags.isShowR1100 && (
                <TicketItem value="R1100" label="R1 100%"
                  onDetailClick={() => onDetailClick("R1100", "R1 100%", TICKET_DETAILS.R1100)} />
              )}
              {flags.isShowZLR1 && (
                <TicketItem value="ZLR1" label="ZLR1"
                  onDetailClick={() => onDetailClick("ZLR1", "ZLR1", TICKET_DETAILS.ZLR1)} />
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}

function TicketItem({
  value, label, onDetailClick,
}: {
  value: string; label: string; onDetailClick: () => void
}) {
  return (
    <div className="item">
      <label>
        <input type="radio" name="ticket_type" value={value} hidden />
        <div className="text">{label}</div>
      </label>
      <button type="button" className="seat-detail-modal" onClick={(e) => { e.preventDefault(); onDetailClick() }}>
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
          <path d="M10 20C4.477 20 0 15.523 0 10C0 4.477 4.477 0 10 0C15.523 0 20 4.477 20 10C20 15.523 15.523 20 10 20ZM9 9V15H11V9H9ZM9 5V7H11V5H9Z"
            fill="#351964" />
        </svg>
      </button>
    </div>
  )
}