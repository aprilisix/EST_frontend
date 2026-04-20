"use client"

import { useEffect } from "react"

interface UseSelect2ModalOptions {
  placeholder?: string
  allowClear?: boolean
}

export default function useSelect2Modal(
  modalRef: React.RefObject<HTMLElement | null>,
  options?: UseSelect2ModalOptions
) {
  useEffect(() => {
    const $ = (window as any).$
    if (!modalRef.current || !$) return

    const $modal = $(modalRef.current)

    const timer = setTimeout(() => {
      const $selects = $modal.find(".select-2")

      if ($selects.length === 0) return


      $selects.each(function (this: HTMLElement) {
        const $el = $(this)
        if ($el.hasClass("select2-hidden-accessible")) {
          $el.select2("destroy")
        }
      })


      $selects.select2({
        width: "100%",
        dropdownParent: $modal,
        placeholder: options?.placeholder ?? "Select",
        allowClear: options?.allowClear ?? false,
      })
    }, 0)

    return () => {
      clearTimeout(timer)

      const $selects = $modal.find(".select-2")

      $selects.each(function (this: HTMLElement) {
        const $el = $(this)
        if ($el.hasClass("select2-hidden-accessible")) {
          $el.select2("destroy")
        }
      })
    }
  }, [modalRef, options?.placeholder, options?.allowClear])
}