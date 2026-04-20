'use client'

import { useQueryState } from "@/hooks/useQueryState"
import type { ContentPublishModel, PaginationMeta, UserRole } from '@/types/settingAnnouncement'
import { IconEdit, IconDelete, IconPreview, IconEditYellow } from '@/components/settings/announcement/shared/SettingAnnouncementIcons'
import {
    IconStar, IconSubject, IconDate, IconCircular, IconSystem
} from '@/components/announcement/AnnouncementShared'

interface Column {
    key: string
    label: string
    className?: string
    render?: (item: ContentPublishModel) => React.ReactNode
}

interface SettingAnnouncementTableProps {
    items: ContentPublishModel[]
    columns: Column[]
    pagination: PaginationMeta
    role: UserRole
    canEdit: boolean
    canDelete: boolean
    useYellowEditIcon?: boolean
    editHref: (txId: string) => string
    onDelete: (txId: string, label: string) => void
    onPreview?: (subject: string, detail: string) => void
}

export default function SettingAnnouncementTable({
    items,
    columns,
    pagination,
    canEdit,
    canDelete,
    editHref,
    onDelete,
    onPreview,
    useYellowEditIcon = false,
}: SettingAnnouncementTableProps) {

    const { currentPage, goToPage } = useQueryState()
    const { totalPages } = pagination

    // pagination logic (เหมือนเดิม)
    const pageRange = 0
    let startPage = Math.max(1, currentPage - pageRange)
    let endPage = Math.min(totalPages, currentPage + pageRange)
    if (startPage > 1) startPage = Math.max(1, startPage - 1)
    if (endPage < totalPages) endPage = Math.min(totalPages, endPage + 1)

    return (
        <div className="table-wrapper">
            <div className="container">

                {/* ================= Pagination ================= */}
                <nav aria-label="Page navigation">
                    <div className="d-flex justify-content-end">
                        <ul className="pagination">
                            <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
                                <button className="page-link" onClick={() => goToPage(Math.max(1, currentPage - 1))}>
                                    Previous
                                </button>
                            </li>

                            {startPage > 1 && (
                                <>
                                    <li className="page-item">
                                        <button className="page-link" onClick={() => goToPage(1)}>1</button>
                                    </li>
                                    {startPage > 2 && (
                                        <li className="page-item disabled"><span className="page-link">…</span></li>
                                    )}
                                </>
                            )}

                            {Array.from({ length: endPage - startPage + 1 }, (_, i) => startPage + i).map(p => (
                                <li key={p} className={`page-item ${currentPage === p ? 'active' : ''}`}>
                                    <button className="page-link" onClick={() => goToPage(p)}>{p}</button>
                                </li>
                            ))}

                            {endPage < totalPages && (
                                <>
                                    {endPage < totalPages - 1 && (
                                        <li className="page-item disabled"><span className="page-link">…</span></li>
                                    )}
                                    <li className="page-item">
                                        <button className="page-link" onClick={() => goToPage(totalPages)}>{totalPages}</button>
                                    </li>
                                </>
                            )}

                            <li className={`page-item ${currentPage === totalPages ? 'disabled' : ''}`}>
                                <button className="page-link" onClick={() => goToPage(Math.min(totalPages, currentPage + 1))}>
                                    Next
                                </button>
                            </li>
                        </ul>
                    </div>
                </nav>

                {/* ================= Table ================= */}
                <div className="table-container">

                    {/* ================= Header ================= */}
                    <div className="table-head">
                        <div className="container">
                            <div className="row">
                                {columns.map(col => (
                                    <div key={col.key} className={col.className ?? 'col'}>

                                        <div className="d-flex align-items-center gap-2">
                                            {col.key === 'isNew' && <IconStar />}
                                            {col.key === 'contentSubject' && <IconSubject />}
                                            {col.key === 'publishTimestamp' && <IconDate />}
                                            {col.key === 'activeStatus' && <IconSubject />}
                                            {col.key === 'docNo' && <IconCircular />}
                                            {col.key === 'publishedSystem' && <IconSystem />}

                                            <span>{col.label}</span>
                                        </div>

                                    </div>
                                ))}
                                <div className="col-1" />
                            </div>
                        </div>
                    </div>

                    {/* ================= Body ================= */}
                    <div className="table-body">
                        <div className="container">
                            {items.length === 0 ? (
                                <div style={{ padding: '20px' }}>No Data</div>
                            ) : (
                                items.map(item => (
                                    <div className="row" key={item.txId}>

                                        {columns.map(col => (
                                            <div key={col.key} className={col.className ?? 'col'}>
                                                {col.render ? col.render(item) : (item as any)[col.key] ?? '-'}
                                            </div>
                                        ))}

                                        {/* ================= Action ================= */}
                                        <div className="col-1 edit-row">

                                            {onPreview && (
                                                <button
                                                    type="button"
                                                    onClick={() => onPreview(item.contentSubject, item.contentDetail ?? '')}
                                                >
                                                    <IconPreview />
                                                </button>
                                            )}

                                            {canEdit && (
                                                <a href={editHref(item.txId)}>
                                                    {useYellowEditIcon ? <IconEditYellow /> : <IconEdit />}
                                                </a>
                                            )}

                                            {canDelete && (
                                                <button
                                                    type="button"
                                                    onClick={() => onDelete(item.txId, item.contentSubject)}
                                                >
                                                    <IconDelete />
                                                </button>
                                            )}

                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>

                </div>
            </div>
        </div>
    )
}