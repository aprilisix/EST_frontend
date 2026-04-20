import CircularFormClient from '@/components/settings/announcement/circular/CircularFormClient'
import { mockCircularSettings } from '@/data/mockSettingAnnouncement'
interface PageProps { params: Promise<{ system: string; txid: string }> }
export default async function CircularEditPage({ params }: PageProps) {
  const { system, txid } = await params
  const item = mockCircularSettings.find(c => c.txId === txid)
  return <CircularFormClient mode="update" initialData={item ?? {}} backHref={`/HREST/${system}/Settings/Announcement/Circular`} />
}