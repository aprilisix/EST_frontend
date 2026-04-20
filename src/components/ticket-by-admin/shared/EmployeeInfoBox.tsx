import type { TicketByAdminEmployee } from "@/data/mockTicketByAdminFlight"

interface Props {
  employee: TicketByAdminEmployee
}

export default function EmployeeInfoBox({ employee }: Props) {
  return (
    <div className="info-box">
      <div className="input-group">
        <label><span>Personnel Type</span></label>
        <strong>{employee.isActive === "Y" ? "E-Staff" : "Ex-Staff"}</strong>
      </div>
      <div className="input-group">
        <label><span>Personnel No.</span></label>
        <strong>{employee.perno}</strong>
      </div>
      <div className="input-group">
        <label><span>Name</span></label>
        <strong>{employee.employeeName}</strong>
      </div>
      <div className="input-group">
        <label><span>Function</span></label>
        <strong>{employee.functionName}</strong>
      </div>
    </div>
  )
}