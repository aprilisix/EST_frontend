'use client'

import SettingAnnouncementForm from '../shared/SettingAnnouncementForm'
import type { ContentPublishModel } from '@/types/settingAnnouncement'

interface AlertFormClientProps {
  mode: 'add' | 'update'
  initialData?: Partial<ContentPublishModel>
  backHref: string
}

export default function AlertFormClient({ mode, initialData = {}, backHref }: AlertFormClientProps) {
  const header = mode === 'add' ? 'Add Alert' : 'Edit Alert'

  const extraFields = (
    <div className="row">
      <div className="input-group">
        <label>
          <span>Description</span> <span className="required">*</span>
        </label>
        <input
          type="text"
          id="contentDetail"
          name="contentDetail"
          defaultValue={initialData.contentDetail ?? ''}
          maxLength={500}
        />
      </div>
    </div>
  )

  return (
    <SettingAnnouncementForm
      mode={mode}
      header={header}
      initialData={initialData}
      backHref={backHref}
      extraFields={extraFields}
      showSystemSelect      
      enableTime          
      validate={data => {
        if (!data.publishTimestamp || !data.contentSubject || !data.contentDetail) {
          return 'Please enter required fields'
        }
        return null
      }}
    />
  )
}