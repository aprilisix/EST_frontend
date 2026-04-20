"use client"

import type { ServiceCargoItem } from "@/data/mockServiceCargo"

const safe = (v: string | null | undefined) => (!v || v.trim() === "" ? "" : v)

interface Props {
  items: ServiceCargoItem[]
  onRowClick: (item: ServiceCargoItem) => void
}

export default function ServiceCargoTableClient({ items, onRowClick }: Props) {
  return (
    <div className="table-wrapper service-cargo-table">
      <div className="table-container">
        <div className="table-head">
          <div className="container">
            <div className="row">
              <div>ASCNO.</div>
              <div>Airline Code</div>
              <div>Service Type</div>
              <div>Airport from</div>
              <div>Airport to</div>
              <div>Weight (KG)</div>
              <div>Cancelled by</div>
              <div>Cancelled Date</div>
              <div>Updated by</div>
              <div>Updated Date</div>
              <div>Created by</div>
              <div>Created Date</div>
            </div>
          </div>
        </div>
        <div className="table-body">
          <div className="container">
            {items.length === 0 ? (
              <div className="row" style={{ justifyContent: "center", padding: "24px 0", color: "#6c757d" }}>
                No data found
              </div>
            ) : items.map((item) => (
              <div
                key={item.txid}
                className="row"
                style={{ cursor: "pointer" }}
                onClick={() => onRowClick(item)}
                // data-* ตรงตาม JSP (ใช้ใน modal init)
                data-perno={item.perno}
                data-txid={item.txid}
                data-airline={item.airline}
                data-service-type={item.serviceType}
                data-airport-from={item.airportFrom}
                data-airport-to={item.airportTo}
                data-weight={item.weight}
                data-content={item.content}
                data-reason={item.reason}
                data-cancel-by={item.cancelBy}
                data-cancel-date={item.cancelDate}
                data-update-by={item.modBy}
                data-update-date={item.modTimestamp}
                data-create-by={item.createdBy}
                data-create-date={item.createdTimestamp}
                data-approve-date={item.approveDate}
                data-approve-by={item.approvedBy}
              >
                <div><button className="link">{safe(item.perno)}</button></div>
                <div>{safe(item.airline)}</div>
                <div>{safe(item.serviceType)}</div>
                <div>{safe(item.airportFrom)}</div>
                <div>{safe(item.airportTo)}</div>
                <div>{item.weight}</div>
                <div>{safe(item.cancelBy)}</div>
                <div>{safe(item.cancelDate)}</div>
                <div>{safe(item.modBy)}</div>
                <div>{safe(item.modTimestamp)}</div>
                <div>{safe(item.createdBy)}</div>
                <div>{safe(item.createdTimestamp)}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}