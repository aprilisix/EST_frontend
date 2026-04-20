'use client'

import { useRef, useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import type { ContentPublishModel } from '@/types/settingAnnouncement'

interface SettingAnnouncementFormProps {
    /** 'add' | 'update' */
    mode: 'add' | 'update'
    header: string
    /** initial values สำหรับ edit */
    initialData?: Partial<ContentPublishModel>
    /** back URL */
    backHref: string
    /** extra fields render ระหว่าง subject กับ date (เช่น file upload, content detail) */
    extraFields?: React.ReactNode
    /** ฟิลด์ options: Alert เพิ่ม System select */
    showSystemSelect?: boolean
    /** date format: Alert = 'd/m/Y H:i' (datetime), อื่น = 'd/m/Y' */
    enableTime?: boolean
    /** validate ก่อน submit — return error message หรือ null */
    validate?: (data: Partial<ContentPublishModel>) => string | null
    /** callback เมื่อ save (mock) */
    onSave?: (data: Partial<ContentPublishModel>) => void
    showSubjectSeparator?: boolean
}

declare const $: any

export default function SettingAnnouncementForm({
    mode,
    header,
    initialData = {},
    backHref,
    extraFields,
    showSystemSelect = false,
    enableTime = false,
    validate,
    onSave,
    showSubjectSeparator = false,
}: SettingAnnouncementFormProps) {
    const router = useRouter()

    const [form, setForm] = useState<Partial<ContentPublishModel>>({
        publishedSystem: 'ALL',
        activeStatus: 'Y',
        isNew: 'N',
        isPin: 'N',
        ...initialData,
    })

    const publishRef = useRef<HTMLInputElement>(null)
    const closedRef = useRef<HTMLInputElement>(null)
    const fpPublishRef = useRef<any>(null)
    const fpClosedRef = useRef<any>(null)
    const [error, setError] = useState('')
    const [mounted, setMounted] = useState(false)

    const dateFormat = enableTime ? 'd/m/Y H:i' : 'd/m/Y'

    useEffect(() => { setMounted(true) }, [])

    useEffect(() => {
        if (!mounted) return

        const fp = (window as any).flatpickr
        if (!fp) return

        fpPublishRef.current = fp(publishRef.current, {
            enableTime,
            dateFormat,
            disableMobile: true,
            defaultDate: form.publishTimestamp ?? null,
            onChange: ([date]: Date[]) => {
                if (!date) return
                const val = fpPublishRef.current?.formatDate(date, dateFormat) ?? ''
                setForm(prev => ({ ...prev, publishTimestamp: val }))
                fpClosedRef.current?.set('minDate', date)
            },
        })

        fpClosedRef.current = fp(closedRef.current, {
            enableTime,
            dateFormat,
            disableMobile: true,
            defaultDate: form.closedTimestamp ?? null,
            onChange: ([date]: Date[]) => {
                const val = date ? fpClosedRef.current?.formatDate(date, dateFormat) ?? '' : ''
                setForm(prev => ({ ...prev, closedTimestamp: val }))
            },
        })

        if (typeof $ !== 'undefined') {
            $('#activeStatus').select2({ width: '100%' })
            $('#activeStatus').val(form.activeStatus).trigger('change.select2')
            $('#activeStatus').on('change.form', (e: JQuery.ChangeEvent) => {
                const value = $(e.currentTarget).val() as 'Y' | 'N' | 'R'
                setForm(prev => ({ ...prev, activeStatus: value }))
            })

            if (showSystemSelect) {
                $('#published_system').select2({ width: '100%' })
                $('#published_system').val(form.publishedSystem).trigger('change.select2')
                $('#published_system').on('change.form', (e: JQuery.ChangeEvent) => {
                    const value = $(e.currentTarget).val() as string
                    setForm(prev => ({ ...prev, publishedSystem: value }))
                })
            }
        }

        return () => {
            fpPublishRef.current?.destroy()
            fpClosedRef.current?.destroy()
            if (typeof $ !== 'undefined') {
                if ($('#activeStatus').hasClass('select2-hidden-accessible')) {
                    $('#activeStatus').off('change.form').select2('destroy')
                }
                if (showSystemSelect && $('#published_system').hasClass('select2-hidden-accessible')) {
                    $('#published_system').off('change.form').select2('destroy')
                }
            }
        }
    }, [mounted])

    const handleSave = () => {
        if (validate) {
            const err = validate(form)
            if (err) { setError(err); return }
        }
        setError('')
        console.log('Save:', mode, form)
        onSave?.(form)
        router.push(backHref)
    }

    return (
        <main className="setting-announcement-form-container">
            <div id="loading-container" />
            <div className="page-title">
                <div className="container">
                    <div><h5>{header}</h5></div>
                </div>
            </div>

            <div className="container">
                <div className="card-container">
                    <div className="inner-container">
                        <div className="form-title">{header}</div>

                        {error && (
                            <div className="alert alert-warning" style={{ marginBottom: '1rem' }}>
                                {error}
                            </div>
                        )}

                        {showSystemSelect && mounted && (
                            <div className="row">
                                <div className="col-12 col-md-6">
                                    <div className="input-group">
                                        <label><span>System</span></label>
                                        <select className="select-2" id="published_system" name="published_system" suppressHydrationWarning>
                                            <option value="ALL">ALL</option>
                                            <option value="estaff">estaff</option>
                                            <option value="exstaff">exstaff</option>
                                        </select>
                                    </div>
                                </div>
                                <div className="col-12 col-md-6">
                                    <div className="input-group">
                                        <label><span>Status</span></label>
                                        <select className="select-2" id="activeStatus" name="activeStatus" suppressHydrationWarning>
                                            <option value="Y">Active</option>
                                            <option value="N">Inactive</option>
                                        </select>
                                    </div>
                                </div>
                            </div>
                        )}

                        {showSubjectSeparator && (
                            <div className="separator">
                                <div className="label">Subject</div>
                                <div className="line" />
                            </div>
                        )}

                        <div className="row">
                            <div className="col-12 col-md-6">
                                {mounted && (
                                    <div className="input-group">
                                        <label>
                                            <span>Subject</span> <span className="required">*</span>
                                        </label>
                                        <input
                                            type="text"
                                            id="contentSubject"
                                            name="contentSubject"
                                            value={form.contentSubject ?? ''}
                                            onChange={e => setForm(prev => ({ ...prev, contentSubject: e.target.value }))}
                                            maxLength={200}
                                        />
                                    </div>
                                )}
                            </div>
                            {mounted && extraFields}
                        </div>

                        <div className="row">
                            <div className="col-12 col-md-6">
                                {mounted && (
                                    <div className="input-group">
                                        <label>
                                            <span>Publish Date</span> <span className="required">*</span>
                                        </label>
                                        <input
                                            ref={publishRef}
                                            type="text"
                                            className="datepicker"
                                            placeholder="Select Date"
                                            id="publishTimestamp"
                                            name="publishTimestamp"
                                            readOnly
                                            suppressHydrationWarning
                                        />
                                    </div>
                                )}
                            </div>
                            <div className="col-12 col-md-6">
                                {mounted && (
                                    <div className="input-group">
                                        <label><span>End Date</span></label>
                                        <input
                                            ref={closedRef}
                                            type="text"
                                            className="datepicker"
                                            placeholder="Select Date"
                                            id="closedTimestamp"
                                            name="closedTimestamp"
                                            readOnly
                                            suppressHydrationWarning
                                        />
                                    </div>
                                )}
                            </div>
                            {!showSystemSelect && mounted && (
                                <div className="col-12 col-md-6">
                                    <div className="input-group">
                                        <label><span>Status</span></label>
                                        <select className="select-2" id="activeStatus" name="activeStatus" suppressHydrationWarning>
                                            <option value="Y">Active</option>
                                            <option value="N">Inactive</option>
                                            {header.toLowerCase().includes('news') && <option value="R">Review</option>}
                                        </select>
                                    </div>
                                </div>
                            )}
                        </div>

                        {!showSystemSelect && mounted && (
                            <div className="option-row">
                                <div>
                                    <label>
                                        <input
                                            type="checkbox"
                                            id="is_new"
                                            name="is_new"
                                            checked={form.isNew === 'Y'}
                                            onChange={e => setForm(prev => ({ ...prev, isNew: e.target.checked ? 'Y' : 'N' }))}
                                        />{' '}New
                                    </label>
                                </div>
                                <div>
                                    <label>
                                        <input
                                            type="checkbox"
                                            id="is_pin"
                                            name="is_pin"
                                            checked={form.isPin === 'Y'}
                                            onChange={e => setForm(prev => ({ ...prev, isPin: e.target.checked ? 'Y' : 'N' }))}
                                        />{' '}Pin
                                    </label>
                                </div>
                            </div>
                        )}

                        {mounted && (
                            <div className="button-row justify-content-end">
                                <a href={backHref} className="ghost button">Back</a>
                                <button type="button" className="primary button" onClick={handleSave}>
                                    Save
                                </button>
                                <input type="hidden" id="txid" name="txid" value={initialData.txId ?? ''} />
                                <input type="hidden" name="action" value={mode} />
                            </div>
                        )}

                    </div>
                </div>
            </div>
        </main>
    )
}