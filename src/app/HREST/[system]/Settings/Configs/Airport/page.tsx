// app/HREST/[system]/Settings/Configs/Airport/page.tsx

import AirportClientWrapper from "@/components/airport/AirportClientWrapper"

export default function AirportPage() {
  return (
    <main className="config-container">
      <div id="loading-container" />
      <AirportClientWrapper />
    </main>
  )
}