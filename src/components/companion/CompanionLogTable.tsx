"use client"

import type { RegisterCompanionLogItem } from "@/data/companionData"
import { getLogStatusWording, getLogStatusColor } from "@/data/companionData"

interface Props {
  logs: RegisterCompanionLogItem[]
}

export default function CompanionLogTable({ logs }: Props) {
  return (
    <div className="companionLogContainer">
      <div className="companionLog-table">
        <div className="table-wrapper">
          <div className="table-container">
            <div className="table-head">
              <div className="container">
                <div className="row">
                  <div>Action By</div>
                  <div>Action Date</div>
                  <div>Status</div>
                  <div>Remark</div>
                </div>
              </div>
            </div>
            <div className="table-body">
              <div className="container">
                {logs.length === 0 ? (
                  <div style={{ padding: "20px", color: "#6c757d" }}>No log data</div>
                ) : (
                  logs.map((rc) => (
                    <div className="row" key={rc.txId}>
                      <div><span>{rc.reviewedBy}</span></div>
                      <div><span>{rc.reviewedTimestamp}</span></div>
                      <div>
                      <span style={{ color: getLogStatusColor(rc.status) }}>
                        {getLogStatusWording(rc.status)}
                      </span>
                      </div>
                      <div><span>{rc.remark}</span></div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}