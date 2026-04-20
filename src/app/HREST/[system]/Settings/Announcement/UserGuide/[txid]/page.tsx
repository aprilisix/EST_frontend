import UserGuideFormClient from '@/components/settings/announcement/userguide/UserGuideFormClient'
import { mockUserGuideSettings } from '@/data/mockSettingAnnouncement'
interface PageProps { params: Promise<{ system: string; txid: string }> }
export default async function UserGuideEditPage({ params }: PageProps) {
  const { system, txid } = await params
  const item = mockUserGuideSettings.find(u => u.txId === txid)
  return <UserGuideFormClient mode="update" initialData={item ?? {}} backHref={`/HREST/${system}/Settings/Announcement/UserGuide`} />
}