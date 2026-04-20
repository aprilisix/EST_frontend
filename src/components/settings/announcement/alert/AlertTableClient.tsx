'use client'

import SettingAnnouncementTable from '../shared/SettingAnnouncementTable'
import { DeleteModal, PreviewModal, useDeleteModal, usePreviewModal } from '../shared/AnnouncementModals'
import type { ContentPublishModel, PaginationMeta, UserRole } from '@/types/settingAnnouncement'

interface AlertTableClientProps {
  items: ContentPublishModel[]
  pagination: PaginationMeta
  formAction: string
  system: string
  role: UserRole
}

export default function AlertTableClient({
  items, pagination, formAction, system, role,
}: AlertTableClientProps) {
  const { deleteTarget, openDelete, closeDelete } = useDeleteModal()
  const { preview, openPreview, closePreview }    = usePreviewModal()

  const canEdit   = role === 'Super' || role === 'Admin'
  const canDelete = role === 'Super'

  const handleConfirmDelete = (txId: string) => {
    console.log('delete alert', txId)
    closeDelete()
  }

  const columns = [
    {
      key: 'contentSubject',
      label: 'Subject',
      className: 'col',
    },
    {
      key: 'activeStatus',
      label: 'Status',
      className: 'col-2',
      render: (item: ContentPublishModel) =>
        item.activeStatus === 'Y' ? 'Active' : item.activeStatus === 'N' ? 'Inactive' : item.activeStatus,
    },
    {
      key: 'publishedSystem',
      label: 'System',
      className: 'col-2',
    },
    {
      key: 'publishTimestamp',
      label: 'Publish Date',
      className: 'col-2',
    },
    {
      key: 'closedTimestamp',
      label: 'End Date',
      className: 'col-2',
    },
  ]

  return (
    <>
      <SettingAnnouncementTable
        items={items}
        columns={columns}
        pagination={pagination}
        role={role}
        canEdit={canEdit}
        canDelete={canDelete}
        editHref={txId => `/HREST/${system}/Settings/Announcement/Alert/${txId}`}
        onDelete={openDelete}
        onPreview={openPreview}
        useYellowEditIcon={true}
      />

      <PreviewModal
        subject={preview?.subject ?? ''}
        detail={preview?.detail ?? ''}
        open={!!preview}
        onClose={closePreview}
      />

      <DeleteModal
        txId={deleteTarget?.txId ?? ''}
        label={deleteTarget?.label ?? ''}
        open={!!deleteTarget}
        onClose={closeDelete}
        onConfirm={handleConfirmDelete}
      />
    </>
  )
}