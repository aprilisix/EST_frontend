"use client"

import { useState, useEffect } from "react"
import { useParams, useRouter } from "next/navigation"
import { emptyStaffFamilyForm, type StaffFamilyForm } from "@/data/mockStaffFamily"

import { ConfirmModal } from "./ConfirmModal"
import { FamilyInformationSection } from "./FamilyInformationSection"
import { PersonalInformationSection } from "./PersonalInformationSection"
import { EmploymentInformationSection } from "./EmploymentInformationSection"
import { ContactInformationSection } from "./ContactInformationSection"
import { ServiceYearsSection } from "./ServiceYearsSection"
import { OtherInformationSection } from "./OtherInformationSection"

const ChevronRight = () => (
    <svg width="6" height="11" viewBox="0 0 6 11" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path fillRule="evenodd" clipRule="evenodd" d="M0.125526 0.612651C0.292893 0.46245 0.56425 0.46245 0.731617 0.612651L5.87447 5.22804C6.04184 5.37824 6.04184 5.62176 5.87447 5.77196L0.731617 10.3873C0.56425 10.5376 0.292893 10.5376 0.125526 10.3873C-0.0418419 10.2371 -0.0418419 9.99362 0.125526 9.84342L4.96534 5.5L0.125526 1.15658C-0.0418419 1.00638 -0.0418419 0.762853 0.125526 0.612651Z" fill="#212529" />
    </svg>
)

interface Props { action: string; txid?: string }

export default function StaffFamilyFormClient({ action, txid = "" }: Props) {
    const params = useParams()
    const router = useRouter()
    const system = (params?.system as string) ?? "E-Staff"
    const listUrl = `/HREST/${system}/Settings/Master/TicketByAdmin`

    const [form, setForm] = useState<StaffFamilyForm>(emptyStaffFamilyForm())
    const [showConfirm, setShowConfirm] = useState(false)
    const [mounted, setMounted] = useState(false)

    const set = <K extends keyof StaffFamilyForm>(key: K, value: StaffFamilyForm[K]) =>
        setForm((prev) => ({ ...prev, [key]: value }))

    const handleSubmit = () => {
        console.log("Save StaffFamily:", form)
        router.push(listUrl)
    }

    const handleReset = () => setForm(emptyStaffFamilyForm())

    useEffect(() => { setMounted(true) }, [])
    if (!mounted) return null

    return (
        <main className="master-data-container ticket change-flight staff-family-form">
            <div id="loading-container" />

            <div className="page-title">
                <div className="container">
                    <h5>
                        <span>Settings</span> <span><ChevronRight /></span>{" "}
                        <span>Master Data</span> <span><ChevronRight /></span>{" "}
                        <span>Staff Family Form</span>
                    </h5>
                </div>
            </div>

            <div className="container">
                <h1>แบบฟอร์มข้อมูลพนักงาน EX-Staff Form/{action}</h1>

                <FamilyInformationSection form={form} set={set} />
                <PersonalInformationSection form={form} set={set} />
                <EmploymentInformationSection form={form} set={set} />
                <ContactInformationSection form={form} set={set} />
                <ServiceYearsSection form={form} set={set} />
                <OtherInformationSection form={form} set={set} action={action} />

                <input type="hidden" name="txid" value={txid} />
                <input type="hidden" name="action" value={action} />

                <div className="btn-group">
                    <button type="button" className="btn-primary" onClick={() => setShowConfirm(true)}>
                        บันทึกข้อมูล / Save
                    </button>
                    <button type="button" className="btn-secondary" onClick={handleReset}>
                        ล้างข้อมูล / Clear
                    </button>
                </div>

                <div style={{ display: "flex", justifyContent: "center", marginTop: "16px" }}>
                    <button type="button" className="btn-secondary" onClick={() => router.push(listUrl)}>
                        Back
                    </button>
                </div>
            </div>

            {showConfirm && (
                <ConfirmModal onClose={() => setShowConfirm(false)} onConfirm={handleSubmit} />
            )}
        </main>
    )
}