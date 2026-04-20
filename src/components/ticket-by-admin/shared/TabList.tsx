import Link from "next/link"
import type { TabItem } from "@/data/mockTicketByAdminFlight"

interface Props {
  tabs:     TabItem[]
  isClose:  boolean
  isSuper?: boolean  // TODO: replace with real role check
}

export default function TabList({ tabs, isClose, isSuper = true }: Props) {
  // Tabs that require isClose=false
  const closedHiddenTabs = ["Ticket Requisition", "Change Flight", "Cancel Flight", "Ticket On Hand"]

  return (
    <div className="tab-list">
      {tabs.map((tab) => {
        // hide tabs that require open status when isClose=true
        if (isClose && closedHiddenTabs.includes(tab.label)) return null
        // hide admin-only tabs if not super
        if (!isSuper && ["Change Flight", "Cancel Flight"].includes(tab.label)) return null

        return (
          <Link
            key={tab.label}
            href={tab.path}
            className={tab.active ? "active" : ""}
          >
            {tab.label}
          </Link>
        )
      })}
    </div>
  )
}