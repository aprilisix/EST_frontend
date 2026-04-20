"use client"

import Link from "next/link"
import type { SpecialConditionItem } from "@/data/mockSpecialCondition"

const safe = (v: string | null | undefined) => (!v || v.trim() === "" ? "-" : v)

const ROW_STYLE = "100px 220px 200px 140px 140px 140px 140px 100px"

const cellStyle: React.CSSProperties = {
  minWidth: 0,
  overflow: "hidden",
  textOverflow: "ellipsis",
  whiteSpace: "nowrap",
}
// Edit icon SVG
const EditIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
    <rect width="24" height="24" rx="4" fill="#F7D002" />
    <path d="M19.502 5.94039C19.5954 6.03412 19.6479 6.16106 19.6479 6.29339C19.6479 6.42573 19.5954 6.55267 19.502 6.64639L18.459 7.69039L16.459 5.69039L17.502 4.64639C17.5958 4.55266 17.7229 4.5 17.8555 4.5C17.9881 4.5 18.1152 4.55266 18.209 4.64639L19.502 5.93939V5.94039ZM17.752 8.39639L15.752 6.39639L8.939 13.2104C8.88396 13.2654 8.84253 13.3325 8.818 13.4064L8.013 15.8204C7.9984 15.8644 7.99633 15.9116 8.00701 15.9567C8.0177 16.0018 8.04072 16.0431 8.07351 16.0759C8.10629 16.1087 8.14755 16.1317 8.19267 16.1424C8.23779 16.1531 8.28499 16.151 8.329 16.1364L10.743 15.3314C10.8168 15.3072 10.8839 15.2661 10.939 15.2114L17.752 8.39639Z" fill="#545454" />
    <path fillRule="evenodd" clipRule="evenodd" d="M5 17.5004C5 17.8982 5.15804 18.2797 5.43934 18.5611C5.72064 18.8424 6.10218 19.0004 6.5 19.0004H17.5C17.8978 19.0004 18.2794 18.8424 18.5607 18.5611C18.842 18.2797 19 17.8982 19 17.5004V11.5004C19 11.3678 18.9473 11.2406 18.8536 11.1468C18.7598 11.0531 18.6326 11.0004 18.5 11.0004C18.3674 11.0004 18.2402 11.0531 18.1464 11.1468C18.0527 11.2406 18 11.3678 18 11.5004V17.5004C18 17.633 17.9473 17.7602 17.8536 17.8539C17.7598 17.9477 17.6326 18.0004 17.5 18.0004H6.5C6.36739 18.0004 6.24021 17.9477 6.14645 17.8539C6.05268 17.7602 6 17.633 6 17.5004V6.50039C6 6.36778 6.05268 6.24061 6.14645 6.14684C6.24021 6.05307 6.36739 6.00039 6.5 6.00039H13C13.1326 6.00039 13.2598 5.94771 13.3536 5.85395C13.4473 5.76018 13.5 5.633 13.5 5.50039C13.5 5.36779 13.4473 5.24061 13.3536 5.14684C13.2598 5.05307 13.1326 5.00039 13 5.00039H6.5C6.10218 5.00039 5.72064 5.15843 5.43934 5.43973C5.15804 5.72104 5 6.10257 5 6.50039V17.5004Z" fill="#545454" />
  </svg>
)

interface Props {
  items: SpecialConditionItem[]
  isSuperAdmin: boolean
  baseUrl: string
}

export default function SpecialConditionTableClient({
  items,
  isSuperAdmin,
  baseUrl,
}: Props) {
  return (
    <div className="table-wrapper">
      <div className="table-container">

        {/* HEADER */}
        <div className="table-head">
          <div className="container">
            <div className="row" style={{ gridTemplateColumns: ROW_STYLE }}>
              <div style={cellStyle}>Pers No.</div>
              <div style={cellStyle}>Name</div>
              <div style={cellStyle}>Function</div>
              <div style={cellStyle}>Special Code</div>
              <div style={cellStyle}>Ticket Type</div>
              <div style={{ ...cellStyle, textAlign: "center" }}>Start Date</div>
              <div style={{ ...cellStyle, textAlign: "center" }}>End Date</div>
              <div></div>
            </div>
          </div>
        </div>

        {/* BODY */}
        <div className="table-body">
          <div className="container">
            {items.length === 0 ? (
              <div
                className="row"
                style={{
                  justifyContent: "center",
                  padding: "24px 0",
                  color: "#6c757d",
                }}
              >
                No data found
              </div>
            ) : (
              items.map((item) => (
                <div
                  key={item.txId}
                  className="row"
                  style={{ gridTemplateColumns: ROW_STYLE }}
                >
                  <div style={cellStyle}>{safe(item.perNo)}</div>
                  <div style={cellStyle}>{safe(item.staffName)}</div>
                  <div style={cellStyle}>{safe(item.function)}</div>
                  <div style={cellStyle}>{safe(item.specialCode)}</div>
                  <div style={cellStyle}>{safe(item.ticketType)}</div>
                  <div style={{ ...cellStyle, textAlign: "center" }}>
                    {safe(item.startDate)}
                  </div>
                  <div style={{ ...cellStyle, textAlign: "center" }}>
                    {safe(item.endDate)}
                  </div>

                  <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                    <Link href={`${baseUrl}?action=view&txid=${item.txId}`}>
                      View
                    </Link>

                    {isSuperAdmin && (
                      <Link href={`${baseUrl}?action=update&txid=${item.txId}`}>
                        <EditIcon />
                      </Link>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

      </div>
    </div>
  )
}