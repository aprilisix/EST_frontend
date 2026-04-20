import Link from 'next/link'
import CircularTableClient from '@/components/settings/announcement/circular/CircularTableClient'
import { mockCircularSettings } from '@/data/mockSettingAnnouncement'
import type { PaginationMeta, UserRole } from '@/types/settingAnnouncement'

interface PageProps {
  params: Promise<{ system: string }>
  searchParams: Promise<{ currentPage?: string; perPage?: string }>
}

const MOCK_ROLE: UserRole = 'Super'

export default async function CircularSettingPage({ params, searchParams }: PageProps) {
  const { system } = await params
  const sp = await searchParams
  const currentPage = parseInt(sp.currentPage ?? '1', 10)
  const perPage     = parseInt(sp.perPage     ?? '20', 10)

  const all        = mockCircularSettings
  const totalPages = Math.ceil(all.length / perPage) || 1
  const items      = all.slice((currentPage - 1) * perPage, currentPage * perPage)
  const pagination: PaginationMeta = { currentPage, perPage, totalPages }
  const formAction = `/HREST/${system}/Settings/Announcement/Circular`

  return (
    <main className="setting-announcement-container">
      <div id="loading-container" />
      <div className="page-title">
        <div className="container">
          <div><h5>Circular</h5></div>
          <div>
            {MOCK_ROLE === 'Super' && (
              <Link href={`/HREST/${system}/Settings/Announcement/Circular/add`} className="button secondary">
                Add
              </Link>
            )}
          </div>
        </div>
      </div>
      <CircularTableClient items={items} pagination={pagination} formAction={formAction} system={system} role={MOCK_ROLE} />
    </main>
  )
}