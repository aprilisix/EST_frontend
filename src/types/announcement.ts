export interface Announcement {
  id: number
  title: string
  description?: string
  date: string
  type: "news" | "circular" | "guide"
}