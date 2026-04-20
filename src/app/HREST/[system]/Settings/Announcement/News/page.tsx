import Link from 'next/link'
import NewsTableClient from '@/components/settings/announcement/news/NewsTableClient'
import { mockNewsSettings } from '@/data/mockSettingAnnouncement'
import type { PaginationMeta, UserRole } from '@/types/settingAnnouncement'

interface PageProps {
  params: Promise<{ system: string }>
  searchParams: Promise<{ currentPage?: string; perPage?: string }>
}

const MOCK_ROLE: UserRole = 'Super' // TODO: get from session

export default async function NewsSettingPage({ params, searchParams }: PageProps) {
  const { system } = await params
  const sp = await searchParams
  const currentPage = parseInt(sp.currentPage ?? '1', 10)
  const perPage     = parseInt(sp.perPage     ?? '20', 10)

  // TODO: replace with real API
  const all        = mockNewsSettings
  const totalPages = Math.ceil(all.length / perPage) || 1
  const items      = all.slice((currentPage - 1) * perPage, currentPage * perPage)

  const pagination: PaginationMeta = { currentPage, perPage, totalPages }
  const formAction = `/HREST/${system}/Settings/Announcement/News`

  return (
    <main className="setting-announcement-container">
      <div id="loading-container" />
      <div className="page-title">
        <div className="container">
          <div><h5>News</h5></div>
          <div>
            {MOCK_ROLE === 'Super' && (
              <Link href={`/HREST/${system}/Settings/Announcement/News/add`} className="button secondary">
                Add
              </Link>
            )}
          </div>
        </div>
      </div>

      <NewsTableClient
        items={items}
        pagination={pagination}
        formAction={formAction}
        system={system}
        role={MOCK_ROLE}
      />
    </main>
  )
}