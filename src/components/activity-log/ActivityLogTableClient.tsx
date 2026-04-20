"use client"

import type { ActivityLogItem } from "@/data/mockActivityLog"

const safe = (v: string | null | undefined) => (!v || v.trim() === "" ? "-" : v)

const COLUMNS = [
  "Created Timestamp", "Server name", "App name", "Pers No.", "Remark",
  "Result type", "Status code", "STR", "Ticket Number", "PNR",
  "Payment Type", "EP Number", "SV.SSID", "AIP", "Issue Timestamp",
  "Created by", "TXID",
]

interface Props {
  items: ActivityLogItem[]
}

export default function ActivityLogTableClient({ items }: Props) {
  return (
    <div className="table-wrapper activity-log-table">
      <div className="table-container">
        <table className="table">
          <thead>
            <tr>{COLUMNS.map((col) => <th key={col}>{col}</th>)}</tr>
          </thead>
          <tbody>
            {items.length === 0 ? (
              <tr>
                <td colSpan={COLUMNS.length} style={{ textAlign: "center", color: "#6c757d", padding: "24px" }}>
                  No data found
                </td>
              </tr>
            ) : (
              items.map((item) => (
                <tr key={item.txId} className="activity-log-row-value">
                  <td>{safe(item.createdTimestamp)}</td>
                  <td>{safe(item.serverName)}</td>
                  <td>{safe(item.appName)}</td>
                  <td>{safe(item.perNo)}</td>
                  <td>{safe(item.activityRemark)}</td>
                  <td>{safe(item.resultType)}</td>
                  <td>{safe(item.statusCode)}</td>
                  <td>{safe(item.str)}</td>
                  <td>{safe(item.ticketNumber)}</td>
                  <td>{safe(item.pnr)}</td>
                  <td>{safe(item.paymentType)}</td>
                  <td>{safe(item.epNumber)}</td>
                  <td>{safe(item.serverSsid)}</td>
                  <td>{safe(item.aipSsid)}</td>
                  <td>{safe(item.issuedTimestamp)}</td>
                  <td>{safe(item.createdBy)}</td>
                  <td>{safe(item.txId)}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}