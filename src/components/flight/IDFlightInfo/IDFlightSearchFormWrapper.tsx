"use client"
import dynamic from "next/dynamic"

const IDFlightSearchForm = dynamic(() => import("./IDFlightSearchForm"), { ssr: false })

export default function IDFlightSearchFormWrapper({
  defaultFlightNumber1,
  defaultFlightDate1,
  defaultFlightNumber2,
  defaultFlightDate2,
  defaultType,
}: {
  defaultFlightNumber1?: string
  defaultFlightDate1?:   string
  defaultFlightNumber2?: string
  defaultFlightDate2?:   string
  defaultType?:          string
}) {
  return (
    <IDFlightSearchForm
      defaultFlightNumber1={defaultFlightNumber1}
      defaultFlightDate1={defaultFlightDate1}
      defaultFlightNumber2={defaultFlightNumber2}
      defaultFlightDate2={defaultFlightDate2}
      defaultType={defaultType}
    />
  )
}