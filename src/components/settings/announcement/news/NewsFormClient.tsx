'use client'

import SettingAnnouncementForm from '../shared/SettingAnnouncementForm'
import type { ContentPublishModel } from '@/types/settingAnnouncement'

interface NewsFormClientProps {
    mode: 'add' | 'update'
    initialData?: Partial<ContentPublishModel>
    backHref: string
}

const FILE_SLOTS = [1, 2, 3, 4, 5] as const

export default function NewsFormClient({ mode, initialData = {}, backHref }: NewsFormClientProps) {
    const header = mode === 'add' ? 'Add News' : 'Edit News'

    
    
    const extraFields = (
        <>
            {/* Cover image */}
            <div className="col-12 col-md-5 col-lg-5">
                <div className="input-group">
                    <label><span>Cover (.jpg .png ขนาดภาพ 16:9)</span></label>
                    <div className="upload-button-view">
                        <input type="file" id="cover" name="cover" accept=".jpg,.jpeg,.png" />
                        {initialData.cover && (
                            <a href={`/files/${initialData.cover}`} target="_blank" rel="noopener noreferrer"
                                type="button" className="button info">
                                View Cover
                            </a>
                        )}
                    </div>
                </div>
            </div>

            {/* Content */}
            <div className="row">
                <div className="input-group">
                    <label><span>Content</span> <span className="required">*</span></label>
                    <textarea
                        rows={6}
                        id="contentDetail"
                        name="contentDetail"
                        defaultValue={initialData.contentDetail ?? ''}
                        maxLength={2000}
                    />
                </div>
            </div>

            {/* File slots 1–5 */}
            <div className="separator">
                <div className="label">File</div>
                <div className="line" />
            </div>
            <div className="file-upload-container">
                {FILE_SLOTS.map(n => {
                    const fileKey = `file${n}` as keyof ContentPublishModel
                    const labelKey = `fileLabel${n}` as keyof ContentPublishModel
                    const existingFile = initialData[fileKey] as string | undefined
                    return (
                        <div className="row" key={n}>
                            <div className="col-12 col-lg-6">
                                <div className="row file-upload-list">
                                    <div className="col-12 col-md-6">
                                        <div className="input-group">
                                            <label><span>File {n} (PDF, WORD, Excel)</span></label>
                                            <input
                                                type="file"
                                                id={`file${n}`}
                                                name={`file${n}`}
                                                accept=".pdf,.doc,.docx,.xls,.xlsx"
                                                onChange={e => {
                                                    const file = e.target.files?.[0]
                                                    if (file && file.size > 60 * 1024 * 1024) {
                                                        alert('ไฟล์ต้องไม่เกิน 60MB')
                                                        e.target.value = ''
                                                    }
                                                }}
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-12 col-lg-6">
                                <div className="input-group">
                                    <label><span>Label</span></label>
                                    <input
                                        type="text"
                                        id={`fileLabel${n}`}
                                        name={`fileLabel${n}`}
                                        defaultValue={(initialData[labelKey] as string) ?? ''}
                                    />
                                </div>
                            </div>
                        </div>
                    )
                })}
                <div className="separator">
                    <div className="label">File</div>
                    <div className="line" />
                </div>
            </div>
        </>
    )

    return (
        <SettingAnnouncementForm
            mode={mode}
            header={header}
            initialData={initialData}
            backHref={backHref}
            extraFields={extraFields}
            validate={data => {
                if (!data.publishTimestamp || !data.contentSubject) {
                    return 'Please enter the required field'
                }
                return null
            }}
            showSubjectSeparator
        />
    )
}