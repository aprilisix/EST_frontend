import CircularFormClient from '@/components/settings/announcement/circular/CircularFormClient'
interface PageProps { params: Promise<{ system: string }> }
export default async function CircularAddPage({ params }: PageProps) {
  const { system } = await params
  return <CircularFormClient mode="add" backHref={`/HREST/${system}/Settings/Announcement/Circular`} />
}