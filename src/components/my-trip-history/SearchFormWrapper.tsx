"use client"
import dynamic from "next/dynamic"

const SearchForm = dynamic(() => import("./SearchForm"), { ssr: false })

export default function SearchFormWrapper({
  defaultMonth,
  defaultYear,
  defaultStrNumber,
}: {
  defaultMonth?:     string
  defaultYear?:      string
  defaultStrNumber?: string
}) {
  return (
    <SearchForm
      defaultMonth={defaultMonth}
      defaultYear={defaultYear}
      defaultStrNumber={defaultStrNumber}
    />
  )
}