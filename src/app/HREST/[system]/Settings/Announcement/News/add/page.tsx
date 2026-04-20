import NewsFormClient from '@/components/settings/announcement/news/NewsFormClient'

interface PageProps {
  params: Promise<{ system: string }>
}

export default async function NewsAddPage({ params }: PageProps) {
  const { system } = await params
  return (
    <NewsFormClient
      mode="add"
      backHref={`/HREST/${system}/Settings/Announcement/News`}
    />
  )
}