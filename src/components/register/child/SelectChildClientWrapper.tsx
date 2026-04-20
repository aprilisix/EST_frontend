"use client"
import dynamic from "next/dynamic"
import type { ThaiTouchModel } from "@/data/mockRegisterChild"

const SelectChildClient = dynamic(() => import("./SelectChildClient"), { ssr: false })

export default function SelectChildClientWrapper(props: {
  system:   string
  children: ThaiTouchModel[]
  action:   string
  perNo:    string
  famId:    string
}) {
  return <SelectChildClient {...props} />
}