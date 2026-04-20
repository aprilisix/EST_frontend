import AlertFormClient from '@/components/settings/announcement/alert/AlertFormClient'
interface PageProps { params: Promise<{ system: string }> }
export default async function AlertAddPage({ params }: PageProps) {
  const { system } = await params
  return <AlertFormClient mode="add" backHref={`/HREST/${system}/Settings/Announcement/Alert`} />
}