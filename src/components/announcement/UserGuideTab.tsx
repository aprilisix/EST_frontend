import { IconStar, IconSubject, IconDate, BadgeCell } from "./AnnouncementShared"

// ─── Type ─────────────────────────────────────────────────────────────────────
export interface UserGuideItem {
  txId: string
  contentSubject: string
  publishTimestamp: string
  file1: string
  isNew?: boolean
  isPin?: boolean
}

interface UserGuideTabProps {
  items?: UserGuideItem[]
}

// ─── Component ────────────────────────────────────────────────────────────────
export default function UserGuideTab({ items = [] }: UserGuideTabProps) {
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
                  <span>Publish Date</span>
                </div>
              </div>
            </div>
          </div>
          <div className="table-body">
            <div className="container">
              {items.map((item) => (
                <a
                  key={item.txId}
                  href={`/files/${item.file1}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="row"
                >
                  <BadgeCell isNew={item.isNew} isPin={item.isPin} />
                  <div className="col col-sm" style={{ display: "flex", alignItems: "center" }}>
                    {item.contentSubject}
                  </div>
                  <div className="col-3 col-sm-3 text-center" style={{ display: "flex", alignItems: "center" }}>
                    {item.publishTimestamp}
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}