import UserGuideFormClient from '@/components/settings/announcement/userguide/UserGuideFormClient'
interface PageProps { params: Promise<{ system: string }> }
export default async function UserGuideAddPage({ params }: PageProps) {
  const { system } = await params
  return <UserGuideFormClient mode="add" backHref={`/HREST/${system}/Settings/Announcement/UserGuide`} />
}
