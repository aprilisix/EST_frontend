"use client"

import { useState } from "react"

interface Props {
  initialKeyword?: string
  onSearch: (keyword: string) => void
}

export default function AirportFilterClient({
  initialKeyword = "",
  onSearch,
}: Props) {
  const [keyword, setKeyword] = useState(initialKeyword)

  return (
    <div className="search-input-container">
      <div className="input-group">
        <input
          type="text"
          name="keyword"
          placeholder=""
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && onSearch(keyword)}
        />
      </div>
      <div className="input-group">
        <button
          type="button"
          className="button primary"
          onClick={() => onSearch(keyword)}
        >
          Search
        </button>
      </div>
    </div>
  )
}