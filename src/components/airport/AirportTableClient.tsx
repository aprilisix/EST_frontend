"use client"

import type { AirportItem } from "@/data/mockAirport"

const CheckIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <g clipPath="url(#clip0_airport_check)">
      <rect width="16" height="16" fill="white" fillOpacity="0.01" />
      <g clipPath="url(#clip1_airport_check)">
        <path
          d="M16 7.99902C16 10.1208 15.1571 12.1556 13.6569 13.6559C12.1566 15.1562 10.1217 15.999 8 15.999C5.87827 15.999 3.84344 15.1562 2.34315 13.6559C0.842855 12.1556 0 10.1208 0 7.99902C0 5.87729 0.842855 3.84246 2.34315 2.34217C3.84344 0.841878 5.87827 -0.000976562 8 -0.000976562C10.1217 -0.000976562 12.1566 0.841878 13.6569 2.34217C15.1571 3.84246 16 5.87729 16 7.99902ZM12.03 4.96902C11.9586 4.89784 11.8735 4.8418 11.7799 4.80424C11.6863 4.76668 11.5861 4.74838 11.4853 4.75044C11.3845 4.75249 11.2851 4.77485 11.1932 4.81619C11.1012 4.85753 11.0185 4.91699 10.95 4.99102L7.477 9.41602L5.384 7.32202C5.24183 7.18954 5.05378 7.11742 4.85948 7.12085C4.66518 7.12428 4.47979 7.20299 4.34238 7.3404C4.20497 7.47781 4.12625 7.6632 4.12283 7.8575C4.1194 8.0518 4.19152 8.23985 4.324 8.38202L6.97 11.029C7.04128 11.1002 7.12616 11.1562 7.21958 11.1939C7.313 11.2315 7.41305 11.2499 7.51375 11.2481C7.61444 11.2462 7.71374 11.2241 7.8057 11.183C7.89766 11.1419 7.9804 11.0828 8.049 11.009L12.041 6.01902C12.1771 5.87752 12.2523 5.6883 12.2504 5.49198C12.2485 5.29566 12.1698 5.10791 12.031 4.96902H12.03Z"
          fill="#0F5132"
        />
      </g>
    </g>
    <defs>
      <clipPath id="clip0_airport_check"><rect width="16" height="16" fill="white" /></clipPath>
      <clipPath id="clip1_airport_check"><rect width="16" height="16" fill="white" /></clipPath>
    </defs>
  </svg>
)

function nullSafe(val: string | null | undefined) {
  if (!val || val.toUpperCase() === "NULL") return ""
  return val
}

interface Props {
  items: AirportItem[]
  onRowClick: (item: AirportItem) => void
}

export default function AirportTableClient({ items, onRowClick }: Props) {
  return (
    <div className="table-wrapper airport-table">
      <div className="table-container">
        <div className="table-head">
          <div className="container">
            <div className="row">
              <div>Airport Code</div>
              <div>Description</div>
              <div>City Code</div>
              <div>TG Station</div>
              <div>Part Zone</div>
              <div>Region Code</div>
              <div>Zone Code</div>
              <div>Hardship</div>
              <div>Created Datetime</div>
              <div>Created by</div>
              <div>Changed Datetime</div>
              <div>Changed by</div>
            </div>
          </div>
        </div>
        <div className="table-body">
          <div className="container">
            {items.length === 0 ? (
              <div
                className="row"
                style={{ justifyContent: "center", padding: "24px 0", color: "#6c757d" }}
              >
                No data found
              </div>
            ) : (
              items.map((item) => (
                <div
                  className="row"
                  key={item.txid}
                  style={{ cursor: "pointer" }}
                  onClick={() => onRowClick(item)}
                >
                  <div>{nullSafe(item.code)}</div>
                  <div>{nullSafe(item.desc)}</div>
                  <div>{nullSafe(item.cityCode)}</div>
                  <div>{item.tgStation === "Y" ? <CheckIcon /> : ""}</div>
                  <div>{nullSafe(item.partZone)}</div>
                  <div>{nullSafe(item.region)}</div>
                  <div>{nullSafe(item.zoneCode)}</div>
                  <div>{item.hardship === "Y" ? <CheckIcon /> : ""}</div>
                  <div>{nullSafe(item.createdDate)}</div>
                  <div>{nullSafe(item.createdBy)}</div>
                  <div>{nullSafe(item.modDate)}</div>
                  <div>{nullSafe(item.modBy)}</div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  )
}