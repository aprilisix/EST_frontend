'use client'

import { IconPin } from '@/components/announcement/AnnouncementShared'
import SettingAnnouncementTable from '../shared/SettingAnnouncementTable'
import { DeleteModal, useDeleteModal } from '../shared/AnnouncementModals'
import type { ContentPublishModel, PaginationMeta, UserRole } from '@/types/settingAnnouncement'

interface CircularTableClientProps {
  items: ContentPublishModel[]
  pagination: PaginationMeta
  formAction: string
  system: string
  role: UserRole
}

export default function CircularTableClient({
  items, pagination, formAction, system, role,
}: CircularTableClientProps) {
  const { deleteTarget, openDelete, closeDelete } = useDeleteModal()
  const canEdit   = role === 'Super' || role === 'Admin'
  const canDelete = role === 'Super'

  const handleConfirmDelete = (txId: string) => {
    console.log('delete circular', txId)
    closeDelete()
  }

  const columns = [
    {
      key: 'isNew',
      label: 'New',
      className: 'col-2 col-sm-2 col-lg-1',
      render: (item: ContentPublishModel) =>
        item.isNew === 'Y' ? <span className="tag-new">NEW</span> : null,
    },
    {
      key: 'isPin',
      label: '',
      className: 'col-2 col-sm-2 col-lg-1',
      render: (item: ContentPublishModel) =>
        item.isPin === 'Y' ? <span><IconPin /></span> : null,
    },
    {
      key: 'docNo',
      label: 'CIRCULAR',
      className: 'col-3 col-lg-2',
    },
    {
      key: 'contentSubject',
      label: 'Subject',
      className: 'col col-sm',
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
        editHref={txId => `/HREST/${system}/Settings/Announcement/Circular/${txId}`}
        onDelete={openDelete}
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