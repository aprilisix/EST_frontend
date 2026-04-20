// Server Component — Request Progress steps
import type { RegisterCompanionLogModel } from "@/data/mockRegisterCompanion"

interface StepItem {
  label:     string
  time?:     string
  variant:   "default" | "bold" | "error" | "processes"
  remark?:   string
}

function parseRemark(remark: string): string {
  if (!remark) return ""
  if (remark.includes(";")) {
    const parts = remark.split(";")
    return parts.length >= 2 ? `${parts[0]} : ${parts[1]}` : remark
  }
  return remark
}

export default function RequestProgress({
  logs,
}: {
  logs: RegisterCompanionLogModel[]
}) {
  const steps: StepItem[] = []
  let approveFlag = false

  if (logs.length === 0) {
    steps.push({ label: "Request Sent", time: "--", variant: "default" })
  } else {
    for (const log of logs) {
      if (log.status === "W") {
        steps.push({ label: "Request Sent",            time: log.reviewedTimestamp, variant: "bold" })
        steps.push({ label: "Processing by HR Service", time: log.reviewedTimestamp, variant: "bold" })
        approveFlag = false
      } else if (log.status === "R") {
        steps.push({
          label:   "Data Validation Failed",
          time:    log.reviewedTimestamp,
          variant: "error",
          remark:  parseRemark(log.remark),
        })
      } else if (log.status === "A") {
        steps.push({ label: "Approved / Registered", time: log.reviewedTimestamp, variant: "bold" })
        approveFlag = true
      }
    }
  }

  if (!approveFlag) {
    steps.push({ label: "Approved", time: "--", variant: "default" })
  }

  return (
    <div className="request-progress-container">
      <div className="title">
        <h3>Request Progress</h3>
      </div>
      <div className="steps-container">
        {steps.map((step, i) => (
          <div key={i} className={`step-item ${step.variant === "default" ? "" : step.variant}`}>
            <div className="name">
              <div className="dot"><span /></div>
              <div style={step.variant === "bold" && step.label.includes("Approved") ? { color: "green" } : undefined}>
                {step.label}
              </div>
            </div>
            <div className="desc">
              <div className="line"><span /></div>
              <div className="time" style={step.variant === "bold" && step.label.includes("Approved") ? { color: "green" } : undefined}>
                {step.time}
                {step.remark && (
                  <>
                    <br />Please resubmit your form again
                    <ul><li>{step.remark}</li></ul>
                  </>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}