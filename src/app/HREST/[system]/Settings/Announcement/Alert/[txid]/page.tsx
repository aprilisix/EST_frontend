import AlertFormClient from '@/components/settings/announcement/alert/AlertFormClient'
import { mockAlertSettings } from '@/data/mockSettingAnnouncement'
interface PageProps { params: Promise<{ system: string; txid: string }> }
export default async function AlertEditPage({ params }: PageProps) {
  const { system, txid } = await params
  const item = mockAlertSettings.find(a => a.txId === txid)
  return <AlertFormClient mode="update" initialData={item ?? {}} backHref={`/HREST/${system}/Settings/Announcement/Alert`} />
}