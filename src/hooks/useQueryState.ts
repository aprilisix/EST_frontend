"use client"

import { useRouter, useSearchParams } from "next/navigation"

export function useQueryState(defaultPerPage = 10) {
  const router = useRouter()
  const searchParams = useSearchParams()

  // ===== READ =====
  const currentPage = Number(searchParams.get("currentPage") || 1)
  const perPage = Number(searchParams.get("perPage") || defaultPerPage)
  const keyword = searchParams.get("keyword") || ""

  // ===== UPDATE =====
  const setQuery = (updates: Record<string, string | number | undefined>) => {
    const params = new URLSearchParams(searchParams.toString())

    Object.entries(updates).forEach(([key, value]) => {
      if (value === undefined || value === "") {
        params.delete(key)
      } else {
        params.set(key, String(value))
      }
    })

    router.push(`?${params.toString()}`)
  }

  // ===== ACTIONS =====
  const goToPage = (page: number) => {
    setQuery({ currentPage: page })
  }

  const search = (kw: string) => {
    setQuery({
      keyword: kw || undefined,
      currentPage: 1,
    })
  }

  return {
    currentPage,
    perPage,
    keyword,
    goToPage,
    search,
  }
}