import NewsFormClient from '@/components/settings/announcement/news/NewsFormClient'
import { mockNewsSettings } from '@/data/mockSettingAnnouncement'

interface PageProps {
  params: Promise<{ system: string; txid: string }>
}

export default async function NewsEditPage({ params }: PageProps) {
  const { system, txid } = await params
  // TODO: replace with real API fetch
  const item = mockNewsSettings.find(n => n.txId === txid)

  return (
    <NewsFormClient
      mode="update"
      initialData={item ?? {}}
      backHref={`/HREST/${system}/Settings/Announcement/News`}
    />
  )
}