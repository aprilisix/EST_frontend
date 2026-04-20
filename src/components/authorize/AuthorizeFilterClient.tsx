"use client"

import { useState, useEffect } from "react"

interface Props {
  keyword?: string            
  onSearch: (keyword: string) => void
}

export default function AuthorizeFilterClient({
  keyword: initialKeyword = "", 
  onSearch,
}: Props) {
  const [keyword, setKeyword] = useState(initialKeyword)

  useEffect(() => {
    setKeyword(initialKeyword)
  }, [initialKeyword])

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