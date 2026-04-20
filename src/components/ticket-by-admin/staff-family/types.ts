import { type StaffFamilyForm } from "@/data/mockStaffFamily"

export interface SectionProps {
    form: StaffFamilyForm
    set: <K extends keyof StaffFamilyForm>(key: K, value: StaffFamilyForm[K]) => void
}