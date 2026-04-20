"use client"

import useToastr from "./useToastr"

type Rule = {
  value: any
  message: string
  type?: "required" | "email"
  custom?: (value: any) => boolean
}

export default function useFormValidator() {
  const { error } = useToastr()

  const validate = (rules: Rule[]) => {
    for (const rule of rules) {
      const value = typeof rule.value === "string" ? rule.value.trim() : rule.value

      // required
      if (rule.type === "required") {
        if (!value) {
          error(rule.message)
          return false
        }
      }

      // email
      if (rule.type === "email") {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        if (value && !regex.test(value)) {
          error(rule.message)
          return false
        }
      }

      // custom
      if (rule.custom) {
        if (!rule.custom(value)) {
          error(rule.message)
          return false
        }
      }
    }

    return true
  }

  return { validate }
}