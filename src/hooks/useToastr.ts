"use client"

import { useCallback } from "react"

declare global {
  interface Window {
    toastr: any
  }
}

export default function useToastr() {
  const getToastr = () => {
    if (typeof window === "undefined") return null
    return window.toastr
  }

  const success = useCallback((msg: string, title?: string) => {
    const t = getToastr()
    t?.success(msg, title)
  }, [])

  const error = useCallback((msg: string, title?: string) => {
    const t = getToastr()
    t?.error(msg, title)
  }, [])

  const warning = useCallback((msg: string, title?: string) => {
    const t = getToastr()
    t?.warning(msg, title)
  }, [])

  const info = useCallback((msg: string, title?: string) => {
    const t = getToastr()
    t?.info(msg, title)
  }, [])

  return { success, error, warning, info }
}