"use client"

import { useEffect, useRef } from "react"

declare const flatpickr: (el: HTMLElement, options: Record<string, unknown>) => {
  destroy: () => void
  setDate: (date: string, trigger?: boolean) => void
  set: (opt: string, val: unknown) => void
}

interface DateInputProps {
  id: string
  name: string
  label: string
  value: string
  onChange: (v: string) => void
  required?: boolean
  disabled?: boolean
  onReady?: (fp: ReturnType<typeof flatpickr>) => void
}

export function DateInput({
  id, name, label, value, onChange, required, disabled, onReady,
}: DateInputProps) {
  const ref = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (!ref.current || typeof flatpickr === "undefined") return
    const fp = flatpickr(ref.current, {
      enableTime: false,
      disableMobile: true,
      dateFormat: "d/m/Y",
      onChange: (_: unknown, dateStr: string) => onChange(dateStr),
    })
    onReady?.(fp)
    return () => fp.destroy()
  }, [])

  return (
    <div className="input-group">
      <label><span>{label}</span></label>
      <input
        ref={ref}
        type="text"
        id={id}
        name={name}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        disabled={disabled}
      />
    </div>
  )
}