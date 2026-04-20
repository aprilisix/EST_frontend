import { ReactNode } from "react"

interface Props {
  icon:  ReactNode
  label: string
  value: string
}

export default function ProfileDetailItem({ icon, label, value }: Props) {
  return (
    <div className="item">
      <div className="label">
        <span>{icon}</span>
        <span>{label}</span>
      </div>
      <div className="detail">:&nbsp;{value || "-"}</div>
    </div>
  )
}