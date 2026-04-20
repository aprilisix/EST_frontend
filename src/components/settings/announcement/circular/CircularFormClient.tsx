'use client'

import SettingAnnouncementForm from '../shared/SettingAnnouncementForm'
import type { ContentPublishModel } from '@/types/settingAnnouncement'

interface CircularFormClientProps {
  mode: 'add' | 'update'
  initialData?: Partial<ContentPublishModel>
  backHref: string
}

export default function CircularFormClient({ mode, initialData = {}, backHref }: CircularFormClientProps) {
  const header = mode === 'add' ? 'Add Circular' : 'Edit Circular'

  const extraFields = (
    <>
      {/* Circular Number */}
      <div className="row">
        <div className="col-12 col-md-6">
          <div className="input-group">
            <label>
              <span>Circular Number</span> <span className="required">*</span>
            </label>
            <input
              type="text"
              id="doc_no"
              name="doc_no"
              defaultValue={initialData.docNo ?? ''}
              maxLength={50}
            />
          </div>
        </div>
      </div>

      {/* File upload */}
      <div className="row">
        <div className="input-group">
          <label>
            <span>
              File (.pdf){' '}
              {mode === 'update' && initialData.file1 && (
                <a href={`/files/${initialData.file1}`} target="_blank" rel="noopener noreferrer">
                  View File
                </a>
              )}
            </span>{' '}
            {mode === 'add' && <span className="required">*</span>}
          </label>
          <input
            type="file"
            id="file1"
            name="file1"
            accept=".pdf"
            required={mode === 'add'}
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
    />
  )
}