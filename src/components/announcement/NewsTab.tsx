import Link from "next/link"
import { IconStar, IconSubject, IconDate, BadgeCell } from "./AnnouncementShared"

// ─── Type ─────────────────────────────────────────────────────────────────────
export interface NewsItem {
  txId: string
  contentSubject: string
  publishTimestamp: string
  isNew?: boolean
  isPin?: boolean
  contentDetail?: string
  cover?: string
  file1?: string; fileLabel1?: string
  file2?: string; fileLabel2?: string
  file3?: string; fileLabel3?: string
  file4?: string; fileLabel4?: string
  file5?: string; fileLabel5?: string
}

interface NewsTabProps {
  items?: NewsItem[]
  system?: string
}

// ─── Component ────────────────────────────────────────────────────────────────
export default function NewsTab({ items = [], system = "estaff" }: NewsTabProps) {
  return (
    <div className="table-wrapper">
      <div className="container">
        <div className="table-container">
          <div className="table-head">
            <div className="container">
              <div className="row">
                <div className="col-2 col-sm-2 col-lg-2">
                  <span><IconStar /></span>
                  <span>New</span>
                </div>
                <div className="col col-sm">
                  <span><IconSubject /></span>
                  <span>Subject</span>
                </div>
                <div className="col-3 col-sm-3 justify-content-center">
                  <span><IconDate /></span>
                  <span>Published Date</span>
                </div>
              </div>
            </div>
          </div>
          <div className="table-body">
            <div className="container">
              {/* ใช้ map render list */}
              {items.map((item) => (
                <Link
                  key={item.txId}
                  href={`/HREST/${system}/announcement-detail?txid=${item.txId}`}
                  className="row"
                >
                  <BadgeCell isNew={item.isNew} isPin={item.isPin} />
                  <div className="col col-sm" style={{ display: "flex", alignItems: "center" }}>
                    {item.contentSubject}
                  </div>
                  <div className="col-3 col-sm-3 text-center" style={{ display: "flex", alignItems: "center" }}>
                    {item.publishTimestamp}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}