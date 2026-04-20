"use client"
// D:\EST_FE\eticket-frontend\src\components\shared\GeneralTableClient.tsx

import { useState, useEffect } from "react"
import { generalSettingRows, mockRightsOfYear, mockAdminEmail } from "@/data/generalData"
import type { RightsOfYearData, AdminEmailData } from "@/data/generalData"
import { EditRightsOfYearModal, EditAdminEmailModal } from "@/components/general/GeneralModals"

interface Props {
    isSuperAdmin: boolean
    currentUser: string
}

type ActiveModal = "rightsOfYear" | "adminEmail" | null



export default function GeneralTableClient({ isSuperAdmin, currentUser }: Props) {
    const [activeModal, setActiveModal] = useState<ActiveModal>(null)
    const [rightsOfYearData, setRightsOfYearData] = useState<RightsOfYearData>(mockRightsOfYear)
    const [adminEmailData, setAdminEmailData] = useState<AdminEmailData>(mockAdminEmail)
    const [activeRow, setActiveRow] = useState<string | null>(null)

    const [inputValues, setInputValues] = useState<Record<string, string>>({})

    useEffect(() => {
        const init: Record<string, string> = {}
        generalSettingRows.forEach((row) => {
            if (row.inputId) init[row.inputId] = ""
        })
        setInputValues(init)
    }, [])

    const handleRunJob = (jobType: string, inputId?: string) => {
        const perno = inputId ? inputValues[inputId] ?? "" : ""
        console.log("Run Job", { jobType, perno, currentUser })
        alert(`Run Job: ${jobType}${perno ? ` | Perno: ${perno}` : ""} | User: ${currentUser}`)
    }

    const isButtonDisabled = (buttonId?: string, inputId?: string) => {
        if (!buttonId || !inputId) return false
        return (inputValues[inputId] ?? "").trim() === ""
    }

    const rows = generalSettingRows.filter((row) => {
        if (row.superAdminOnly && !isSuperAdmin) return false
        return true
    })

    return (
        <>
            <div className="table-wrapper general-table">
                <div className="table-container">
                    <div className="table-head">
                        <div className="container">
                            <div className="row">
                                <div>General Setting</div>
                                <div>Personal ID</div>
                                <div>Action</div>
                            </div>
                        </div>
                    </div>
                    <div className="table-body">
                        <div className="container">
                            {rows.map((row) => {
                                // Modal-trigger rows
                                if (row.key === "RIGHTS_OF_YEAR") {
                                    return (
                                        <div className="row" key={row.key}>
                                            <div>{row.label}</div>
                                            <div></div>
                                            <div>
                                                <button
                                                    className="button secondary"
                                                    onClick={() => setActiveModal("rightsOfYear")}
                                                >
                                                    Edit
                                                </button>
                                            </div>
                                        </div>
                                    )
                                }

                                if (row.key === "ADMIN_EMAIL") {
                                    return (
                                        <div className="row" key={row.key}>
                                            <div>{row.label}</div>
                                            <div></div>
                                            <div>
                                                <button
                                                    className="button secondary"
                                                    onClick={() => setActiveModal("adminEmail")}
                                                >
                                                    Edit
                                                </button>
                                            </div>
                                        </div>
                                    )
                                }

                                // Job rows
                                return (
                                    <div
                                        className={`row ${activeRow === row.key ? "active" : ""}`}
                                        key={row.key}
                                        onClick={() => setActiveRow(row.key)}
                                    >
                                        <div>{row.label}</div>
                                        <div>
                                            {row.inputId && (
                                                <input
                                                    type="text"
                                                    id={row.inputId}
                                                    value={inputValues[row.inputId] ?? ""}
                                                    onClick={(e) => e.stopPropagation()} 
                                                    onChange={(e) =>
                                                        setInputValues((prev) => ({
                                                            ...prev,
                                                            [row.inputId!]: e.target.value,
                                                        }))
                                                    }
                                                />
                                            )}
                                        </div>
                                        <div>
                                            <button
                                                id={row.buttonId}
                                                className="button secondary"
                                                disabled={isButtonDisabled(row.buttonId, row.inputId)}
                                                onClick={() => handleRunJob(row.jobType!, row.inputId)}
                                            >
                                                Run Job
                                            </button>
                                        </div>
                                    </div>
                                )
                            })}
                        </div>
                    </div>
                </div>
            </div>

            {/* Modals */}
            {activeModal === "rightsOfYear" && (
                <EditRightsOfYearModal
                    data={rightsOfYearData}
                    onClose={() => setActiveModal(null)}
                    onSave={(updated) => {
                        setRightsOfYearData(updated)
                        setActiveModal(null)
                    }}
                />
            )}
            {activeModal === "adminEmail" && (
                <EditAdminEmailModal
                    data={adminEmailData}
                    onClose={() => setActiveModal(null)}
                    onSave={(updated) => {
                        setAdminEmailData(updated)
                        setActiveModal(null)
                    }}
                />
            )}
        </>
    )
}