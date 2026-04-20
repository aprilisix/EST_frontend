'use client'

import { useState } from 'react'
import { IconPin } from '@/components/announcement/AnnouncementShared'
import SettingAnnouncementTable from '../shared/SettingAnnouncementTable'
import { DeleteModal, useDeleteModal } from '../shared/AnnouncementModals'
import type { ContentPublishModel, PaginationMeta, UserRole } from '@/types/settingAnnouncement'

interface NewsTableClientProps {
  items: ContentPublishModel[]
  pagination: PaginationMeta
  formAction: string
  system: string
  role: UserRole
}

export default function NewsTableClient({
  items, pagination, formAction, system, role,
}: NewsTableClientProps) {
  const { deleteTarget, openDelete, closeDelete } = useDeleteModal()
  const canEdit   = role === 'Super' || role === 'Admin'
  const canDelete = role === 'Super'

  const handleConfirmDelete = (txId: string) => {
    // TODO: call API delete
    console.log('delete news', txId)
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
      key: 'contentSubject',
      label: 'Subject',
      className: 'col col-sm',
    },
    {
      key: 'publishTimestamp',
      label: 'Publish Date',
      className: 'col-3 col-sm-3',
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
        editHref={txId => `/HREST/${system}/Settings/Announcement/News/${txId}`}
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