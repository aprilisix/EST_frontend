"use client"
import dynamic from "next/dynamic"
import type { CityAirPortModel } from "@/data/mockFlightInfo"

const FlightSearchForm = dynamic(() => import("./FlightSearchForm"), { ssr: false })

export default function FlightSearchFormWrapper({
  airports,
  defaultDeparture,
  defaultArrival,
  defaultDate,
}: {
  airports:          CityAirPortModel[]
  defaultDeparture?: string
  defaultArrival?:   string
  defaultDate?:      string
}) {
  return (
    <FlightSearchForm
      airports={airports}
      defaultDeparture={defaultDeparture}
      defaultArrival={defaultArrival}
      defaultDate={defaultDate}
    />
  )
}